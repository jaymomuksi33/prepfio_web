import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { MOCK_FEATURES } from './mock-data';
import type { Feature } from '../types';

export async function fetchAllFeatures(): Promise<readonly Feature[]> {
  'use cache';
  cacheTag('features');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_FEATURES;

  // const result = await executeGraphQLQuery(GET_ALL_FEATURES_QUERY);
  // return mapFeatures(result);
  return MOCK_FEATURES;
}
