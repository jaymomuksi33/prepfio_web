import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { MOCK_FAQS } from './mock-data';
import type { Faq } from '../types';

export async function fetchAllFaqs(): Promise<readonly Faq[]> {
  'use cache';
  cacheTag('faqs');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_FAQS;

  // const result = await executeGraphQLQuery(GET_ALL_FAQS_QUERY);
  // return mapFaqs(result);
  return MOCK_FAQS;
}
