import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import {
  COURSE_OG_CONTENT_TYPE,
  COURSE_OG_SIZE,
  renderCourseOg,
} from '@/modules/courses/components/og/course-og';

export const runtime = 'nodejs';
export const alt = 'NurseAce — HESI A2 Prep';
export const size = COURSE_OG_SIZE;
export const contentType = COURSE_OG_CONTENT_TYPE;

export default async function Image() {
  const course = await fetchCourseBySlug('hesi-a2');
  if (!course) throw new Error('Course not found: hesi-a2');
  return renderCourseOg(course);
}
