/**
 * Deterministic slug from arbitrary text — used to mint anchor IDs for
 * h2/h3 elements in the post body. Stable so the TOC link and the
 * heading\'s `id` always match.
 *
 *   slugify('Why passive review fails (and what replaces it)')
 *     → 'why-passive-review-fails-and-what-replaces-it'
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/gu, '')
    .replace(/[^a-z0-9]+/gu, '-')
    .replace(/(^-|-$)/gu, '')
    .slice(0, 80);
}
