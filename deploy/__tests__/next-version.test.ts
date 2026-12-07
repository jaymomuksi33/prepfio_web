import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const SCRIPT = path.resolve(__dirname, '..', 'next-version.sh');

const IDENTITY = {
  GIT_AUTHOR_NAME: 'Release Test',
  GIT_AUTHOR_EMAIL: 'release@example.test',
  GIT_COMMITTER_NAME: 'Release Test',
  GIT_COMMITTER_EMAIL: 'release@example.test',
};

let repo = '';

function git(...args: string[]): string {
  return execFileSync('git', args, { cwd: repo, encoding: 'utf8', env: { ...process.env, ...IDENTITY } });
}

function commit(subject: string, body = ''): void {
  git('commit', '--allow-empty', '-q', '-m', body === '' ? subject : `${subject}\n\n${body}`);
}

function nextVersion(): string {
  return execFileSync('bash', [SCRIPT], { cwd: repo, encoding: 'utf8' }).trim();
}

beforeEach(() => {
  repo = mkdtempSync(path.join(tmpdir(), 'next-version-'));
  git('init', '-q');
});

afterEach(() => {
  rmSync(repo, { recursive: true, force: true });
});

describe('next-version.sh', () => {
  it('starts at v0.1.0 when nothing has been released yet', () => {
    commit('fix: first change');

    expect(nextVersion()).toBe('v0.1.0');
  });

  it('bumps the patch for a fix after the last release', () => {
    commit('feat: the first release');
    git('tag', 'v1.2.3');
    commit('fix: a bug');

    expect(nextVersion()).toBe('v1.2.4');
  });

  it('bumps the minor for a feat', () => {
    commit('feat: the first release');
    git('tag', 'v1.2.3');
    commit('feat: something new');
    commit('fix: a bug');

    expect(nextVersion()).toBe('v1.3.0');
  });

  it('bumps the major for a type with an exclamation mark', () => {
    commit('feat: the first release');
    git('tag', 'v1.2.3');
    commit('feat!: drop the old catalog');

    expect(nextVersion()).toBe('v2.0.0');
  });

  it('bumps the major for a BREAKING CHANGE footer', () => {
    commit('feat: the first release');
    git('tag', 'v1.2.3');
    commit('fix: change a contract', 'BREAKING CHANGE: the response shape changed');

    expect(nextVersion()).toBe('v2.0.0');
  });

  it('counts only commits made after the last release tag', () => {
    commit('feat: old feature');
    git('tag', 'v1.2.3');
    commit('fix: only a fix since');

    expect(nextVersion()).toBe('v1.2.4');
  });

  it('ignores suffixed tags when it looks for the last release', () => {
    commit('feat: the first release');
    git('tag', 'v1.2.3');
    commit('fix: after the release');
    git('tag', 'v1.3.0-rc.1');

    expect(nextVersion()).toBe('v1.2.4');
  });

  it('takes the highest version, not the newest tag', () => {
    commit('feat: a');
    git('tag', 'v1.10.0');
    commit('fix: b');
    git('tag', 'v1.9.0');
    commit('fix: c');

    expect(nextVersion()).toBe('v1.10.1');
  });
});
