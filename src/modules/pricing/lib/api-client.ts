import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { MOCK_PRICING_PLANS } from './mock-data';
import type { PricingPlan } from '../types';

export async function fetchAllPricingPlans(): Promise<readonly PricingPlan[]> {
  'use cache';
  cacheTag('pricing');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_PRICING_PLANS;

  // const result = await executeGraphQLQuery(GET_ALL_PRICING_PLANS_QUERY);
  // return mapPricingPlans(result);
  return MOCK_PRICING_PLANS;
}
