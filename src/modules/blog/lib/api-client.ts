import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { MOCK_BLOG_CARDS, MOCK_BLOG_POSTS } from './mock-data';
import { MOCK_CATEGORIES } from './mock-categories';
import { MOCK_AUTHORS } from './mock-authors';
import { MOCK_REVIEWERS } from './mock-reviewers';
import type { Author, BlogPost, BlogPostCard, Category, Reviewer } from '../types';

/**
 * Blog API client.
 *
 * Every fetcher follows the same shape:
 *   1. Declare `'use cache'` so Next.js memoises the result.
 *   2. Tag the cache so a Statamic webhook can selectively invalidate.
 *   3. Set `cacheLife({ revalidate: CACHE_DURATION_CONTENT })`.
 *   4. Branch on `IS_CMS_MOCK`. In mock mode return the in-repo data; in
 *      live mode fire the Statamic GraphQL query (currently stubbed).
 *
 * When Statamic is wired in, the only change is replacing the
 * `MOCK_*` returns with `executeGraphQLQuery(...)` calls plus the relevant
 * mapper from Bard / Statamic JSON to our typed shapes.
 */

// ─── POSTS ────────────────────────────────────────────────────────────────

/** All post cards, newest first. Used by `/blog` index and related-posts. */
export async function fetchAllPosts(): Promise<readonly BlogPostCard[]> {
  'use cache';
  cacheTag('posts', 'posts:directory');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return sortByPublishedDesc(MOCK_BLOG_CARDS);

  // const result = await executeGraphQLQuery(GET_ALL_POSTS_QUERY, { limit: 50, page: 1 });
  // return mapPostCards(result);
  return sortByPublishedDesc(MOCK_BLOG_CARDS);
}

/** Featured posts only — used by the index hero + secondary row. */
export async function fetchFeaturedPosts(): Promise<readonly BlogPostCard[]> {
  'use cache';
  cacheTag('posts', 'posts:featured');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const all = await fetchAllPosts();
  return all.filter((p) => p.featured === true);
}

/** Full post by slug, including the structured block body. */
export async function fetchPostBySlug(slug: string): Promise<BlogPost | null> {
  'use cache';
  cacheTag('posts', `posts:${slug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) {
    return MOCK_BLOG_POSTS.find((p) => p.slug === slug) ?? null;
  }

  // const result = await executeGraphQLQuery(GET_POST_BY_SLUG_QUERY, { slug });
  // return mapPost(result);
  return MOCK_BLOG_POSTS.find((p) => p.slug === slug) ?? null;
}

/** All post slugs — used by `generateStaticParams`. */
export async function fetchAllPostSlugs(): Promise<readonly string[]> {
  'use cache';
  cacheTag('posts');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_BLOG_POSTS.map((p) => p.slug);

  // const result = await executeGraphQLQuery(GET_ALL_POST_SLUGS_QUERY);
  // return result.entries?.data?.map((e) => e.slug).filter(Boolean) ?? [];
  return MOCK_BLOG_POSTS.map((p) => p.slug);
}

/**
 * Related posts — same category, excluding the current slug.
 * Falls back to the most-recent posts when fewer than `limit` matches exist.
 */
export async function fetchRelatedPosts(
  currentSlug: string,
  categorySlug: string,
  limit: number = 3,
): Promise<readonly BlogPostCard[]> {
  'use cache';
  cacheTag('posts', `posts:related:${currentSlug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const all = await fetchAllPosts();
  const sameCategory = all.filter(
    (p) => p.categorySlug === categorySlug && p.slug !== currentSlug,
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);

  const filler = all
    .filter((p) => p.slug !== currentSlug && !sameCategory.includes(p))
    .slice(0, limit - sameCategory.length);
  return [...sameCategory, ...filler];
}

// ─── CATEGORIES ───────────────────────────────────────────────────────────

/** All categories. Used by the index category strip and footer links. */
export async function fetchAllCategories(): Promise<readonly Category[]> {
  'use cache';
  cacheTag('categories', 'categories:directory');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_CATEGORIES;
  return MOCK_CATEGORIES;
}

/** A single category by slug. Returns `null` when missing. */
export async function fetchCategoryBySlug(slug: string): Promise<Category | null> {
  'use cache';
  cacheTag('categories', `category:${slug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_CATEGORIES.find((c) => c.slug === slug) ?? null;
  return MOCK_CATEGORIES.find((c) => c.slug === slug) ?? null;
}

/** All category slugs — used by `generateStaticParams` on category routes. */
export async function fetchAllCategorySlugs(): Promise<readonly string[]> {
  'use cache';
  cacheTag('categories');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_CATEGORIES.map((c) => c.slug);
  return MOCK_CATEGORIES.map((c) => c.slug);
}

/** Posts that live in a category, newest first. */
export async function fetchPostsByCategory(
  categorySlug: string,
): Promise<readonly BlogPostCard[]> {
  'use cache';
  cacheTag('posts', `category:${categorySlug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const all = await fetchAllPosts();
  return all.filter((p) => p.categorySlug === categorySlug);
}

// ─── AUTHORS ──────────────────────────────────────────────────────────────

/** All authors. */
export async function fetchAllAuthors(): Promise<readonly Author[]> {
  'use cache';
  cacheTag('authors', 'authors:directory');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_AUTHORS;
  return MOCK_AUTHORS;
}

/** A single author by slug. */
export async function fetchAuthorBySlug(slug: string): Promise<Author | null> {
  'use cache';
  cacheTag('authors', `author:${slug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_AUTHORS.find((a) => a.slug === slug) ?? null;
  return MOCK_AUTHORS.find((a) => a.slug === slug) ?? null;
}

/** All author slugs — used by `generateStaticParams` on author routes. */
export async function fetchAllAuthorSlugs(): Promise<readonly string[]> {
  'use cache';
  cacheTag('authors');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_AUTHORS.map((a) => a.slug);
  return MOCK_AUTHORS.map((a) => a.slug);
}

/** Posts written by an author, newest first. */
export async function fetchPostsByAuthor(
  authorSlug: string,
): Promise<readonly BlogPostCard[]> {
  'use cache';
  cacheTag('posts', `author:${authorSlug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const all = await fetchAllPosts();
  return all.filter((p) => p.authorSlug === authorSlug);
}

// ─── REVIEWERS ────────────────────────────────────────────────────────────

/** All reviewers. */
export async function fetchAllReviewers(): Promise<readonly Reviewer[]> {
  'use cache';
  cacheTag('reviewers', 'reviewers:directory');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_REVIEWERS;
  return MOCK_REVIEWERS;
}

/** Single reviewer by slug. */
export async function fetchReviewerBySlug(slug: string): Promise<Reviewer | null> {
  'use cache';
  cacheTag('reviewers', `reviewer:${slug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_REVIEWERS.find((r) => r.slug === slug) ?? null;
  return MOCK_REVIEWERS.find((r) => r.slug === slug) ?? null;
}

// ─── HELPERS ──────────────────────────────────────────────────────────────

function sortByPublishedDesc<T extends { readonly publishedAt: string }>(
  posts: readonly T[],
): readonly T[] {
  return [...posts].sort((a, b) =>
    a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0,
  );
}
