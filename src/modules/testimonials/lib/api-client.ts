import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import { type EntriesResult, rows } from '@/modules/cms/lib/map';
import { GET_ALL_TESTIMONIALS_QUERY } from './queries/testimonials';
import { MOCK_TESTIMONIALS } from './mock-data';
import type { Testimonial } from '../types';

interface TestimonialResponse {
  readonly slug: string;
  readonly name: string;
  readonly role: string | null;
  readonly exam: string;
  readonly quote: string;
  readonly score: string;
  readonly initial: string;
  readonly photo: string | null;
}

function mapTestimonial(t: TestimonialResponse): Testimonial {
  return {
    id: t.slug,
    name: t.name,
    role: t.role ?? undefined,
    exam: t.exam,
    quote: t.quote,
    score: t.score,
    initial: t.initial,
    photo: t.photo ?? null,
  };
}

export async function fetchAllTestimonials(): Promise<readonly Testimonial[]> {
  'use cache';
  cacheTag('testimonials');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_TESTIMONIALS;

  const result = await executeGraphQLQuery<EntriesResult<TestimonialResponse>>(GET_ALL_TESTIMONIALS_QUERY);
  return rows(result).map(mapTestimonial);
}
