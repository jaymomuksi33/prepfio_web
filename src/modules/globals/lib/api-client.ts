import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { MOCK_GLOBALS } from './mock-data';
import type { SiteGlobals } from '../types';

export async function fetchSiteGlobals(): Promise<SiteGlobals> {
  'use cache';
  cacheTag('globals');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_GLOBALS;

  // const result = await executeGraphQLQuery(GET_SITE_GLOBALS_QUERY);
  // return mapGlobals(result);
  return MOCK_GLOBALS;
}
