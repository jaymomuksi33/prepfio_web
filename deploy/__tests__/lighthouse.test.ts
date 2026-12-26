import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { describe, expect, it } from 'vitest';

const read = (path: string): string => readFileSync(path, 'utf8');
const sources = readdirSync('src', { recursive: true, encoding: 'utf8' })
  .filter((path) => /\.tsx?$/.test(path) && !path.includes('__'))
  .map((path) => join('src', path));

/** The source file an import points at, when it is one of ours. */
function resolve(from: string, spec: string): string | undefined {
  const base = spec.startsWith('@/') ? `src/${spec.slice(2)}` : spec.startsWith('.') ? normalize(join(dirname(from), spec)) : null;

  return base === null ? undefined : [`${base}.ts`, `${base}.tsx`, `${base}/index.ts`, `${base}/index.tsx`, base].find((path) => sources.includes(path));
}

/** Every import chain from a browser component that ends at the given package. */
function chainsFromTheBrowserTo(dependency: string): string[] {
  const queue = sources.filter((path) => read(path).startsWith("'use client'")).map((path) => [path]);
  const visited = new Set<string>();
  const chains: string[] = [];

  for (const chain of queue) {
    const file = chain[chain.length - 1];
    const source = read(file);
    if (visited.has(file) || source.startsWith("'use server'")) {
      continue;
    }
    visited.add(file);

    for (const match of source.matchAll(/^(?:import|export)\s+(?!type\b)(?:[^;]*?\sfrom\s+)?'([^']+)'/gm)) {
      const next = resolve(file, match[1]);
      if (match[1] === dependency) {
        chains.push(`${chain.join(' > ')} > ${dependency}`);
      } else if (next) {
        queue.push([...chain, next]);
      }
    }
  }

  return chains;
}

const css = read('src/app/globals.css');
const light = css.slice(css.indexOf(':root'), css.indexOf('\n.dark {'));

/** A light-theme token as linear sRGB. */
function token(name: string): number[] {
  const match = new RegExp(`--${name}:\\s*oklch\\(([\\d.]+) ([\\d.]+) ([\\d.]+)\\)`).exec(light);
  if (!match) {
    throw new Error(`--${name} is not defined`);
  }
  const [L, C, H] = match.slice(1).map(Number);
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;

  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map(
    (value) => Math.min(1, Math.max(0, value)),
  );
}

const encode = (v: number): number => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
const decode = (v: number): number => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);

/** A translucent fill as the browser paints it over a surface. */
const over = (fill: number[], surface: number[], alpha: number): number[] => fill.map((v, i) => decode(alpha * encode(v) + (1 - alpha) * encode(surface[i])));

function contrast(a: number[], b: number[]): number {
  const [x, y] = [a, b].map(([r, g, bl]) => 0.2126 * r + 0.7152 * g + 0.0722 * bl);

  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

describe('what every page sends to the browser', () => {
  it('leaves the validation library on the server', () => {
    expect(chainsFromTheBrowserTo('zod')).toEqual([]);
  });

  // Delaying it to `lazyOnload` was measured on the live page: the blocking time and the score did not improve, and a
  // visitor who left early was never counted.
  it('loads Tag Manager as soon as the page is interactive, so short visits are counted', () => {
    expect(read('src/modules/core/components/layout/tracking-scripts.tsx')).toContain('<Script id="gtm-init">');
  });
});

describe('text can be read', () => {
  const surfaces = ['card', 'background', 'bg-tint'];

  it.each(['muted-foreground', 'success-text', 'warning-text'])('%s on every light surface', (name) => {
    for (const surface of surfaces) {
      expect(contrast(token(name), token(surface)), `${name} on ${surface}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it.each([
    ['success-text', 'success', 0.2],
    ['warning-text', 'warning', 0.2],
  ])('%s on a %s wash', (text, fill, alpha) => {
    for (const surface of surfaces) {
      expect(contrast(token(text), over(token(fill), token(surface), alpha)), `${text} on ${surface}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('accent text on the eyebrow wash', () => {
    const alpha = Number(/\.eyebrow \{[^}]*?var\(--accent\) (\d+)%, transparent/.exec(css)?.[1]) / 100;
    for (const surface of surfaces) {
      expect(contrast(token('accent'), over(token('accent'), token(surface), alpha)), surface).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('never sets words in the bright success or warning colour', () => {
    const offenders = sources.filter((path) => /\btext-(success|warning)(?![-\w])/.test(read(path)));

    expect(offenders).toEqual([]);
  });

  // The inverted tone is dark in the light theme and light in the dark one, so it needs the other theme's text colours.
  it.each(['accent', 'muted-foreground', 'success-text', 'warning-text'])('swaps %s on an inverted banner, in both themes', (name) => {
    const inverted = /inverted:\s*'([^']+)'/.exec(read('src/modules/blog/components/banners/banner-shell.tsx'))?.[1].split(' ') ?? [];

    expect(inverted.some((entry) => entry.startsWith(`[--${name}:`))).toBe(true);
    expect(inverted.some((entry) => entry.startsWith(`dark:[--${name}:`))).toBe(true);
  });
});

describe('page structure', () => {
  it('does not jump heading levels in the footer', () => {
    expect(read('src/modules/core/components/layout/site-footer.tsx')).not.toMatch(/<h[3-6]/);
  });
});

describe('the picture each redesigned page opens with', () => {
  it.each([
    'src/modules/design/components/home/home-page.tsx',
    'src/modules/design/components/about/about-page.tsx',
    'src/modules/design/components/exam/exam-page.tsx',
  ])('is fetched first and not lazily: %s', (path) => {
    const hero = read(path)
      .split('\n')
      .find((line) => /<Image[^>]*(student-cutout|hero-student)/.test(line));

    expect(hero).toContain('fetchPriority="high"');
    expect(hero).toContain('loading="eager"');
  });
});
