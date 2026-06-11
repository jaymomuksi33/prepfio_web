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
export function parsePageParam(value: string | undefined): number {
  if (!value) return 1;
  const parsed = Number.parseInt(value, 10);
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
