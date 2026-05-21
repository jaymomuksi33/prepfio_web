import type { Block } from '../types';

const WORDS_PER_MINUTE = 230;

function countWords(text: string): number {
  const trimmed = text.trim();
  if (trimmed.length === 0) return 0;
  return trimmed.split(/\s+/u).length;
}

/**
 * Estimate reading time in whole minutes from a structured block array.
 *
 * Pure function — same input always returns the same output, no IO, no
 * dependency on rendering. Banners count as a flat 12 words (rough proxy
 * for "the eye lingers on a banner about that long"); images and dividers
 * contribute nothing.
 *
 * @example
 *   computeReadingMinutes(post.blocks); // → 6
 */
export function computeReadingMinutes(blocks: readonly Block[]): number {
  let words = 0;
  for (const block of blocks) {
    switch (block.kind) {
      case 'heading':
      case 'paragraph':
      case 'pullquote':
        words += countWords(block.text);
        break;
      case 'list':
        for (const item of block.items) words += countWords(item);
        break;
      case 'image':
        if (block.caption) words += countWords(block.caption);
        break;
      case 'divider':
        break;
      case 'banner':
        words += 12;
        break;
    }
  }
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
