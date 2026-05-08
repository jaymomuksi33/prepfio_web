import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { MOCK_COURSES } from './mock-data';
import type { Course, CourseSlug } from '../types';

/**
 * Fetch every course offering. Returns mock data while in mock mode; switch
 * to the live Statamic GraphQL block once `STATAMIC_API_TOKEN` is set.
 */
export async function fetchAllCourses(): Promise<readonly Course[]> {
  'use cache';
  cacheTag('courses');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_COURSES;

  // const result = await executeGraphQLQuery(GET_ALL_COURSES_QUERY);
  // return (result.entries?.data ?? []) as readonly Course[];
  return MOCK_COURSES;
}

/**
 * Fetch a single course by slug. Tagged so the on-demand revalidation
 * webhook can purge a single course page without busting the whole index.
 */
export async function fetchCourseBySlug(
  slug: CourseSlug,
): Promise<Course | null> {
  'use cache';
  cacheTag('courses');
  cacheTag(`course:${slug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) {
    return MOCK_COURSES.find((course) => course.slug === slug) ?? null;
  }

  // const result = await executeGraphQLQuery(GET_COURSE_BY_SLUG_QUERY, { slug });
  // return (result.entry ?? null) as Course | null;
  return MOCK_COURSES.find((course) => course.slug === slug) ?? null;
}

/**
 * Fetch the children of a parent course (Pre-Nursing → TEAS-7 + HESI-A2;
 * Nurse Practitioner → FNP + AGNP + PMHNP). Used by hub pages to render
 * sub-product cards and specialty tabs.
 */
export async function fetchCourseChildren(
  parentSlug: CourseSlug,
): Promise<readonly Course[]> {
  'use cache';
  cacheTag('courses');
  cacheTag(`course:${parentSlug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) {
    return MOCK_COURSES.filter((course) => course.parentSlug === parentSlug);
  }

  return MOCK_COURSES.filter((course) => course.parentSlug === parentSlug);
}
