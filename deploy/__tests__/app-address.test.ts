import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const read = (file: string): string => readFileSync(path.resolve(__dirname, '../..', file), 'utf8');

/** Where "Get started free" and "Log in" lead. A wrong or dead host here turns away every visitor who signs up. */
describe('the study app address', () => {
  it('is what the production configuration builds the site with', () => {
    expect(read('apphosting.yaml')).toMatch(/- variable: NEXT_PUBLIC_APP_URL\s+value: https:\/\/study\.prepfio\.com\n/);
  });

  it('is what operators are told to set', () => {
    expect(read('README.md')).toContain('NEXT_PUBLIC_APP_URL=https://study.prepfio.com');
    expect(read('README.md')).not.toContain('app.prepfio.com');
  });
});
