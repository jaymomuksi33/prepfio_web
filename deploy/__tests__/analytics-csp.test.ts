import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

/** Whether a policy lets a page reach a URL under a directive: CSP host sources, where `*.` means subdomains only. */
function allows(policy: string, directive: string, address: string): boolean {
  const sources = policy.split('; ').find((entry) => entry.startsWith(`${directive} `))?.split(' ').slice(1) ?? [];
  const url = new URL(address);

  return sources.some((source) => {
    const match = /^(https?):\/\/(\*\.)?([^/*]+)$/.exec(source);
    if (!match || `${match[1]}:` !== url.protocol) {
      return false;
    }

    return match[2] ? url.hostname.endsWith(`.${match[3]}`) : url.hostname === match[3];
  });
}

let policy = '';

beforeAll(async () => {
  vi.stubEnv('NODE_ENV', 'production');
  vi.stubEnv('STATAMIC_BASE', 'https://cms.example.test');
  vi.stubEnv('NEXT_PUBLIC_APP_URL', 'https://study.example.test/');
  const config = (await import('../../next.config')).default;
  const rules = (await config.headers?.()) ?? [];
  policy = rules.flatMap((rule) => rule.headers).find((header) => header.key === 'Content-Security-Policy')?.value ?? '';
});

afterAll(() => {
  vi.unstubAllEnvs();
});

describe('the production security policy lets Google Analytics report', () => {
  // The hosts Google lists for Analytics: https://developers.google.com/tag-platform/security/guides/csp
  it.each([
    'https://analytics.google.com/g/collect',
    'https://region1.analytics.google.com/g/collect',
    'https://www.google-analytics.com/g/collect',
    'https://www.google.com/g/collect',
    'https://stats.g.doubleclick.net/g/collect',
    'https://pagead2.googlesyndication.com/ccm/collect',
  ])('sends to %s', (address) => {
    expect(allows(policy, 'connect-src', address)).toBe(true);
  });

  it.each(['https://www.google.com/ads/ga-audiences', 'https://stats.g.doubleclick.net/r/collect', 'https://www.google-analytics.com/collect'])(
    'loads its pixel from %s',
    (address) => {
      expect(allows(policy, 'img-src', address)).toBe(true);
    },
  );

  it.each([
    ['connect-src', 'https://google.com.attacker.test/collect'],
    ['connect-src', 'https://attacker.test/collect'],
    ['script-src', 'https://www.google.com/anything.js'],
    ['script-src', 'https://stats.g.doubleclick.net/anything.js'],
  ])('and opens nothing else: %s %s', (directive, address) => {
    expect(allows(policy, directive, address)).toBe(false);
  });

  it('never allows eval', () => {
    expect(policy).toContain("script-src 'self'");
    expect(policy).not.toContain('unsafe-eval');
  });
});

describe('the production security policy and the study app', () => {
  it('shows the lesson images the app serves', () => {
    expect(allows(policy, 'img-src', 'https://study.example.test/storage/12/diagram.png')).toBe(true);
  });

  it('loads nothing else from the app', () => {
    expect(allows(policy, 'script-src', 'https://study.example.test/anything.js')).toBe(false);
  });
});
