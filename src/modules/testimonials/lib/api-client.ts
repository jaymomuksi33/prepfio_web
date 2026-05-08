import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { MOCK_TESTIMONIALS } from './mock-data';
import type { Testimonial } from '../types';

export async function fetchAllTestimonials(): Promise<readonly Testimonial[]> {
  'use cache';
  cacheTag('testimonials');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_TESTIMONIALS;

  // const result = await executeGraphQLQuery(GET_ALL_TESTIMONIALS_QUERY);
  // return mapTestimonials(result);
  return MOCK_TESTIMONIALS;
}
