import { readdirSync, readFileSync, statSync } from 'node:fs';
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
  it.each(readdirSync(STYLES).filter((file) => file !== 'fonts.css'))('%s styles only the designed pages, never the navigation around them', (file) => {
    const css = readFileSync(path.join(STYLES, file), 'utf8');
    const heads = selectors(css);

    expect(heads.length).toBeGreaterThan(file === 'extras.css' ? 0 : 10);
    for (const head of heads) {
      // Commas inside :where()/:is() belong to one selector.
      const flat = head.replace(/\([^()]*(\([^()]*\))?[^()]*\)/g, '');
      for (const selector of flat.split(',')) expect(selector.trim()).toMatch(/^\.pfd(-teas|-exam)?(?![\w-])/);
    }
    expect(css).not.toContain('@font-face');
  });

  it('draw headings in the face the design ships, without restyling the navigation', () => {
    const css = readFileSync(path.join(STYLES, 'fonts.css'), 'utf8');

    expect(css).toContain("url('../fonts/manrope-bold.woff2') format('woff2')");
    expect(statSync(path.join(STYLES, '../fonts/manrope-bold.woff2')).size).toBeLessThan(40_000);
    for (const head of selectors(css)) expect(head).toBe('.pfd, .pfd-teas, .pfd-exam');
  });

  it('use no class name the site styles too, which would leak into the design', () => {
    const site = readFileSync(path.join(__dirname, '../../../app/globals.css'), 'utf8');
    const classes = (css: string) => new Set(selectors(css).flatMap((head) => head.match(/\.[a-z][\w-]*/gi) ?? []));
    const ours = new Set(readdirSync(STYLES).flatMap((file) => [...classes(readFileSync(path.join(STYLES, file), 'utf8'))]));

    // `.section` only sets the space and position each design sheet sets for itself.
    expect([...classes(site)].filter((name) => ours.has(name) && name !== '.section')).toEqual([]);
  });
});
