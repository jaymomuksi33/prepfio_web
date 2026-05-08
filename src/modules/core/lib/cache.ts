/**
 * Cache duration constants — pure literal numbers with no other imports.
 * Next.js requires `export const revalidate` to be statically analyzable
 * at build time, so this module must stay free of side effects (no env
 * reads, no schema parsing, no logic).
 */
export const CACHE_DURATION_PAGE = 604_800; // 7 days — page-level ISR
export const CACHE_DURATION_CONTENT = 604_800; // 7 days — fetched CMS content
export const CACHE_DURATION_LISTINGS = 3_600; // 1 hour — listings that should reflect new entries faster
