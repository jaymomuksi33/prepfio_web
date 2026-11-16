import { cacheLife, cacheTag } from 'next/cache';
import { ENV } from '@/modules/core/lib/env';
import { CatalogResponseSchema, type LiveCatalog } from '../types';

/** How long the app answers are reused: a change in the app shows on the site within five minutes. */
const CATALOG_CACHE = { stale: 60, revalidate: 300, expire: 3_600 } as const;
const REQUEST_TIMEOUT_MS = 5_000;

/**
 * Ask the PrepFio app what it runs today. Throws when it cannot be reached or answers with something unexpected, so
 * a failure is never cached: the next request tries again.
 */
async function requestCatalog(): Promise<LiveCatalog> {
  'use cache';
  cacheTag('catalog');
  cacheLife(CATALOG_CACHE);

  const response = await fetch(`${ENV.PREPFIO_API_URL.replace(/\/$/, '')}/api/v1/catalog`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`PrepFio app answered ${response.status}`);
  }

  return CatalogResponseSchema.parse(await response.json()).data;
}

/** The last answer this process received, kept so a short outage of the app does not change what the site says. */
let lastKnown: LiveCatalog | null = null;

/**
 * What the app runs today, or the last thing it said, or null when it has never been reachable from this process.
 * Callers must treat null as "unknown" and fall back to the safe default (see service-availability).
 */
export async function fetchLiveCatalog(): Promise<LiveCatalog | null> {
  try {
    lastKnown = await requestCatalog();
  } catch (error) {
    console.warn('[catalog] PrepFio app unavailable, using', lastKnown ? 'its last answer' : 'the safe default', error);
  }

  return lastKnown;
}
