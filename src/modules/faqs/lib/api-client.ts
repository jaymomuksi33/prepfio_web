import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import { type EntriesResult, rows } from '@/modules/cms/lib/map';
import { GET_ALL_FAQS_QUERY } from './queries/faqs';
import { MOCK_FAQS } from './mock-data';
import type { Faq } from '../types';

interface FaqResponse {
  readonly slug: string;
  readonly question: string;
  readonly answer: string;
}

function mapFaq(f: FaqResponse): Faq {
  return { id: f.slug, question: f.question, answer: f.answer };
}

export async function fetchAllFaqs(): Promise<readonly Faq[]> {
  'use cache';
  cacheTag('faqs');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_FAQS;

  const result = await executeGraphQLQuery<EntriesResult<FaqResponse>>(GET_ALL_FAQS_QUERY);
  return rows(result).map(mapFaq);
}
