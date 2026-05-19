import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import {
  COURSE_OG_CONTENT_TYPE,
  COURSE_OG_SIZE,
  renderCourseOg,
} from '@/modules/courses/components/og/course-og';

export const runtime = 'nodejs';
export const alt = 'NurseAce — NP Board Prep';
export const size = COURSE_OG_SIZE;
export const contentType = COURSE_OG_CONTENT_TYPE;

export default async function Image() {
  const course = await fetchCourseBySlug('nurse-practitioner');
  if (!course) throw new Error('Course not found: nurse-practitioner');
  return renderCourseOg(course);
}
