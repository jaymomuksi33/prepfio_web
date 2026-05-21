import type { Block } from '../types';
import { slugify } from './slugify';

/** A single entry in a post's table of contents. */
export interface TocEntry {
  readonly id: string;
  readonly text: string;
  readonly level: 2 | 3;
}

/**
 * Extract a flat table of contents from a `Block[]` body.
 *
 * Walks the block array, emits one entry per heading block (h2/h3), with
 * the same slug `BlockRenderer` will mint when it renders the heading.
 * Deterministic — same blocks always produce the same TOC.
 *
 * Duplicate headings get a numeric suffix (`overview`, `overview-2`) so
 * anchor IDs stay unique even when authors reuse heading text within a
 * single post.
 *
 * @example
 *   const toc = buildToc(post.blocks);
 *   // → [{ id: 'what-the-engine-is-measuring', text: '...', level: 2 }, ...]
 */
export function buildToc(blocks: readonly Block[]): readonly TocEntry[] {
  const out: TocEntry[] = [];
  const seen = new Map<string, number>();

  for (const block of blocks) {
    if (block.kind !== 'heading') continue;
    const base = slugify(block.text);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    const id = n === 0 ? base : `${base}-${n + 1}`;
    out.push({ id, text: block.text, level: block.level });
  }

  return out;
}
