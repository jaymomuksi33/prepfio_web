/**
 * Pagination URL helpers shared by the blog index and the category/author
 * archives. Pages live in the query string (`?page=N`); page 1 is the bare
 * path so the canonical address of a listing stays clean.
 */

/**
 * Coerce a `?page=N` search-param value to a positive integer, falling back to
 * `1` for missing or malformed input so the URL space stays predictable.
 *
 * @example parsePageParam('3') // 3
 * @example parsePageParam('0') // 1
 * @example parsePageParam(undefined) // 1
 */
export function parsePageParam(value: string | string[] | undefined): number {
  // Next resolves a repeated query key to `string[]` (`?page=1&page=2`).
  // Coercing the whole array would silently parse '1,2' as page 1.
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return 1;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed < 1) return 1;
  return parsed;
}

/**
 * Title suffix for a paginated listing — `" — Page 2"` for pages beyond the
 * first, empty for page 1. Keeps page-1 titles identical to the un-paginated
 * page and disambiguates deeper pages for search results.
 */
export function pageTitleSuffix(page: number): string {
  return page > 1 ? ` — Page ${page}` : '';
}

/**
 * Self-referential canonical path for a paginated listing. Page 1 canonicalises
 * to the bare path; deeper pages canonicalise to themselves (NOT to page 1) so
 * each page is independently indexable without duplicate-content penalties.
 */
export function pageCanonical(basePath: string, page: number): string {
  return page > 1 ? `${basePath}?page=${page}` : basePath;
}
