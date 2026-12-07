import { cacheLife, cacheTag } from 'next/cache';
import { ENV } from '@/modules/core/lib/env';
import { CatalogResponseSchema, type LiveCatalog } from '../types';

/** How long the app answers are reused: a change in the app shows on the site within five minutes. */
const CATALOG_CACHE = { stale: 60, revalidate: 300, expire: 3_600 } as const;
/**
 * How long "the app did not answer" is reused: long enough not to hammer a struggling app, short enough that the
 * site heals within about a minute. `expire` stays at five minutes because a cache that expires sooner is left out
 * of the prerender and becomes a dynamic hole, which the layout cannot have.
 */
const FAILURE_CACHE = { stale: 30, revalidate: 60, expire: 300 } as const;
const REQUEST_TIMEOUT_MS = 5_000;

/**
 * Ask the PrepFio app what it runs today. Never throws: null means it could not be reached or answered with something
 * unexpected. A thrown error cannot be used here, because Next records an error raised inside a `use cache` function
 * as a failed prerender even when the caller catches it, which would break every build made while the app is down.
 */
export async function loadCatalog(): Promise<LiveCatalog | null> {
  try {
    const response = await fetch(`${ENV.PREPFIO_API_URL.replace(/\/$/, '')}/api/v1/catalog`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!response.ok) {
      throw new Error(`PrepFio app answered ${response.status}`);
    }

    return CatalogResponseSchema.parse(await response.json()).data;
  } catch (error) {
    console.warn(`[catalog] PrepFio app unavailable: ${error instanceof Error ? error.message : String(error)}`);

    return null;
  }
}

/** One answer, cached; the lifetime depends on whether the app answered (only one `cacheLife` call runs). */
async function requestCatalog(): Promise<LiveCatalog | null> {
  'use cache';
  cacheTag('catalog');

  const catalog = await loadCatalog();
  cacheLife(catalog ? CATALOG_CACHE : FAILURE_CACHE);

  return catalog;
}

/** The last answer this process received, kept so a short outage of the app does not change what the site says. */
let lastKnown: LiveCatalog | null = null;

/**
 * What the app runs today, or the last thing it said, or null when it has never been reachable from this process.
 * Callers must treat null as "unknown" and fall back to the safe default (see service-availability).
 */
export async function fetchLiveCatalog(): Promise<LiveCatalog | null> {
  const fresh = await requestCatalog();
  if (fresh) {
    lastKnown = fresh;
  }

  return lastKnown;
}
