import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import type { Course } from '../types';

/**
 * Build a course route's metadata from its CMS SEO overrides. Site-wide values
 * (Twitter handles, locale, keywords) are resolved inside `buildMetadata` from
 * the `seo` global, so they don't need threading here.
 *
 * No `og_image` is passed, so each course gets a generated per-title OG card
 * (`/api/og`) keyed by its title + hero eyebrow — see the image chain in
 * `buildMetadata`. This supersedes the old per-segment `opengraph-image.tsx`
 * cards, which were structurally suppressed and have been removed.
 */
export async function buildCourseMetadata(course: Course, path: string): Promise<Metadata> {
  const seo = course.seo;
  return buildMetadata({
    title: seo?.title ?? course.title,
    description: course.metaDescription,
    path,
    ogImageEyebrow: course.hero.eyebrow,
    ogTitle: seo?.ogTitle,
    ogDescription: seo?.ogDescription,
    type: seo?.ogType ?? 'website',
    noIndex: seo?.noIndex,
    noFollow: seo?.noFollow,
  });
}
