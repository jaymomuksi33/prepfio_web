import { SITE } from '@/modules/seo/lib/site';

/**
 * IndexNow verification key. **Not a secret** — it is published verbatim at
 * {@link INDEXNOW_KEY_LOCATION} so search engines can confirm we own the host.
 * 8–128 hex chars. Single source for both the key-file route and the submission
 * payload, so they can never disagree (a mismatch is a 403 from IndexNow).
 */
export const INDEXNOW_KEY = '39a872de6a6edd8e87272826805f26a7';

/** Public URL of the key file (any same-host path; declared via `keyLocation`). */
export const INDEXNOW_KEY_LOCATION = `${SITE}/indexnow-key.txt`;

/** Shared endpoint — one submission fans out to Bing, Yandex, Seznam, Naver, … */
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';

/**
 * Notify IndexNow that URLs changed so participating engines re-crawl in minutes
 * instead of on their next scheduled pass. Resolves relative paths against
 * {@link SITE} and de-duplicates.
 *
 * **Fire-and-forget by contract:** a failed ping must never break revalidation,
 * so network/HTTP errors are logged and swallowed. No-op when there's nothing to
 * submit (e.g. tag-only invalidations).
 */
export async function pingIndexNow(paths: readonly string[]): Promise<void> {
  const urlList = Array.from(
    new Set(paths.map((path) => (path.startsWith('http') ? path : `${SITE}${path}`))),
  ).filter((url) => url.startsWith('http'));
  if (urlList.length === 0) return;

  try {
    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: new URL(SITE).host,
        key: INDEXNOW_KEY,
        keyLocation: INDEXNOW_KEY_LOCATION,
        urlList,
      }),
    });
    if (!response.ok) {
      console.warn(`[indexnow] submit returned ${response.status} for ${urlList.length} url(s)`);
    }
  } catch (error) {
    console.warn('[indexnow] submit failed:', error instanceof Error ? error.message : error);
  }
}
