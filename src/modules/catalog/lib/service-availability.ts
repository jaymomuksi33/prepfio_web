import { buildServiceAvailability, type ServiceAvailability } from '@/modules/courses/lib/service-availability';
import { fetchLiveCatalog } from './api-client';

/**
 * Which services may be advertised right now, from what the PrepFio app says it runs. Call it where the data is
 * used, never inside a long-lived cached fetcher: a cache entry that kept the answer would keep advertising an exam
 * for as long as it lives (the CMS fetchers cache for a week), long after the app stopped running it.
 */
export async function getServiceAvailability(): Promise<ServiceAvailability> {
  return buildServiceAvailability(await fetchLiveCatalog());
}
