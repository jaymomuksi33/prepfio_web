import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import {
  COURSE_OG_CONTENT_TYPE,
  COURSE_OG_SIZE,
  renderCourseOg,
} from '@/modules/courses/components/og/course-og';

export const runtime = 'nodejs';
export const alt = 'Testavia — NCLEX-RN & NCLEX-PN Prep';
export const size = COURSE_OG_SIZE;
export const contentType = COURSE_OG_CONTENT_TYPE;

/**
 * The /nclex hub OG reuses the NCLEX-RN course visuals — RN is the flagship
 * and the most common landing target from the hub. Cheaper than maintaining a
 * second OG variant for marginal share-link diversity.
 */
export default async function Image() {
  const course = await fetchCourseBySlug('nclex-rn');
  if (!course) throw new Error('Course not found: nclex-rn');
  return renderCourseOg(course);
}
