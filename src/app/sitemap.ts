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
  '/nursing-school',
] as const;

const EXAM_PATHS = [
  '/exams',
  '/exams/nclex',
  '/exams/nclex/rn',
  '/exams/nclex/pn',
  '/exams/teas',
  '/exams/hesi',
  '/exams/hesi/a2',
  '/exams/hesi/exit',
  '/exams/fnp',
  '/exams/fnp/aanp',
  '/exams/fnp/ancc',
  '/exams/agnp',
  '/exams/pmhnp',
  '/exams/ccrn',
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
    ...EXAM_PATHS.map((path) => ({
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
