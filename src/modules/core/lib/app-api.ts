import { ENV } from './env';

const REQUEST_TIMEOUT_MS = 5_000;

/** The app's answers are reused this long, so a change there shows on the site within five minutes. */
export const APP_CACHE = { stale: 60, revalidate: 300, expire: 3_600 } as const;
/** A failure is reused only briefly, so the site heals within about a minute. */
export const APP_FAILURE_CACHE = { stale: 30, revalidate: 60, expire: 300 } as const;

/**
 * Read a public endpoint of the PrepFio app. Null means there is nothing there to show: the app answered 404, could
 * not be reached, or answered with something unexpected. It never throws, because Next records an error raised inside
 * a `use cache` function as a failed prerender even when the caller catches it.
 */
export async function readApp<T>(path: string, parse: (body: unknown) => T): Promise<{ ok: true; data: T } | { ok: false; missing: boolean }> {
  try {
    const response = await fetch(`${ENV.PREPFIO_API_URL.replace(/\/$/, '')}/api/v1/${path}`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (response.status === 404) {
      return { ok: false, missing: true };
    }
    if (!response.ok) {
      throw new Error(`PrepFio app answered ${response.status}`);
    }

    return { ok: true, data: parse(await response.json()) };
  } catch (error) {
    console.warn(`[app] ${path} unavailable: ${error instanceof Error ? error.message : String(error)}`);

    return { ok: false, missing: false };
  }
}
