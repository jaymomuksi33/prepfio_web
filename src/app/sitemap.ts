import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/modules/core/lib/env';
import { fetchAllPostSlugs } from '@/modules/blog/lib/api-client';

const STATIC_PATHS = [
  '/',
  '/about',
  '/pricing',
  '/refund',
  '/affiliates',
  '/for-schools',
  '/blog',
  '/privacy',
  '/terms',
] as const;

const COURSE_PATHS = [
  '/courses',
  '/pre-nursing',
  '/pre-nursing/teas-7',
  '/pre-nursing/hesi-a2',
  '/nursing-school',
  '/nclex',
  '/nclex-rn',
  '/nclex-pn',
  '/nurse-practitioner',
  '/nurse-practitioner/fnp',
  '/nurse-practitioner/agnp',
  '/nurse-practitioner/pmhnp',
  '/ccrn',
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await fetchAllPostSlugs();
  const now = new Date();

  return [
    ...STATIC_PATHS.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: path === '/' ? 1 : 0.7,
    })),
    ...COURSE_PATHS.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    ...slugs.map((slug) => ({
      url: `${SITE_URL}/blog/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
