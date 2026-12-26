import { execFileSync, spawnSync } from 'node:child_process';
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const DEPLOY = path.resolve(__dirname, '..');
const NODE_MAJOR = process.versions.node.split('.')[0] ?? '';
const SECRET = 'SECRET_TOKEN_VALUE_123';

interface Sandbox {
  base: string;
  work: string;
  remote: string;
  state: string;
  stubs: string;
  store: string;
}

interface Outcome {
  status: number | null;
  out: string;
}

let box: Sandbox;

const IDENTITY = {
  GIT_AUTHOR_NAME: 'Release Test',
  GIT_AUTHOR_EMAIL: 'release@example.test',
  GIT_COMMITTER_NAME: 'Release Test',
  GIT_COMMITTER_EMAIL: 'release@example.test',
};

function git(cwd: string, ...args: string[]): string {
  return execFileSync('git', args, { cwd, encoding: 'utf8', env: { ...process.env, ...IDENTITY } }).trim();
}

function stub(name: string, body: string): void {
  const file = path.join(box.stubs, name);
  writeFileSync(file, `#!/usr/bin/env bash\n${body}\n`, { mode: 0o755 });
}

function installStubs(): void {
  stub(
    'gcloud',
    `echo "$*" >> "$STATE/gcloud.log"
if [ "$2" = ssh ]; then
  case "$*" in
    *"sudo cat "*) cat "$STATE/vm-env"; exit 0 ;;
    *) [ -z "\${FAIL_SHIP:-}" ] || exit 1; exit 0 ;;
  esac
fi
exit "\${FAIL_COPY:-0}"`,
  );
  stub(
    'pnpm',
    `echo "$*" >> "$STATE/pnpm.log"
tok="\${STATAMIC_API_TOKEN:-none}"
case "$1" in
  install)
    rm -rf node_modules
    mkdir -p node_modules/next node_modules/.pnpm
    echo '{}' > node_modules/next/package.json
    case " $* " in
      *" --prod "*) mkdir -p "node_modules/.pnpm/@img+sharp-linux-x64@1" ;;
      *) mkdir -p node_modules/.pnpm/vitest@1 ;;
    esac ;;
  run)
    echo "$tok" > "$STATE/token-seen-$2"
    [ "\${FAIL_STEP:-}" != "$2" ] || exit 1
    if [ "$2" = build ]; then
      mkdir -p .next/cache .next/server
      echo build > .next/BUILD_ID
      echo junk > .next/cache/junk
      echo "$PREPFIO_API_URL" > "$STATE/api-url-seen"
    fi ;;
  exec)
    echo "$tok" > "$STATE/token-seen-test"
    [ "\${FAIL_STEP:-}" != test ] || exit 1 ;;
esac`,
  );
  stub(
    'curl',
    `case " $* " in
  *" -w "*) echo "\${SITE_CODE:-200}" ;;
  *) [ -z "\${CATALOG_DOWN:-}" ] || exit 22
     echo '{"data":{"programs":[{"slug":"ati-teas-7"}]}}' ;;
esac`,
  );
}

function setupRepo(): void {
  mkdirSync(path.join(box.work, 'deploy', 'bin'), { recursive: true });
  for (const file of ['manual-release.sh', 'next-version.sh']) {
    copyFileSync(path.join(DEPLOY, file), path.join(box.work, 'deploy', file));
    chmodSync(path.join(box.work, 'deploy', file), 0o755);
  }
  copyFileSync(path.join(DEPLOY, 'bin', 'prepfio-web-release'), path.join(box.work, 'deploy', 'bin', 'prepfio-web-release'));
  mkdirSync(path.join(box.work, 'public'));
  mkdirSync(path.join(box.work, 'cache-handlers'));
  writeFileSync(path.join(box.work, 'public', 'logo.txt'), 'logo');
  writeFileSync(path.join(box.work, 'cache-handlers', 'handler.cjs'), 'module.exports = {};');
  writeFileSync(path.join(box.work, 'package.json'), '{}');
  writeFileSync(path.join(box.work, 'next.config.ts'), 'export default {};');
  mkdirSync(path.join(box.work, 'src', 'modules', 'core', 'lib'), { recursive: true });
  writeFileSync(path.join(box.work, 'src', 'modules', 'core', 'lib', 'hidden-pages.ts'), 'export {};');
  writeFileSync(path.join(box.work, 'tsconfig.json'), '{}');
  git(box.work, 'add', '-A');
  git(box.work, 'commit', '-q', '-m', 'feat: first release');
  git(box.work, 'remote', 'add', 'origin', box.remote);
  git(box.work, 'push', '-q', 'origin', 'staging');
}

function run(args: string[], env: Record<string, string> = {}): Outcome {
  const result = spawnSync('bash', [path.join(box.work, 'deploy', 'manual-release.sh'), ...args], {
    cwd: box.work,
    encoding: 'utf8',
    env: {
      ...process.env,
      ...IDENTITY,
      HOME: box.base,
      PATH: `${box.stubs}:${path.dirname(process.execPath)}:${process.env.PATH ?? ''}`,
      PREPFIO_RELEASE_HOME: box.store,
      PREPFIO_NODE_MAJOR: NODE_MAJOR,
      PREPFIO_MIN_RAM_GB: '0',
      PREPFIO_MAX_LOAD: '100000',
      STATE: box.state,
      ...env,
    },
  });
  return { status: result.status, out: `${result.stdout}${result.stderr}` };
}

function read(file: string): string {
  return existsSync(file) ? readFileSync(file, 'utf8') : '';
}

function pnpmCalls(): string[] {
  return read(path.join(box.state, 'pnpm.log')).split('\n').filter(Boolean);
}

function gcloudCalls(): string {
  return read(path.join(box.state, 'gcloud.log'));
}

function artifactEntries(version: string): string[] {
  const artifact = path.join(box.store, `prepfio-web-${version}.tar.gz`);
  return execFileSync('tar', ['-tzf', artifact], { encoding: 'utf8' }).split('\n').filter(Boolean);
}

beforeEach(() => {
  const base = realpathSync(mkdtempSync(path.join(tmpdir(), 'web-manual-release-')));
  box = {
    base,
    work: path.join(base, 'work'),
    remote: path.join(base, 'remote.git'),
    state: path.join(base, 'state'),
    stubs: path.join(base, 'bin'),
    store: path.join(base, 'store'),
  };
  for (const dir of [box.work, box.state, box.stubs]) mkdirSync(dir, { recursive: true });
  execFileSync('git', ['init', '-q', '--bare', '-b', 'staging', box.remote]);
  git(box.work, 'init', '-q', '-b', 'staging');
  writeFileSync(
    path.join(box.state, 'vm-env'),
    `NODE_ENV=production\nSTATAMIC_API_TOKEN=${SECRET}\nNEXT_PUBLIC_SITE_URL=https://prepfio.example.test\n`,
  );
  installStubs();
  setupRepo();
});

afterEach(() => {
  rmSync(box.base, { recursive: true, force: true });
});

describe('manual-release.sh arguments and refusals', () => {
  it('prints usage and fails for an unknown option', () => {
    const result = run(['stage', '--bogus']);

    expect(result.status).toBe(2);
    expect(result.out).toContain('manual-release.sh stage [--ref');
  });

  it('refuses a commit that is on no remote branch', () => {
    git(box.work, 'switch', '-q', '-c', 'local-only');
    writeFileSync(path.join(box.work, 'public', 'logo.txt'), 'changed');
    git(box.work, 'commit', '-q', '-am', 'fix: local change');

    const result = run(['stage', '--ref', 'local-only', '--dry-run']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('is on no remote branch');
    expect(pnpmCalls()).toEqual([]);
  });

  it('refuses a ref that does not exist', () => {
    const result = run(['stage', '--ref', 'origin/nope', '--dry-run']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('unknown ref');
  });

  it('refuses a commit that is already released', () => {
    git(box.work, 'tag', '-a', 'v0.1.0', '-m', 'released');

    const result = run(['stage', '--dry-run']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('already released as v0.1.0');
  });

  it('refuses when the app catalog is not answering', () => {
    const result = run(['stage', '--dry-run'], { CATALOG_DOWN: '1' });

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('catalog is not answering');
    expect(pnpmCalls()).toEqual([]);
  });

  it('continues without the catalog only when told to', () => {
    const result = run(['stage', '--dry-run', '--allow-no-catalog'], { CATALOG_DOWN: '1' });

    expect(result.status).toBe(0);
    expect(result.out).toContain('safe default');
  });
});

describe('manual-release.sh dry run', () => {
  it('gates, builds a production-only artifact and ships nothing', () => {
    const result = run(['stage', '--dry-run']);

    expect(result.status).toBe(0);
    expect(pnpmCalls()).toEqual(
      expect.arrayContaining([
        'run type-check',
        'run lint',
        'exec vitest run --maxWorkers=2',
        'run build',
        expect.stringContaining('install --prod'),
      ]),
    );
    const entries = artifactEntries('v0.1.0-rc.1');
    expect(entries).toEqual(
      expect.arrayContaining(['.next/BUILD_ID', 'node_modules/next/package.json', 'public/logo.txt', 'next.config.ts', 'src/modules/core/lib/hidden-pages.ts', 'version.json']),
    );
    expect(entries.some((entry) => entry.startsWith('.next/cache'))).toBe(false);
    expect(entries.some((entry) => entry.includes('vitest@1'))).toBe(false);
    expect(entries.some((entry) => entry.includes('@img+sharp-linux-x64'))).toBe(true);
    expect(gcloudCalls()).not.toContain('scp');
    expect(git(box.work, 'tag', '-l')).toBe('');
  });

  it('stamps the artifact with its version, commit and the platform it was built for', () => {
    run(['stage', '--dry-run']);

    const stamp: unknown = JSON.parse(
      execFileSync('tar', ['-xzOf', path.join(box.store, 'prepfio-web-v0.1.0-rc.1.tar.gz'), 'version.json'], { encoding: 'utf8' }),
    );

    expect(stamp).toMatchObject({
      version: 'v0.1.0-rc.1',
      commit: git(box.work, 'rev-parse', 'HEAD'),
      node_major: NODE_MAJOR,
      arch: execFileSync('uname', ['-m'], { encoding: 'utf8' }).trim(),
    });
  });

  it('writes a checksum that matches the artifact', () => {
    run(['stage', '--dry-run']);

    const check = spawnSync('sha256sum', ['-c', '--quiet', 'prepfio-web-v0.1.0-rc.1.tar.gz.sha256'], { cwd: box.store });

    expect(check.status).toBe(0);
  });

  it('shows the live settings to the build only, and never to the gates, a log or a command line', () => {
    const result = run(['stage', '--dry-run']);

    expect(result.status).toBe(0);
    expect(read(path.join(box.state, 'token-seen-build'))).toContain(SECRET);
    for (const step of ['type-check', 'lint', 'test']) {
      expect(read(path.join(box.state, `token-seen-${step}`))).toContain('none');
    }
    expect(gcloudCalls()).not.toContain(SECRET);
    expect(result.out).not.toContain(SECRET);
    const logs = path.join(box.store, 'logs');
    for (const file of readdirSync(logs)) expect(read(path.join(logs, file))).not.toContain(SECRET);
  });

  it('defaults the app address for the build and honours the one already set on the VM', () => {
    run(['stage', '--dry-run']);
    expect(read(path.join(box.state, 'api-url-seen')).trim()).toBe('https://study.prepfio.com');

    writeFileSync(path.join(box.state, 'vm-env'), `STATAMIC_API_TOKEN=${SECRET}\nPREPFIO_API_URL=https://study.example.test\n`);
    rmSync(path.join(box.store, 'prepfio-web-v0.1.0-rc.1.tar.gz'));
    run(['stage', '--dry-run']);
    expect(read(path.join(box.state, 'api-url-seen')).trim()).toBe('https://study.example.test');
  });

  it('skips the gates when told to, and still builds', () => {
    const result = run(['stage', '--dry-run', '--skip-gates']);

    expect(result.status).toBe(0);
    expect(pnpmCalls()).not.toContain('run type-check');
    expect(pnpmCalls()).not.toContain('run lint');
    expect(pnpmCalls()).toContain('run build');
  });

  it.each(['type-check', 'lint', 'test', 'build'])('stops with no artifact when the %s step fails', (step) => {
    const result = run(['stage', '--dry-run'], { FAIL_STEP: step });

    expect(result.status).not.toBe(0);
    expect(result.out).toContain(`${step} failed`);
    expect(existsSync(path.join(box.store, 'prepfio-web-v0.1.0-rc.1.tar.gz'))).toBe(false);
    expect(gcloudCalls()).not.toContain('scp');
  });

  it('numbers the next release from the commits since the last tag', () => {
    git(box.work, 'tag', '-a', 'v0.1.0', '-m', 'released');
    writeFileSync(path.join(box.work, 'public', 'logo.txt'), 'changed');
    git(box.work, 'commit', '-q', '-am', 'fix: a small fix');
    git(box.work, 'push', '-q', 'origin', 'staging');

    const result = run(['stage', '--dry-run']);

    expect(result.status).toBe(0);
    expect(existsSync(path.join(box.store, 'prepfio-web-v0.1.1-rc.1.tar.gz'))).toBe(true);
  });
});

describe('manual-release.sh stage', () => {
  it('builds the next version as a numbered release candidate and ships nothing on a dry run', () => {
    const result = run(['stage', '--dry-run']);

    expect(result.status).toBe(0);
    expect(existsSync(path.join(box.store, 'prepfio-web-v0.1.0-rc.1.tar.gz'))).toBe(true);
    const stamp: unknown = JSON.parse(
      execFileSync('tar', ['-xzOf', path.join(box.store, 'prepfio-web-v0.1.0-rc.1.tar.gz'), 'version.json'], { encoding: 'utf8' }),
    );
    expect(stamp).toMatchObject({ version: 'v0.1.0-rc.1' });
    expect(gcloudCalls()).not.toContain('scp');
    expect(git(box.work, 'tag', '-l')).toBe('');
  });

  it('runs the gates and the build like a release does', () => {
    run(['stage', '--dry-run']);

    expect(pnpmCalls()).toEqual(
      expect.arrayContaining(['run type-check', 'run lint', 'exec vitest run --maxWorkers=2', 'run build']),
    );
  });

  it('ships the candidate and asks the VM to stage it, never to install it', () => {
    const result = run(['stage']);

    expect(result.status).toBe(0);
    const calls = gcloudCalls();
    expect(calls).toContain('prepfio-web-v0.1.0-rc.1.tar.gz');
    expect(calls).toContain('stage /tmp/prepfio-web-v0.1.0-rc.1.tar.gz v0.1.0-rc.1');
    expect(calls).not.toContain('install /tmp/');
  });

  it('needs no confirmation, because a candidate serves nothing', () => {
    const result = run(['stage']);

    expect(result.status).toBe(0);
    expect(result.out).not.toContain('needs confirmation');
  });

  it('tags the candidate locally and never pushes', () => {
    const result = run(['stage']);

    expect(result.status).toBe(0);
    expect(git(box.work, 'tag', '-l')).toBe('v0.1.0-rc.1');
    expect(git(box.work, 'cat-file', '-t', 'v0.1.0-rc.1')).toBe('tag');
    expect(git(box.work, 'ls-remote', '--tags', 'origin')).toBe('');
    expect(result.out).toContain('push origin v0.1.0-rc.1');
  });

  it('does not tag the candidate when the VM refuses it', () => {
    const result = run(['stage'], { FAIL_SHIP: '1' });

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('staging on the VM failed');
    expect(git(box.work, 'tag', '-l')).toBe('');
  });

  it('does not tag the candidate when the copy to the VM fails', () => {
    const result = run(['stage'], { FAIL_COPY: '1' });

    expect(result.status).not.toBe(0);
    expect(git(box.work, 'tag', '-l')).toBe('');
  });

  it('numbers a second candidate of the same version rc.2', () => {
    git(box.work, 'tag', '-a', 'v0.1.0-rc.1', '-m', 'first candidate');
    writeFileSync(path.join(box.work, 'public', 'logo.txt'), 'changed');
    git(box.work, 'commit', '-q', '-am', 'fix: another change');
    git(box.work, 'push', '-q', 'origin', 'staging');

    const result = run(['stage', '--dry-run']);

    expect(result.status).toBe(0);
    expect(existsSync(path.join(box.store, 'prepfio-web-v0.1.0-rc.2.tar.gz'))).toBe(true);
  });

  it('refuses a commit that is already staged', () => {
    git(box.work, 'tag', '-a', 'v0.1.0-rc.1', '-m', 'candidate');

    const result = run(['stage', '--dry-run']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('already staged as v0.1.0-rc.1');
    expect(pnpmCalls()).toEqual([]);
  });

  it('refuses a commit that is already released', () => {
    git(box.work, 'tag', '-a', 'v0.1.0', '-m', 'released');

    const result = run(['stage', '--dry-run']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('already released as v0.1.0');
  });

  it('refuses a commit that is on no remote branch', () => {
    git(box.work, 'switch', '-q', '-c', 'local-only');
    writeFileSync(path.join(box.work, 'public', 'logo.txt'), 'changed');
    git(box.work, 'commit', '-q', '-am', 'fix: local change');

    const result = run(['stage', '--ref', 'local-only', '--dry-run']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('is on no remote branch');
  });

  it('stops with no artifact when a gate fails', () => {
    const result = run(['stage', '--dry-run'], { FAIL_STEP: 'lint' });

    expect(result.status).not.toBe(0);
    expect(existsSync(path.join(box.store, 'prepfio-web-v0.1.0-rc.1.tar.gz'))).toBe(false);
  });

  it('refuses when the app catalog is not answering, like a release does', () => {
    const result = run(['stage', '--dry-run'], { CATALOG_DOWN: '1' });

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('catalog is not answering');
  });
});

describe('manual-release.sh without a step', () => {
  it.each([[[]], [['--yes']], [['--dry-run']]])('refuses %j and says to stage first', (args) => {
    const result = run(args);

    expect(result.status).toBe(2);
    expect(result.out).toContain('manual-release.sh stage');
    expect(gcloudCalls()).toBe('');
    expect(pnpmCalls()).toEqual([]);
  });
});

describe('manual-release.sh prod', () => {
  /** Stages the next candidate the way an operator would, then forgets what that step logged. */
  function stageFirst(): void {
    const staged = run(['stage']);
    expect(staged.status).toBe(0);
    rmSync(path.join(box.state, 'gcloud.log'), { force: true });
  }

  it('refuses when no candidate has been staged', () => {
    const result = run(['prod', '--yes']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('no staged release candidate');
    expect(gcloudCalls()).toBe('');
  });

  it('promotes the staged candidate on the VM without rebuilding or uploading it', () => {
    stageFirst();
    const buildsBefore = pnpmCalls().length;

    const result = run(['prod', '--yes']);

    expect(result.status).toBe(0);
    const calls = gcloudCalls();
    expect(calls).toContain('promote v0.1.0-rc.1 v0.1.0');
    expect(calls).not.toContain('.tar.gz');
    expect(calls).not.toContain('install /tmp/');
    expect(pnpmCalls().length).toBe(buildsBefore);
  });

  it('tags the final version on the candidate\'s own commit, locally, and never pushes', () => {
    stageFirst();

    const result = run(['prod', '--yes']);

    expect(result.status).toBe(0);
    expect(git(box.work, 'tag', '-l').split('\n').sort()).toEqual(['v0.1.0', 'v0.1.0-rc.1']);
    expect(git(box.work, 'cat-file', '-t', 'v0.1.0')).toBe('tag');
    expect(git(box.work, 'rev-parse', 'v0.1.0^{commit}')).toBe(git(box.work, 'rev-parse', 'v0.1.0-rc.1^{commit}'));
    expect(git(box.work, 'ls-remote', '--tags', 'origin')).toBe('');
    expect(result.out).toContain('push origin v0.1.0');
  });

  it('tags the commit that was staged even when the branch has moved on since', () => {
    stageFirst();
    const staged = git(box.work, 'rev-parse', 'HEAD');
    writeFileSync(path.join(box.work, 'public', 'logo.txt'), 'moved on');
    git(box.work, 'commit', '-q', '-am', 'fix: work that was never staged');
    git(box.work, 'push', '-q', 'origin', 'staging');

    const result = run(['prod', '--yes']);

    expect(result.status).toBe(0);
    expect(git(box.work, 'rev-parse', 'v0.1.0^{commit}')).toBe(staged);
    expect(git(box.work, 'rev-parse', 'v0.1.0^{commit}')).not.toBe(git(box.work, 'rev-parse', 'HEAD'));
  });

  it('asks for confirmation when it cannot see a terminal, and promotes nothing without it', () => {
    stageFirst();

    const result = run(['prod']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('needs confirmation');
    expect(gcloudCalls()).not.toContain('promote');
    expect(git(box.work, 'tag', '-l')).toBe('v0.1.0-rc.1');
  });

  it('shows what it would promote on a dry run and changes nothing', () => {
    stageFirst();

    const result = run(['prod', '--dry-run']);

    expect(result.status).toBe(0);
    expect(result.out).toContain('would promote v0.1.0-rc.1 to v0.1.0');
    expect(gcloudCalls()).not.toContain('promote');
    expect(git(box.work, 'tag', '-l')).toBe('v0.1.0-rc.1');
  });

  it('promotes the candidate named with --from and refuses one that was never staged', () => {
    stageFirst();

    const unknown = run(['prod', '--yes', '--from', 'v9.9.9-rc.1']);
    expect(unknown.status).not.toBe(0);
    expect(unknown.out).toContain('no staged release candidate v9.9.9-rc.1');

    const named = run(['prod', '--yes', '--from', 'v0.1.0-rc.1']);
    expect(named.status).toBe(0);
    expect(gcloudCalls()).toContain('promote v0.1.0-rc.1 v0.1.0');
  });

  it.each(['v0.1.0', 'v0.1.0-rc.1; rm -rf /', 'latest'])('refuses --from %s', (from) => {
    stageFirst();

    const result = run(['prod', '--yes', '--from', from]);

    expect(result.status).not.toBe(0);
    expect(gcloudCalls()).not.toContain('promote');
  });

  it('refuses a candidate that is already released', () => {
    stageFirst();
    run(['prod', '--yes']);
    rmSync(path.join(box.state, 'gcloud.log'), { force: true });

    const result = run(['prod', '--yes', '--from', 'v0.1.0-rc.1']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('already released as v0.1.0');
    expect(gcloudCalls()).not.toContain('promote');
  });

  it('picks the newest candidate that has not been released yet', () => {
    stageFirst();
    run(['prod', '--yes']);
    writeFileSync(path.join(box.work, 'public', 'logo.txt'), 'changed');
    git(box.work, 'commit', '-q', '-am', 'fix: a second change');
    git(box.work, 'push', '-q', 'origin', 'staging');
    expect(run(['stage']).status).toBe(0);
    rmSync(path.join(box.state, 'gcloud.log'), { force: true });

    const result = run(['prod', '--yes']);

    expect(result.status).toBe(0);
    expect(gcloudCalls()).toContain('promote v0.1.1-rc.1 v0.1.1');
  });

  it('does not tag when the VM refuses the promotion', () => {
    stageFirst();

    const result = run(['prod', '--yes'], { FAIL_SHIP: '1' });

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('promotion on the VM failed');
    expect(git(box.work, 'tag', '-l')).toBe('v0.1.0-rc.1');
  });

  it('does not tag when the site does not answer 200 afterwards', () => {
    stageFirst();

    const result = run(['prod', '--yes'], { SITE_CODE: '502' });

    expect(result.status).not.toBe(0);
    expect(result.out).toContain("answered '502'");
    expect(result.out).toContain('rollback');
    expect(git(box.work, 'tag', '-l')).toBe('v0.1.0-rc.1');
  });

  it('refuses when the app catalog stopped answering since it was staged', () => {
    stageFirst();

    const result = run(['prod', '--yes'], { CATALOG_DOWN: '1' });

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('catalog is not answering');
    expect(gcloudCalls()).not.toContain('promote');
  });

  it('ships the installer that knows how to promote, and tells the VM the live app address', () => {
    stageFirst();

    run(['prod', '--yes']);

    const calls = gcloudCalls();
    expect(calls).toContain('prepfio-web-release');
    expect(calls).toContain("ensure-env PREPFIO_API_URL 'https://study.prepfio.com'");
  });
});
