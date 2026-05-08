/**
 * Single source of truth for whether content fetchers should hit Statamic
 * or return typed mock data. The flag is true when STATAMIC_API_TOKEN is
 * unset — making it trivially easy to bring up the app before the CMS
 * exists, and to flip to live data by setting one env var.
 *
 * Read at module load (server-side only); not reactive to runtime env
 * changes, which is fine for a Next.js app that re-evaluates per build
 * or per request.
 */
export const IS_CMS_MOCK = !process.env.STATAMIC_API_TOKEN;
