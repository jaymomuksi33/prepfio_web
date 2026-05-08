import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { MOCK_EXAMS } from './mock-data';
import type { Exam } from '../types';

/**
 * Fetch every exam offering. Currently returns mock data; flip
 * IS_CMS_MOCK to false (by setting STATAMIC_API_TOKEN) and uncomment
 * the executeGraphQLQuery block to switch to Statamic.
 */
export async function fetchAllExams(): Promise<readonly Exam[]> {
  'use cache';
  cacheTag('exams');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_EXAMS;

  // const result = await executeGraphQLQuery(GET_ALL_EXAMS_QUERY);
  // return (result.entries?.data ?? []) as readonly Exam[];
  return MOCK_EXAMS;
}
