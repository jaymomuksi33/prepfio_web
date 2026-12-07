import { execFileSync, spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  readlinkSync,
  realpathSync,
  rmSync,
  symlinkSync,
  utimesSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const INSTALLER = path.resolve(__dirname, '..', 'bin', 'prepfio-web-release');
const NODE_MAJOR = process.versions.node.split('.')[0] ?? '';
const ARCH = execFileSync('uname', ['-m'], { encoding: 'utf8' }).trim();

interface Sandbox {
  base: string;
  root: string;
  state: string;
  stubs: string;
}

interface Outcome {
  status: number | null;
  out: string;
}

let box: Sandbox;

function stub(name: string, body: string): void {
  const file = path.join(box.stubs, name);
  writeFileSync(file, `#!/usr/bin/env bash\n${body}\n`, { mode: 0o755 });
}

/** Fakes only what needs root or a real service. The installer itself, tar, sha256sum, flock and python3 are real. */
function installStubs(): void {
  stub('id', 'echo "${FAKE_UID:-0}"');
  stub('chown', 'exit 0');
  stub('systemd-run', 'exit "${SMOKE_RUN_EXIT:-0}"');
  stub(
    'systemctl',
    `case "$1" in
  is-active|stop) exit 0 ;;
  restart)
    dir="$(readlink -f "$PREPFIO_WEB_ROOT/current")"
    cd "$dir" || exit 1
    sleep 300 >/dev/null 2>&1 </dev/null &
    echo $! > "$STATE/pid"; echo $! >> "$STATE/pids"
    exit 0 ;;
  show) cat "$STATE/pid" 2>/dev/null || echo 0 ;;
esac`,
  );
  stub(
    'curl',
    `url="\${@: -1}"
case "$url" in
  *:3063*) f=smoke ;;
  *:3062*) f=local ;;
  https://*) f=proxy ;;
  *) f=other ;;
esac
cat "$STATE/$f-code" 2>/dev/null || echo 200`,
  );
}

function setCode(kind: 'smoke' | 'local' | 'proxy', code: number): void {
  writeFileSync(path.join(box.state, `${kind}-code`), String(code));
}

function run(args: string[], env: Record<string, string> = {}): Outcome {
  const result = spawnSync('bash', [INSTALLER, ...args], {
    encoding: 'utf8',
    env: {
      ...process.env,
      PATH: `${box.stubs}:${process.env.PATH ?? ''}`,
      PREPFIO_WEB_ROOT: box.root,
      PREPFIO_WEB_NODE: process.execPath,
      PREPFIO_WEB_PAUSE: '0',
      PREPFIO_WEB_SMOKE_TRIES: '2',
      PREPFIO_WEB_HEALTH_TRIES: '2',
      STATE: box.state,
      ...env,
    },
  });
  return { status: result.status, out: `${result.stdout}${result.stderr}` };
}

function versionJson(version: string): string {
  return JSON.stringify({ version, commit: 'abc123', node_major: NODE_MAJOR, arch: ARCH });
}

/** Creates a release directory the way the operator script lays one out. */
function makeRelease(dir: string, version: string): void {
  mkdirSync(path.join(dir, '.next'), { recursive: true });
  mkdirSync(path.join(dir, 'node_modules', 'next'), { recursive: true });
  writeFileSync(path.join(dir, '.next', 'BUILD_ID'), 'build');
  writeFileSync(path.join(dir, 'node_modules', 'next', 'package.json'), '{}');
  writeFileSync(path.join(dir, 'package.json'), '{}');
  writeFileSync(path.join(dir, 'version.json'), versionJson(version));
}

interface ArtifactOptions {
  stampedVersion?: string;
  omit?: string;
  wrongChecksum?: boolean;
}

function makeArtifact(version: string, options: ArtifactOptions = {}): string {
  const src = mkdtempSync(path.join(box.base, 'src-'));
  makeRelease(src, options.stampedVersion ?? version);
  if (options.omit) rmSync(path.join(src, options.omit), { recursive: true, force: true });
  const artifact = path.join(box.base, `artifact-${version}.tar.gz`);
  execFileSync('tar', ['-czf', artifact, '-C', src, '.']);
  const sum = options.wrongChecksum
    ? '0'.repeat(64)
    : execFileSync('sha256sum', [artifact], { encoding: 'utf8' }).split(' ')[0];
  writeFileSync(`${artifact}.sha256`, `${sum}  ${path.basename(artifact)}\n`);
  return artifact;
}

function installLive(version: string): string {
  const dir = path.join(box.root, 'releases', version);
  makeRelease(dir, version);
  symlinkSync(dir, path.join(box.root, 'current'));
  return dir;
}

function liveVersion(): string {
  return path.basename(realpathSync(path.join(box.root, 'current')));
}

function releases(): string[] {
  return readdirSync(path.join(box.root, 'releases')).sort();
}

beforeEach(() => {
  const base = realpathSync(mkdtempSync(path.join(tmpdir(), 'web-release-')));
  box = { base, root: path.join(base, 'web'), state: path.join(base, 'state'), stubs: path.join(base, 'bin') };
  for (const dir of [box.root, box.state, box.stubs, path.join(box.root, 'releases'), path.join(box.root, 'shared')]) {
    mkdirSync(dir, { recursive: true });
  }
  writeFileSync(path.join(box.root, 'shared', '.env'), 'STATAMIC_BASE=https://cms.example.test\n');
  installStubs();
});

afterEach(() => {
  const pids = path.join(box.state, 'pids');
  if (existsSync(pids)) {
    for (const pid of readFileSync(pids, 'utf8').split('\n').filter(Boolean)) {
      try {
        process.kill(Number(pid));
      } catch {
        // the process already ended
      }
    }
  }
  rmSync(box.base, { recursive: true, force: true });
});

describe('prepfio-web-release install', () => {
  it('unpacks, smoke-tests, switches and keeps the previous release', () => {
    installLive('v0.0.1');
    const artifact = makeArtifact('v0.1.0');

    const result = run(['install', artifact, 'v0.1.0']);

    expect(result.status).toBe(0);
    expect(liveVersion()).toBe('v0.1.0');
    expect(releases()).toEqual(['v0.0.1', 'v0.1.0']);
    expect(result.out).toContain('serving v0.1.0 (previous: v0.0.1)');
  });

  it('serves a first release when nothing is live yet', () => {
    const artifact = makeArtifact('v0.1.0');

    const result = run(['install', artifact, 'v0.1.0']);

    expect(result.status).toBe(0);
    expect(liveVersion()).toBe('v0.1.0');
    expect(result.out).toContain('(previous: none)');
  });

  it('leaves the live release untouched when the new one fails its smoke test', () => {
    installLive('v0.0.1');
    setCode('smoke', 500);
    const artifact = makeArtifact('v0.1.0');

    const result = run(['install', artifact, 'v0.1.0']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('live release is untouched');
    expect(liveVersion()).toBe('v0.0.1');
    expect(releases()).toEqual(['v0.0.1']);
  });

  it('leaves the live release untouched when the smoke unit cannot even start', () => {
    installLive('v0.0.1');
    const artifact = makeArtifact('v0.1.0');

    const result = run(['install', artifact, 'v0.1.0'], { SMOKE_RUN_EXIT: '1' });

    expect(result.status).not.toBe(0);
    expect(liveVersion()).toBe('v0.0.1');
    expect(releases()).toEqual(['v0.0.1']);
  });

  it('rolls back to the previous release when the switched release is unhealthy', () => {
    installLive('v0.0.1');
    setCode('local', 500);
    const artifact = makeArtifact('v0.1.0');

    const result = run(['install', artifact, 'v0.1.0']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('rolled back');
    expect(liveVersion()).toBe('v0.0.1');
  });

  it('rolls back when nginx cannot reach the new release', () => {
    installLive('v0.0.1');
    setCode('proxy', 502);
    const artifact = makeArtifact('v0.1.0');

    const result = run(['install', artifact, 'v0.1.0']);

    expect(result.status).not.toBe(0);
    expect(liveVersion()).toBe('v0.0.1');
  });

  it('refuses a version that is not a plain semver', () => {
    const artifact = makeArtifact('v0.1.0');

    const result = run(['install', artifact, 'v0.1.0; rm -rf /']);

    expect(result.status).toBe(2);
    expect(result.out).toContain('refusing version');
    expect(releases()).toEqual([]);
  });

  it('refuses to run without root', () => {
    const artifact = makeArtifact('v0.1.0');

    const result = run(['install', artifact, 'v0.1.0'], { FAKE_UID: '1000' });

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('run with sudo');
  });

  it('refuses an artifact whose checksum does not match', () => {
    const artifact = makeArtifact('v0.1.0', { wrongChecksum: true });

    const result = run(['install', artifact, 'v0.1.0']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('checksum mismatch');
    expect(releases()).toEqual([]);
  });

  it('refuses an artifact that ships without a checksum file', () => {
    const artifact = makeArtifact('v0.1.0');
    rmSync(`${artifact}.sha256`);

    const result = run(['install', artifact, 'v0.1.0']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('integrity cannot be checked');
  });

  it('refuses an artifact with absolute paths', () => {
    const outside = path.join(box.base, 'outside.txt');
    writeFileSync(outside, 'x');
    const artifact = path.join(box.base, 'evil.tar.gz');
    execFileSync('tar', ['-czPf', artifact, outside]);
    const sum = execFileSync('sha256sum', [artifact], { encoding: 'utf8' }).split(' ')[0];
    writeFileSync(`${artifact}.sha256`, `${sum}  evil.tar.gz\n`);

    const result = run(['install', artifact, 'v0.1.0']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('absolute or parent paths');
  });

  it('refuses an incomplete artifact and removes what it unpacked', () => {
    const artifact = makeArtifact('v0.1.0', { omit: '.next/BUILD_ID' });

    const result = run(['install', artifact, 'v0.1.0']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('incomplete');
    expect(releases()).toEqual([]);
  });

  it('refuses an artifact stamped with a different version', () => {
    const artifact = makeArtifact('v0.1.0', { stampedVersion: 'v9.9.9' });

    const result = run(['install', artifact, 'v0.1.0']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('version.json says');
    expect(releases()).toEqual([]);
  });

  it('refuses to reinstall the live version', () => {
    installLive('v0.1.0');
    const artifact = makeArtifact('v0.1.0');

    const result = run(['install', artifact, 'v0.1.0']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('already the live release');
  });

  it('refuses when the settings file is missing', () => {
    rmSync(path.join(box.root, 'shared', '.env'));
    const artifact = makeArtifact('v0.1.0');

    const result = run(['install', artifact, 'v0.1.0']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('.env is missing');
  });

  it('keeps the newest five releases and never prunes the live or the previous one', () => {
    for (let i = 1; i <= 6; i += 1) {
      const dir = path.join(box.root, 'releases', `v0.0.${i}`);
      makeRelease(dir, `v0.0.${i}`);
      const when = new Date(Date.now() - (10 - i) * 86_400_000);
      utimesSync(dir, when, when);
    }
    symlinkSync(path.join(box.root, 'releases', 'v0.0.1'), path.join(box.root, 'current'));
    const artifact = makeArtifact('v0.1.0');

    const result = run(['install', artifact, 'v0.1.0']);

    expect(result.status).toBe(0);
    expect(releases()).toContain('v0.1.0');
    expect(releases()).toContain('v0.0.1');
    expect(releases().length).toBeLessThanOrEqual(6);
    expect(result.out).toContain('pruned');
  });
});

describe('prepfio-web-release rollback', () => {
  it('returns to the most recent other release', () => {
    const older = path.join(box.root, 'releases', 'v0.0.1');
    makeRelease(older, 'v0.0.1');
    utimesSync(older, new Date(Date.now() - 86_400_000), new Date(Date.now() - 86_400_000));
    installLive('v0.1.0');

    const result = run(['rollback']);

    expect(result.status).toBe(0);
    expect(liveVersion()).toBe('v0.0.1');
  });

  it('returns to the release it is told to', () => {
    makeRelease(path.join(box.root, 'releases', 'v0.0.1'), 'v0.0.1');
    makeRelease(path.join(box.root, 'releases', 'v0.0.2'), 'v0.0.2');
    installLive('v0.1.0');

    const result = run(['rollback', 'v0.0.1']);

    expect(result.status).toBe(0);
    expect(liveVersion()).toBe('v0.0.1');
  });

  it('refuses a version that is not a plain semver', () => {
    installLive('v0.1.0');

    const result = run(['rollback', '../../etc']);

    expect(result.status).toBe(2);
    expect(liveVersion()).toBe('v0.1.0');
  });

  it('refuses when there is nothing to go back to', () => {
    installLive('v0.1.0');

    const result = run(['rollback']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('no release to roll back to');
  });
});

describe('prepfio-web-release status', () => {
  it('names the live release and lists the others', () => {
    makeRelease(path.join(box.root, 'releases', 'v0.0.1'), 'v0.0.1');
    installLive('v0.1.0');

    const result = run(['status']);

    expect(result.status).toBe(0);
    expect(result.out).toMatch(/"version":\s*"v0\.1\.0"/);
    expect(result.out).toContain('v0.0.1');
  });
});

describe('prepfio-web-release ensure-env', () => {
  const envFile = (): string => readFileSync(path.join(box.root, 'shared', '.env'), 'utf8');

  it('adds a missing setting and says only its name', () => {
    const result = run(['ensure-env', 'PREPFIO_API_URL', 'https://study.example.test']);

    expect(result.status).toBe(0);
    expect(result.out).toContain('added PREPFIO_API_URL');
    expect(result.out).not.toContain('study.example.test');
    expect(envFile()).toContain('PREPFIO_API_URL=https://study.example.test\n');
  });

  it('never rewrites a setting that already has a value', () => {
    run(['ensure-env', 'PREPFIO_API_URL', 'https://first.example.test']);

    const result = run(['ensure-env', 'PREPFIO_API_URL', 'https://second.example.test']);

    expect(result.status).toBe(0);
    expect(result.out).toContain('already set');
    expect(envFile()).toContain('https://first.example.test');
    expect(envFile()).not.toContain('second.example.test');
  });

  it('starts a new line when the file does not end with one', () => {
    writeFileSync(path.join(box.root, 'shared', '.env'), 'STATAMIC_BASE=https://cms.example.test');

    run(['ensure-env', 'PREPFIO_API_URL', 'https://study.example.test']);

    expect(envFile().split('\n')).toEqual([
      'STATAMIC_BASE=https://cms.example.test',
      'PREPFIO_API_URL=https://study.example.test',
      '',
    ]);
  });

  it('refuses a key that is not an upper-case setting name', () => {
    const result = run(['ensure-env', 'api-url; rm -rf /', 'x']);

    expect(result.status).toBe(2);
    expect(envFile()).not.toContain('rm -rf');
  });

  it('refuses an empty or multi-line value', () => {
    expect(run(['ensure-env', 'PREPFIO_API_URL', '']).status).toBe(2);
    expect(run(['ensure-env', 'PREPFIO_API_URL', 'a\nB=c']).status).toBe(2);
    expect(envFile()).not.toContain('PREPFIO_API_URL');
  });
});

describe('prepfio-web-release usage', () => {
  it('prints usage and fails for an unknown command', () => {
    const result = run(['explode']);

    expect(result.status).toBe(2);
    expect(result.out).toContain('prepfio-web-release install');
  });

  it('points current at an absolute path', () => {
    installLive('v0.0.1');
    const artifact = makeArtifact('v0.1.0');

    run(['install', artifact, 'v0.1.0']);

    expect(readlinkSync(path.join(box.root, 'current'))).toBe(path.join(box.root, 'releases', 'v0.1.0'));
  });
});

describe('prepfio-web-release stage', () => {
  it('unpacks a release candidate, smoke-tests it with the live settings and leaves the live release serving', () => {
    installLive('v0.0.1');
    const artifact = makeArtifact('v0.1.0-rc.1');

    const result = run(['stage', artifact, 'v0.1.0-rc.1']);

    expect(result.status).toBe(0);
    expect(releases()).toEqual(['v0.0.1', 'v0.1.0-rc.1']);
    expect(liveVersion()).toBe('v0.0.1');
    expect(existsSync(path.join(box.state, 'pids'))).toBe(false);
    expect(result.out).toContain('staged v0.1.0-rc.1');
    expect(result.out).toContain('not serving');
  });

  it('stages when nothing is live yet', () => {
    const artifact = makeArtifact('v0.1.0-rc.1');

    const result = run(['stage', artifact, 'v0.1.0-rc.1']);

    expect(result.status).toBe(0);
    expect(releases()).toEqual(['v0.1.0-rc.1']);
  });

  it('removes the candidate and leaves the live release alone when it fails its smoke test', () => {
    installLive('v0.0.1');
    setCode('smoke', 500);
    const artifact = makeArtifact('v0.1.0-rc.1');

    const result = run(['stage', artifact, 'v0.1.0-rc.1']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('did not answer 200 on the smoke port');
    expect(releases()).toEqual(['v0.0.1']);
    expect(liveVersion()).toBe('v0.0.1');
  });

  it.each(['v0.1.0', 'v0.1.0-rc', 'v0.1.0-rc.1; rm -rf /', '../v0.1.0-rc.1', 'v0.1.0-rc.x'])(
    'refuses %s as a release candidate version',
    (version) => {
      const artifact = makeArtifact('v0.1.0-rc.1');

      const result = run(['stage', artifact, version]);

      expect(result.status).toBe(2);
      expect(result.out).toContain('refusing version');
      expect(releases()).toEqual([]);
    },
  );

  it('refuses a candidate version when asked to install it, so only a promoted release can go live', () => {
    const artifact = makeArtifact('v0.1.0-rc.1');

    const result = run(['install', artifact, 'v0.1.0-rc.1']);

    expect(result.status).toBe(2);
    expect(releases()).toEqual([]);
  });

  it('refuses an artifact whose checksum does not match', () => {
    const artifact = makeArtifact('v0.1.0-rc.1', { wrongChecksum: true });

    const result = run(['stage', artifact, 'v0.1.0-rc.1']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('checksum mismatch');
    expect(releases()).toEqual([]);
  });

  it('refuses an artifact stamped with another version, and removes it', () => {
    const artifact = makeArtifact('v0.1.0-rc.1', { stampedVersion: 'v0.1.0-rc.2' });

    const result = run(['stage', artifact, 'v0.1.0-rc.1']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain("version.json says 'v0.1.0-rc.2'");
    expect(releases()).toEqual([]);
  });

  it('refuses an incomplete artifact', () => {
    const artifact = makeArtifact('v0.1.0-rc.1', { omit: '.next' });

    const result = run(['stage', artifact, 'v0.1.0-rc.1']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('artifact is incomplete');
    expect(releases()).toEqual([]);
  });

  it('restages the same candidate by replacing it', () => {
    const artifact = makeArtifact('v0.1.0-rc.1');
    run(['stage', artifact, 'v0.1.0-rc.1']);

    const result = run(['stage', artifact, 'v0.1.0-rc.1']);

    expect(result.status).toBe(0);
    expect(releases()).toEqual(['v0.1.0-rc.1']);
  });

  it('refuses to run without root', () => {
    const artifact = makeArtifact('v0.1.0-rc.1');

    const result = run(['stage', artifact, 'v0.1.0-rc.1'], { FAKE_UID: '1000' });

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('run with sudo');
  });
});

describe('prepfio-web-release promote', () => {
  /** A candidate staged earlier, laid out the way `stage` leaves it. */
  function stageCandidate(version: string): string {
    const dir = path.join(box.root, 'releases', version);
    makeRelease(dir, version);
    return dir;
  }

  function stamp(dir: string): Record<string, unknown> {
    const parsed: unknown = JSON.parse(readFileSync(path.join(dir, 'version.json'), 'utf8'));
    if (typeof parsed !== 'object' || parsed === null) throw new Error('version.json is not an object');
    return Object.fromEntries(Object.entries(parsed));
  }

  it('promotes the staged candidate to the final version without unpacking anything again', () => {
    installLive('v0.0.1');
    stageCandidate('v0.1.0-rc.1');

    const result = run(['promote', 'v0.1.0-rc.1', 'v0.1.0']);

    expect(result.status).toBe(0);
    expect(liveVersion()).toBe('v0.1.0');
    expect(releases()).toEqual(['v0.0.1', 'v0.1.0', 'v0.1.0-rc.1']);
    expect(result.out).toContain('serving v0.1.0 (previous: v0.0.1)');
    expect(result.out).not.toContain('unpacking');
  });

  it('re-stamps only the final release and records where it came from, leaving the candidate as it was', () => {
    installLive('v0.0.1');
    const candidate = stageCandidate('v0.1.0-rc.1');

    run(['promote', 'v0.1.0-rc.1', 'v0.1.0']);

    expect(stamp(path.join(box.root, 'releases', 'v0.1.0'))).toMatchObject({ version: 'v0.1.0', promoted_from: 'v0.1.0-rc.1', commit: 'abc123' });
    expect(stamp(candidate)).toMatchObject({ version: 'v0.1.0-rc.1' });
    expect(stamp(candidate)).not.toHaveProperty('promoted_from');
  });

  it('serves the same bytes that were staged', () => {
    installLive('v0.0.1');
    const candidate = stageCandidate('v0.1.0-rc.1');
    writeFileSync(path.join(candidate, '.next', 'BUILD_ID'), 'the-staged-build');

    run(['promote', 'v0.1.0-rc.1', 'v0.1.0']);

    expect(readFileSync(path.join(box.root, 'releases', 'v0.1.0', '.next', 'BUILD_ID'), 'utf8')).toBe('the-staged-build');
  });

  it('refuses a candidate that was never staged', () => {
    installLive('v0.0.1');

    const result = run(['promote', 'v0.1.0-rc.1', 'v0.1.0']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('no staged release v0.1.0-rc.1');
    expect(liveVersion()).toBe('v0.0.1');
  });

  it('refuses a final version that is not the candidate\'s own', () => {
    installLive('v0.0.1');
    stageCandidate('v0.1.0-rc.1');

    const result = run(['promote', 'v0.1.0-rc.1', 'v0.2.0']);

    expect(result.status).toBe(2);
    expect(result.out).toContain('is not a candidate of v0.2.0');
    expect(liveVersion()).toBe('v0.0.1');
  });

  it.each([
    ['v0.1.0', 'v0.1.0'],
    ['v0.1.0-rc.1', 'v0.1.0-rc.1'],
    ['v0.1.0-rc.1; rm -rf /', 'v0.1.0'],
    ['v0.1.0-rc.1', 'v0.1.0; rm -rf /'],
    ['../v0.1.0-rc.1', 'v0.1.0'],
  ])('refuses the versions %s and %s', (candidate, final) => {
    installLive('v0.0.1');

    const result = run(['promote', candidate, final]);

    expect(result.status).toBe(2);
    expect(result.out).toContain('refusing version');
    expect(liveVersion()).toBe('v0.0.1');
  });

  it('refuses a staged directory whose stamp is not the candidate it claims to be', () => {
    installLive('v0.0.1');
    const dir = path.join(box.root, 'releases', 'v0.1.0-rc.1');
    makeRelease(dir, 'v0.9.9-rc.7');

    const result = run(['promote', 'v0.1.0-rc.1', 'v0.1.0']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain("version.json says 'v0.9.9-rc.7'");
    expect(liveVersion()).toBe('v0.0.1');
    expect(releases()).toEqual(['v0.0.1', 'v0.1.0-rc.1']);
  });

  it('leaves the live release untouched and removes the final directory when the smoke test fails', () => {
    installLive('v0.0.1');
    stageCandidate('v0.1.0-rc.1');
    setCode('smoke', 500);

    const result = run(['promote', 'v0.1.0-rc.1', 'v0.1.0']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('live release is untouched');
    expect(liveVersion()).toBe('v0.0.1');
    expect(releases()).toEqual(['v0.0.1', 'v0.1.0-rc.1']);
  });

  it('rolls back to the previous release when the promoted one is unhealthy, keeping the candidate to try again', () => {
    installLive('v0.0.1');
    stageCandidate('v0.1.0-rc.1');
    setCode('local', 500);

    const result = run(['promote', 'v0.1.0-rc.1', 'v0.1.0']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('rolled back');
    expect(liveVersion()).toBe('v0.0.1');
    expect(releases()).toContain('v0.1.0-rc.1');
  });

  it('refuses when the final version is already the live release', () => {
    installLive('v0.1.0');
    stageCandidate('v0.1.0-rc.1');

    const result = run(['promote', 'v0.1.0-rc.1', 'v0.1.0']);

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('already the live release');
  });

  it('refuses to run without root', () => {
    installLive('v0.0.1');
    stageCandidate('v0.1.0-rc.1');

    const result = run(['promote', 'v0.1.0-rc.1', 'v0.1.0'], { FAKE_UID: '1000' });

    expect(result.status).not.toBe(0);
    expect(result.out).toContain('run with sudo');
  });
});
