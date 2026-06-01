import type { Block } from '../types';

/**
 * Editorial discipline checks for a post's body. Call from the
 * `bardToBlocks` adapter (or a test) so editor mistakes surface loudly at
 * fetch time, before any page renders.
 *
 * Current rules:
 *
 *   1. **No stacked banners.** Every `banner` block must be followed
 *      by a non-banner block (paragraph, heading, list, image, divider,
 *      or pullquote). Two banners back-to-back read as advertising
 *      stacks; body text between them gives the reader a beat.
 *
 * @throws Error with the post slug and offending index when a rule
 *   fails — designed to be loud, not lenient.
 */
export function validatePostBlocks(
  blocks: readonly Block[],
  slug: string,
): void {
  for (let i = 0; i < blocks.length - 1; i += 1) {
    const current = blocks[i];
    const next = blocks[i + 1];
    if (current?.kind === 'banner' && next?.kind === 'banner') {
      throw new Error(
        `[blog] Stacked banners in post "${slug}" at block index ${i}. ` +
          `Every banner must be followed by a non-banner block — insert a paragraph, heading, or list between them.`,
      );
    }
  }
}
