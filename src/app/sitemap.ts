import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/modules/core/lib/env';
import { isHiddenPage } from '@/modules/core/lib/hidden-pages';
import {
  fetchAllPosts,
  fetchAllCategorySlugs,
  fetchAllAuthorSlugs,
} from '@/modules/blog/lib/api-client';
import { fetchLiveCatalog } from '@/modules/catalog/lib/api-client';
import { getServiceAvailability } from '@/modules/catalog/lib/service-availability';
import { subjectPagePaths } from '@/modules/design/lib/exams';
import { practicePagePaths } from '@/modules/design/lib/practice-pages';
import { fetchPracticeList } from '@/modules/practice/lib/api-client';

const STATIC_PATHS = [
  '/',
  '/about',
  '/fio-method',
  '/pricing',
  '/questions',
  '/free-diagnostic',
  '/refund',
  '/affiliates',
  '/for-schools',
  '/blog',
  '/privacy',
  '/terms',
  '/cookie-policy',
  '/accessibility',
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
  const [posts, categorySlugs, authorSlugs, availability, catalog, offers] = await Promise.all([
    fetchAllPosts(),
    fetchAllCategorySlugs(),
    fetchAllAuthorSlugs(),
    getServiceAvailability(),
    fetchLiveCatalog(),
    fetchPracticeList(),
  ]);
  const now = new Date();

  return [
    ...STATIC_PATHS.filter((path) => !isHiddenPage(path)).map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: path === '/' ? 1 : 0.7,
    })),
    // Services the app does not run are excluded so we don't advertise
    // unbuyable routes to crawlers — see service-availability.ts.
    ...COURSE_PATHS.filter((path) => !isHiddenPage(path) && !availability.isHiddenServicePath(path)).map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    ...[...subjectPagePaths(catalog), ...practicePagePaths(offers)].map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    // Real per-post dates instead of build time — an honest freshness signal.
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.publishedAt ? new Date(post.publishedAt) : now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    // Archive pages — indexable, so they belong in the sitemap. No reliable
    // per-archive date, so lastModified is omitted rather than faked.
    ...categorySlugs.map((slug) => ({
      url: `${SITE_URL}/blog/category/${slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    })),
    ...authorSlugs.map((slug) => ({
      url: `${SITE_URL}/blog/author/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.4,
    })),
  ];
}
