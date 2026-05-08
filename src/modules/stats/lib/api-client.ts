import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { MOCK_STATS } from './mock-data';
import type { Stat } from '../types';

export async function fetchAllStats(): Promise<readonly Stat[]> {
  'use cache';
  cacheTag('stats');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_STATS;

  // const result = await executeGraphQLQuery(GET_ALL_STATS_QUERY);
  // return mapStats(result);
  return MOCK_STATS;
}
