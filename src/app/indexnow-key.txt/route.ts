import { INDEXNOW_KEY } from '@/modules/revalidation/lib/indexnow';

/**
 * Serves the IndexNow key file at `/indexnow-key.txt`. Engines fetch this to
 * verify we own the host before accepting URL submissions; its body must equal
 * the `key` we send (both come from {@link INDEXNOW_KEY}, so they always match).
 */
export function GET(): Response {
  return new Response(INDEXNOW_KEY, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
