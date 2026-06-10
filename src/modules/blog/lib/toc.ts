import type { Block } from '../types';
import { extractHeadings } from './bard-html';

/** A single entry in a post's table of contents. */
export interface TocEntry {
  readonly id: string;
  readonly text: string;
  readonly level: 2 | 3;
}

/**
 * Extract a flat table of contents from a `Block[]` body.
 *
 * Walks the `html` prose blocks and pulls out their h2/h3 headings (in
 * document order), minting the same slug `transformBardHtml` injects as the
 * heading `id` — so every TOC link resolves to a real anchor. Deterministic:
 * same blocks always produce the same TOC.
 *
 * @example
 *   const toc = buildToc(post.blocks);
 *   // → [{ id: 'what-the-engine-is-measuring', text: '...', level: 2 }, ...]
 */
export function buildToc(blocks: readonly Block[]): readonly TocEntry[] {
  const out: TocEntry[] = [];

  for (const block of blocks) {
    if (block.kind !== 'html') continue;
    for (const h of extractHeadings(block.html)) {
      out.push({ id: h.id, text: h.text, level: h.level });
    }
  }

  return out;
}
