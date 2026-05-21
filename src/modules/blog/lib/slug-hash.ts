/**
 * FNV-1a 32-bit hash — fast, dependency-free, deterministic.
 *
 * Used to pick a stable palette/glyph for a slug so the same post always
 * renders the same generated cover art across requests (no flicker on
 * navigation, no SSR/CSR drift).
 */
export function hashSlug(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}
