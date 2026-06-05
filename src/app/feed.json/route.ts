/**
 * JSON Feed (jsonfeed.org v1.1) of blog posts.
 * ---------------------------------------------
 * Easier for AI agents and modern feed readers to parse than RSS/Atom, and a
 * companion to sitemap.xml: search crawlers use the sitemap, AI agents and
 * readers prefer the feed. Both pull from the same `posts` cache tag, so a CMS
 * save flushes them together.
 */

import { cacheLife, cacheTag } from 'next/cache';
import { fetchAllPosts, fetchAllAuthors } from '@/modules/blog/lib/api-client';
import { SITE, SITE_NAME, absoluteUrl } from '@/modules/seo/lib/site';

const MAX_ITEMS = 30;

async function buildFeed(): Promise<string> {
  'use cache';
  cacheTag('posts');
  cacheLife({ revalidate: 3600 });

  // A CMS hiccup must not break the feed entirely — an empty list still
  // produces a valid JSON Feed document.
  const [posts, authors] = await Promise.all([
    fetchAllPosts().catch(() => [] as const),
    fetchAllAuthors().catch(() => [] as const),
  ]);
  const authorNameBySlug = new Map(authors.map((a) => [a.slug, a.name]));

  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: `${SITE_NAME} — Blog`,
    description:
      'NCLEX, TEAS 7, HESI A2, and FNP boards prep, written by practicing US nurses — study plans, score guides, and exam strategy.',
    home_page_url: `${SITE}/blog`,
    feed_url: `${SITE}/feed.json`,
    language: 'en-US',
    icon: `${SITE}/icon-512.png`,
    favicon: `${SITE}/icon-192.png`,
    authors: [{ name: SITE_NAME, url: SITE }],
    items: posts.slice(0, MAX_ITEMS).map((post) => {
      const authorName = authorNameBySlug.get(post.authorSlug);
      return {
        id: `${SITE}/blog/${post.slug}`,
        url: `${SITE}/blog/${post.slug}`,
        title: post.title,
        summary: post.excerpt || undefined,
        image: absoluteUrl(post.coverImage),
        banner_image: absoluteUrl(post.coverImage),
        date_published: post.publishedAt,
        authors: authorName
          ? [{ name: authorName, url: `${SITE}/blog/author/${post.authorSlug}` }]
          : undefined,
        tags: post.categorySlug ? [post.categorySlug] : undefined,
        language: 'en-US',
      };
    }),
  };

  return JSON.stringify(feed, null, 2);
}

export async function GET(): Promise<Response> {
  const body = await buildFeed();
  return new Response(body, {
    headers: {
      'Content-Type': 'application/feed+json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
