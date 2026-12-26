import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

const repo = path.resolve(__dirname, '../..');
let server = '';

/** The paths manual-release.sh packs, read from its tar command. */
function packagedPaths(): string[] {
  const script = readFileSync(path.join(repo, 'deploy/manual-release.sh'), 'utf8');
  const command = /tar -czf "\$ART"(?:[^\n]*\\\n)+[^\n]*/.exec(script)?.[0] ?? '';

  return command
    .split(/[\s\\]+/)
    .slice(3)
    .filter((word) => word !== '' && !word.startsWith('--'));
}

afterEach(() => rmSync(server, { recursive: true, force: true }));

describe('the release package', () => {
  // The server reads next.config.ts again when it starts, so whatever the config imports has to be in the package.
  it('holds everything the server needs to load the Next config', () => {
    server = mkdtempSync(path.join(tmpdir(), 'prepfio-package-'));
    // The build output and the installed packages are not needed to load the config.
    const sources = packagedPaths().filter((entry) => !['.next', 'public', 'node_modules', 'version.json'].includes(entry));
    for (const entry of sources) {
      mkdirSync(path.dirname(path.join(server, entry)), { recursive: true });
      cpSync(path.join(repo, entry), path.join(server, entry), { recursive: true });
    }
    symlinkSync(path.join(repo, 'node_modules'), path.join(server, 'node_modules'));

    const load = `require('next/dist/server/config').default('phase-production-server', process.cwd()).then((config) => console.log(typeof config.redirects))`;
    const output = execFileSync('node', ['-e', load], {
      cwd: server,
      encoding: 'utf8',
      stdio: 'pipe',
      env: { ...process.env, NODE_ENV: 'production', STATAMIC_BASE: 'http://cms.prepfio.test', NEXT_PUBLIC_APP_URL: 'http://study.prepfio.test' },
    });

    expect(sources).toContain('next.config.ts');
    expect(output).toContain('function');
  });
});
