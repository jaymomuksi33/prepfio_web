import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import { type EntriesResult, rows } from '@/modules/cms/lib/map';
import { GET_ALL_FAQS_QUERY } from './queries/faqs';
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

  const result = await executeGraphQLQuery<EntriesResult<FaqResponse>>(GET_ALL_FAQS_QUERY);
  return rows(result).map(mapFaq);
}
