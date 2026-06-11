/**
 * Frontend fallback for the CMS year-token convention.
 *
 * The Statamic backend's `ReplaceCurrentYear` middleware already substitutes
 * `[year]` / `{year}` / `[current_year]` / `{current_year}` in the GraphQL JSON
 * response, so in normal operation these tokens never reach the frontend. This
 * mirror exists as a safety net (belt-and-suspenders, matching the Twigera
 * frontend): if that middleware is ever disabled or a payload bypasses it,
 * SERP-facing metadata still resolves the year instead of leaking a raw token.
 *
 * The year is captured once at module evaluation (build time). Next.js Cache
 * Components disallow non-deterministic values (`new Date()`) inside render
 * paths, so we resolve it at module load and reuse the same string for every
 * call. A yearly redeploy (or any cache invalidation) refreshes it.
 */
const CURRENT_YEAR: string = new Date().getFullYear().toString();

/** Matches `[year]`, `{year}`, `[current_year]`, and `{current_year}` (any case). */
const YEAR_TOKEN = /\[(?:current_)?year\]|\{(?:current_)?year\}/gi;

/**
 * Replace year tokens in a string with the current four-digit year. Mirrors the
 * CMS-side `YearReplacer::PATTERNS` so editors use one convention everywhere.
 *
 * @example
 * replaceCurrentYear('TEAS Test Cost [year]'); // 'TEAS Test Cost 2026'
 */
export function replaceCurrentYear(value: string): string {
  return value.replace(YEAR_TOKEN, CURRENT_YEAR);
}
