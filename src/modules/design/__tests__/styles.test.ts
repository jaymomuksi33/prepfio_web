import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const STYLES = path.join(__dirname, '../styles');

/** The selector list of every style rule in a sheet, including those inside at-rules. */
function selectors(css: string): string[] {
  const found: string[] = [];
  const withoutFrames = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@keyframes[^{]+\{(?:[^{}]*\{[^{}]*\})*\s*\}/g, '');
  for (const match of withoutFrames.matchAll(/(?:^|[{}])\s*([^{}]+?)\{/g)) {
    const head = match[1]?.trim() ?? '';
    if (!head.startsWith('@')) found.push(head);
  }

  return found;
}

describe('the design stylesheets', () => {
  it.each(readdirSync(STYLES))('%s styles only the designed pages, never the navigation around them', (file) => {
    const css = readFileSync(path.join(STYLES, file), 'utf8');
    const heads = selectors(css);

    expect(heads.length).toBeGreaterThan(10);
    for (const head of heads) {
      // Commas inside :where()/:is() belong to one selector.
      const flat = head.replace(/\([^()]*(\([^()]*\))?[^()]*\)/g, '');
      for (const selector of flat.split(',')) expect(selector.trim()).toMatch(/^\.pfd(-teas|-exam)?(?![\w-])/);
    }
    expect(css).not.toContain('@font-face');
  });
});
