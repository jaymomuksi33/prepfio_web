import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT, CACHE_DURATION_LISTINGS } from '@/modules/core/lib/cache';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import {
  type EntriesResult,
  type EntryResult,
  type PaginatedEntriesResult,
  paginatedRows,
  rows,
} from '@/modules/cms/lib/map';
import { bardToBlocks, type PostBodyNode } from './bard-to-blocks';
import {
  GET_ALL_POSTS_QUERY, GET_POST_BY_SLUG_QUERY, GET_ALL_POST_SLUGS_QUERY,
  GET_ALL_CATEGORIES_QUERY, GET_ALL_AUTHORS_QUERY, GET_ALL_REVIEWERS_QUERY,
  GET_PAGINATED_POSTS_QUERY, GET_PAGINATED_POSTS_BY_CATEGORY_QUERY,
  GET_PAGINATED_POSTS_BY_AUTHOR_QUERY,
} from './queries/posts';
import { toOgType, toArticleSchemaType, robotsFlags } from '@/modules/seo/lib/cms-seo';
import { replaceCurrentYear } from '@/modules/core/lib/year';
import type { Author, BlogPost, BlogPostCard, Category, Paginated, Reviewer } from '../types';

/** Posts shown per page across the blog index and the category/author archives. */
export const POSTS_PER_PAGE = 12;

interface CardResponse {
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly date: string | null;
  readonly reading_minutes: number;
  readonly featured: boolean | null;
  readonly cover_image: string | null;
  readonly category: { readonly slug: string } | null;
  readonly author: { readonly slug: string } | null;
}
interface PostResponse extends CardResponse {
  readonly seo_title: string | null;
  readonly meta_description: string | null;
  readonly og_title: string | null;
  readonly og_description: string | null;
  readonly og_image: { readonly url: string | null; readonly width: number | null; readonly height: number | null } | null;
  readonly og_image_alt: string | null;
  readonly og_type: { readonly value: string } | null;
  readonly last_modified: string | null;
  readonly robots_indexing: { readonly value: string } | null;
  readonly robots_follow_links: { readonly value: string } | null;
  readonly enable_structured_data: boolean | null;
  readonly schema_type: { readonly value: string } | null;
  readonly reviewers: ReadonlyArray<{ readonly reviewed_at: string; readonly reviewer: { readonly slug: string } | null } | null> | null;
  readonly body: ReadonlyArray<PostBodyNode | null> | null;
}
interface CategoryResponse {
  readonly slug: string;
  readonly title: string;
  readonly tagline: string;
  readonly description: string;
  readonly seo_title: string | null;
  readonly meta_description: string | null;
  readonly og_title: string | null;
  readonly og_description: string | null;
  readonly og_image: { readonly url: string | null; readonly width: number | null; readonly height: number | null } | null;
  readonly og_image_alt: string | null;
  readonly og_type: { readonly value: string } | null;
  readonly robots_indexing: { readonly value: string } | null;
  readonly robots_follow_links: { readonly value: string } | null;
}
interface AuthorResponse {
  readonly id: string;
  readonly slug: string; readonly name: string; readonly credentials: string | null; readonly role: string | null;
  readonly bio: string | null; readonly avatar_src: string | null; readonly linkedin_url: string | null;
  readonly stats: ReadonlyArray<{ readonly label: string; readonly value: string } | null> | null;
}
interface ReviewerResponse { readonly slug: string; readonly name: string; readonly credentials: string; readonly specialty: string | null; readonly role: string | null; readonly bio: string | null }

const isoDate = (d: string | null): string => (d ?? '').slice(0, 10);

function mapCard(c: CardResponse): BlogPostCard {
  return {
    id: c.slug,
    slug: c.slug,
    title: replaceCurrentYear(c.title),
    excerpt: replaceCurrentYear(c.excerpt),
    publishedAt: isoDate(c.date),
    readingMinutes: c.reading_minutes,
    categorySlug: c.category?.slug ?? '',
    authorSlug: c.author?.slug ?? '',
    ...(c.cover_image ? { coverImage: c.cover_image } : {}),
    ...(c.featured ? { featured: true } : {}),
  };
}

function mapPostSeo(p: PostResponse): BlogPost['seo'] {
  const ogType = toOgType(p.og_type?.value);
  const schemaType = toArticleSchemaType(p.schema_type?.value);
  const seo = {
    ...(p.seo_title ? { title: replaceCurrentYear(p.seo_title) } : {}),
    ...(p.meta_description ? { description: replaceCurrentYear(p.meta_description) } : {}),
    ...(p.og_title ? { ogTitle: replaceCurrentYear(p.og_title) } : {}),
    ...(p.og_description ? { ogDescription: replaceCurrentYear(p.og_description) } : {}),
    ...(p.og_image?.url ? { ogImage: p.og_image.url } : {}),
    ...(p.og_image_alt ? { ogImageAlt: p.og_image_alt } : {}),
    ...(p.og_image?.width ? { ogImageWidth: p.og_image.width } : {}),
    ...(p.og_image?.height ? { ogImageHeight: p.og_image.height } : {}),
    ...(ogType ? { ogType } : {}),
    ...(p.last_modified ? { lastModified: isoDate(p.last_modified) } : {}),
    ...robotsFlags(p.robots_indexing?.value, p.robots_follow_links?.value),
    // Only record the toggle when explicitly disabled — absence means enabled.
    ...(p.enable_structured_data === false ? { structuredDataEnabled: false } : {}),
    ...(schemaType ? { schemaType } : {}),
  };
  return Object.keys(seo).length > 0 ? seo : undefined;
}

function mapPost(p: PostResponse): BlogPost {
  const reviewers = (p.reviewers ?? [])
    .filter((r): r is { reviewed_at: string; reviewer: { slug: string } | null } => r !== null && r.reviewer !== null)
    .map((r) => ({ reviewerSlug: r.reviewer?.slug ?? '', reviewedAt: isoDate(r.reviewed_at) }));
  const seo = mapPostSeo(p);
  return {
    ...mapCard(p),
    blocks: bardToBlocks(p.body),
    ...(seo ? { seo } : {}),
    ...(reviewers.length ? { reviewers } : {}),
  };
}

function mapCategorySeo(c: CategoryResponse): Category['seo'] {
  const ogType = toOgType(c.og_type?.value);
  const seo = {
    ...(c.seo_title ? { title: c.seo_title } : {}),
    ...(c.meta_description ? { description: c.meta_description } : {}),
    ...(c.og_title ? { ogTitle: c.og_title } : {}),
    ...(c.og_description ? { ogDescription: c.og_description } : {}),
    ...(c.og_image?.url ? { ogImage: c.og_image.url } : {}),
    ...(c.og_image_alt ? { ogImageAlt: c.og_image_alt } : {}),
    ...(c.og_image?.width ? { ogImageWidth: c.og_image.width } : {}),
    ...(c.og_image?.height ? { ogImageHeight: c.og_image.height } : {}),
    ...(ogType ? { ogType } : {}),
    ...robotsFlags(c.robots_indexing?.value, c.robots_follow_links?.value),
  };
  return Object.keys(seo).length > 0 ? seo : undefined;
}

function mapCategory(c: CategoryResponse): Category {
  const seo = mapCategorySeo(c);
  return {
    slug: c.slug,
    name: c.title,
    description: c.description,
    tagline: c.tagline,
    ...(seo ? { seo } : {}),
  };
}

const mapAuthor = (a: AuthorResponse): Author => ({
  id: a.id,
  slug: a.slug,
  name: a.name,
  credentials: a.credentials ?? '',
  role: a.role ?? '',
  bio: a.bio ?? '',
  ...(a.avatar_src ? { avatarSrc: a.avatar_src } : {}),
  ...(a.linkedin_url ? { linkedinUrl: a.linkedin_url } : {}),
  ...(a.stats && a.stats.length ? { stats: a.stats.filter((s): s is { label: string; value: string } => s !== null).map((s) => ({ label: s.label, value: s.value })) } : {}),
});

const mapReviewer = (r: ReviewerResponse): Reviewer => ({
  slug: r.slug,
  name: r.name,
  credentials: r.credentials,
  specialty: r.specialty ?? '',
  role: r.role ?? '',
  ...(r.bio ? { bio: r.bio } : {}),
});

function sortByPublishedDesc<T extends { readonly publishedAt: string }>(posts: readonly T[]): readonly T[] {
  return [...posts].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0));
}

/**
 * Map a paginated card result into the domain {@link Paginated} envelope.
 *
 * The rows arrive already ordered by the GraphQL `sort: "date desc"` across the
 * full result set, so they are NOT re-sorted here — re-sorting would only order
 * within the current page and silently corrupt the global order. `totalPages`
 * comes from Statamic's `last_page` (always ≥ 1).
 */
function toPaginatedCards(result: PaginatedEntriesResult<CardResponse>): Paginated<BlogPostCard> {
  const { data, pageInfo } = paginatedRows(result);
  return {
    items: data.map(mapCard),
    currentPage: pageInfo.currentPage,
    totalPages: pageInfo.lastPage,
    total: pageInfo.total,
  };
}

// ─── POSTS ────────────────────────────────────────────────────────────────

export async function fetchAllPosts(): Promise<readonly BlogPostCard[]> {
  'use cache';
  cacheTag('posts', 'posts:directory');
  cacheLife({ revalidate: CACHE_DURATION_LISTINGS });

  const result = await executeGraphQLQuery<EntriesResult<CardResponse>>(GET_ALL_POSTS_QUERY);
  return sortByPublishedDesc(rows(result).map(mapCard));
}

export async function fetchFeaturedPosts(): Promise<readonly BlogPostCard[]> {
  'use cache';
  cacheTag('posts', 'posts:featured');
  cacheLife({ revalidate: CACHE_DURATION_LISTINGS });

  const all = await fetchAllPosts();
  return all.filter((p) => p.featured === true);
}

/**
 * One page of the main blog feed (newest first, featured posts excluded).
 * Each page caches independently — `page`/`limit` are part of the cache key.
 */
export async function fetchPostsPage(
  page: number,
  limit: number = POSTS_PER_PAGE,
): Promise<Paginated<BlogPostCard>> {
  'use cache';
  cacheTag('posts', 'posts:directory', `posts:directory:page:${page}`);
  cacheLife({ revalidate: CACHE_DURATION_LISTINGS });

  const result = await executeGraphQLQuery<PaginatedEntriesResult<CardResponse>>(
    GET_PAGINATED_POSTS_QUERY,
    { limit, page },
  );
  return toPaginatedCards(result);
}

/** One page of a category archive (newest first), filtered by category slug. */
export async function fetchPostsByCategoryPage(
  categorySlug: string,
  page: number,
  limit: number = POSTS_PER_PAGE,
): Promise<Paginated<BlogPostCard>> {
  'use cache';
  cacheTag('posts', `category:${categorySlug}`, `category:${categorySlug}:page:${page}`);
  cacheLife({ revalidate: CACHE_DURATION_LISTINGS });

  const result = await executeGraphQLQuery<PaginatedEntriesResult<CardResponse>>(
    GET_PAGINATED_POSTS_BY_CATEGORY_QUERY,
    { category: categorySlug, limit, page },
  );
  return toPaginatedCards(result);
}

/**
 * One page of an author archive (newest first). Takes the author's entry
 * `id` (not slug) because posts store the author relation as an id — resolve
 * the id from {@link fetchAuthorBySlug} at the call site.
 */
export async function fetchPostsByAuthorPage(
  authorId: string,
  page: number,
  limit: number = POSTS_PER_PAGE,
): Promise<Paginated<BlogPostCard>> {
  'use cache';
  cacheTag('posts', `author:${authorId}`, `author:${authorId}:page:${page}`);
  cacheLife({ revalidate: CACHE_DURATION_LISTINGS });

  const result = await executeGraphQLQuery<PaginatedEntriesResult<CardResponse>>(
    GET_PAGINATED_POSTS_BY_AUTHOR_QUERY,
    { author: authorId, limit, page },
  );
  return toPaginatedCards(result);
}

/**
 * Fetch a published post by slug, or `null` when no such post exists.
 *
 * Existence is checked against the slug directory — cached for
 * `CACHE_DURATION_LISTINGS` (1h) — before the body is fetched, which stays
 * cached for `CACHE_DURATION_CONTENT` (7d).
 *
 * The split is deliberate. Caching the whole lookup for the content lifetime
 * also cached a `null` for that long, and `page.tsx` turns `null` into
 * `notFound()`, so the 404 shipped with `s-maxage=604800`. CDN entries expire on
 * elapsed time rather than on `revalidateTag`, so publishing the post afterwards
 * could not dislodge one: a single request made before the content existed would
 * 404 that URL for a week. Bounding the miss to the listing lifetime makes a
 * newly published post reachable within the hour, while real posts keep the long
 * content cache. Both inner lookups still carry the `posts` tag, so a publish
 * webhook purges them immediately as before.
 */
export async function fetchPostBySlug(slug: string): Promise<BlogPost | null> {
  const slugs = await fetchAllPostSlugs();
  if (!slugs.includes(slug)) return null;
  return fetchPublishedPostBySlug(slug);
}

/** Body for a slug already known to exist. Cached for the content lifetime. */
async function fetchPublishedPostBySlug(slug: string): Promise<BlogPost | null> {
  'use cache';
  cacheTag('posts', `posts:${slug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const result = await executeGraphQLQuery<EntryResult<PostResponse>>(GET_POST_BY_SLUG_QUERY, { slug });
  return result.entry ? mapPost(result.entry) : null;
}

export async function fetchAllPostSlugs(): Promise<readonly string[]> {
  'use cache';
  cacheTag('posts');
  cacheLife({ revalidate: CACHE_DURATION_LISTINGS });

  const result = await executeGraphQLQuery<EntriesResult<{ slug: string }>>(GET_ALL_POST_SLUGS_QUERY);
  return rows(result).map((e) => e.slug);
}

export async function fetchRelatedPosts(currentSlug: string, categorySlug: string, limit: number = 3): Promise<readonly BlogPostCard[]> {
  'use cache';
  cacheTag('posts', `posts:related:${currentSlug}`);
  cacheLife({ revalidate: CACHE_DURATION_LISTINGS });

  const all = await fetchAllPosts();
  const sameCategory = all.filter((p) => p.categorySlug === categorySlug && p.slug !== currentSlug);
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);

  const filler = all.filter((p) => p.slug !== currentSlug && !sameCategory.includes(p)).slice(0, limit - sameCategory.length);
  return [...sameCategory, ...filler];
}

// ─── CATEGORIES ───────────────────────────────────────────────────────────

export async function fetchAllCategories(): Promise<readonly Category[]> {
  'use cache';
  cacheTag('categories', 'categories:directory');
  cacheLife({ revalidate: CACHE_DURATION_LISTINGS });

  const result = await executeGraphQLQuery<TermsResult<CategoryResponse>>(GET_ALL_CATEGORIES_QUERY);
  return mapTerms(result).map(mapCategory);
}

export async function fetchCategoryBySlug(slug: string): Promise<Category | null> {
  'use cache';
  cacheTag('categories', `category:${slug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const all = await fetchAllCategories();
  return all.find((c) => c.slug === slug) ?? null;
}

export async function fetchAllCategorySlugs(): Promise<readonly string[]> {
  'use cache';
  cacheTag('categories');
  cacheLife({ revalidate: CACHE_DURATION_LISTINGS });

  const all = await fetchAllCategories();
  return all.map((c) => c.slug);
}

export async function fetchPostsByCategory(categorySlug: string): Promise<readonly BlogPostCard[]> {
  'use cache';
  cacheTag('posts', `category:${categorySlug}`);
  cacheLife({ revalidate: CACHE_DURATION_LISTINGS });

  const all = await fetchAllPosts();
  return all.filter((p) => p.categorySlug === categorySlug);
}

// ─── AUTHORS ──────────────────────────────────────────────────────────────

export async function fetchAllAuthors(): Promise<readonly Author[]> {
  'use cache';
  cacheTag('authors', 'authors:directory');
  cacheLife({ revalidate: CACHE_DURATION_LISTINGS });

  const result = await executeGraphQLQuery<EntriesResult<AuthorResponse>>(GET_ALL_AUTHORS_QUERY);
  return rows(result).map(mapAuthor);
}

export async function fetchAuthorBySlug(slug: string): Promise<Author | null> {
  'use cache';
  cacheTag('authors', `author:${slug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const all = await fetchAllAuthors();
  return all.find((a) => a.slug === slug) ?? null;
}

export async function fetchAllAuthorSlugs(): Promise<readonly string[]> {
  'use cache';
  cacheTag('authors');
  cacheLife({ revalidate: CACHE_DURATION_LISTINGS });

  const all = await fetchAllAuthors();
  return all.map((a) => a.slug);
}

// ─── REVIEWERS ────────────────────────────────────────────────────────────

export async function fetchAllReviewers(): Promise<readonly Reviewer[]> {
  'use cache';
  cacheTag('reviewers', 'reviewers:directory');
  cacheLife({ revalidate: CACHE_DURATION_LISTINGS });

  const result = await executeGraphQLQuery<EntriesResult<ReviewerResponse>>(GET_ALL_REVIEWERS_QUERY);
  return rows(result).map(mapReviewer);
}

// ─── HELPERS ──────────────────────────────────────────────────────────────

interface TermsResult<T> { readonly terms: { readonly data: ReadonlyArray<T | null> | null } | null }
function mapTerms<T>(result: TermsResult<T>): readonly T[] {
  return (result.terms?.data ?? []).filter((t): t is T => t !== null);
}
