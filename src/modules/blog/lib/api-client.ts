import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import { type EntriesResult, type EntryResult, rows } from '@/modules/cms/lib/map';
import { bardToBlocks, type PostBodyNode } from './bard-to-blocks';
import {
  GET_ALL_POSTS_QUERY, GET_POST_BY_SLUG_QUERY, GET_ALL_POST_SLUGS_QUERY,
  GET_ALL_CATEGORIES_QUERY, GET_ALL_AUTHORS_QUERY, GET_ALL_REVIEWERS_QUERY,
} from './queries/posts';
import { MOCK_BLOG_CARDS, MOCK_BLOG_POSTS } from './mock-data';
import { MOCK_CATEGORIES } from './mock-categories';
import { MOCK_AUTHORS } from './mock-authors';
import { MOCK_REVIEWERS } from './mock-reviewers';
import type { Author, BlogPost, BlogPostCard, Category, Reviewer } from '../types';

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
  readonly meta_description: string;
  readonly og_image: { readonly url: string | null } | null;
  readonly reviewers: ReadonlyArray<{ readonly reviewed_at: string; readonly reviewer: { readonly slug: string } | null } | null> | null;
  readonly body: ReadonlyArray<PostBodyNode | null> | null;
}
interface CategoryResponse { readonly slug: string; readonly title: string; readonly tagline: string; readonly description: string }
interface AuthorResponse {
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
    title: c.title,
    excerpt: c.excerpt,
    publishedAt: isoDate(c.date),
    readingMinutes: c.reading_minutes,
    categorySlug: c.category?.slug ?? '',
    authorSlug: c.author?.slug ?? '',
    ...(c.cover_image ? { coverImage: c.cover_image } : {}),
    ...(c.featured ? { featured: true } : {}),
  };
}

function mapPost(p: PostResponse): BlogPost {
  const reviewers = (p.reviewers ?? [])
    .filter((r): r is { reviewed_at: string; reviewer: { slug: string } | null } => r !== null && r.reviewer !== null)
    .map((r) => ({ reviewerSlug: r.reviewer?.slug ?? '', reviewedAt: isoDate(r.reviewed_at) }));
  return {
    ...mapCard(p),
    blocks: bardToBlocks(p.body),
    ...(p.meta_description || p.og_image?.url
      ? { seo: { ...(p.og_image?.url ? { ogImage: p.og_image.url } : {}), ...(p.meta_description ? { description: p.meta_description } : {}) } }
      : {}),
    ...(reviewers.length ? { reviewers } : {}),
  };
}

const mapCategory = (c: CategoryResponse): Category => ({ slug: c.slug, name: c.title, description: c.description, tagline: c.tagline });

const mapAuthor = (a: AuthorResponse): Author => ({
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

// ─── POSTS ────────────────────────────────────────────────────────────────

export async function fetchAllPosts(): Promise<readonly BlogPostCard[]> {
  'use cache';
  cacheTag('posts', 'posts:directory');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return sortByPublishedDesc(MOCK_BLOG_CARDS);

  const result = await executeGraphQLQuery<EntriesResult<CardResponse>>(GET_ALL_POSTS_QUERY);
  return sortByPublishedDesc(rows(result).map(mapCard));
}

export async function fetchFeaturedPosts(): Promise<readonly BlogPostCard[]> {
  'use cache';
  cacheTag('posts', 'posts:featured');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const all = await fetchAllPosts();
  return all.filter((p) => p.featured === true);
}

export async function fetchPostBySlug(slug: string): Promise<BlogPost | null> {
  'use cache';
  cacheTag('posts', `posts:${slug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_BLOG_POSTS.find((p) => p.slug === slug) ?? null;

  const result = await executeGraphQLQuery<EntryResult<PostResponse>>(GET_POST_BY_SLUG_QUERY, { slug });
  return result.entry ? mapPost(result.entry) : null;
}

export async function fetchAllPostSlugs(): Promise<readonly string[]> {
  'use cache';
  cacheTag('posts');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_BLOG_POSTS.map((p) => p.slug);

  const result = await executeGraphQLQuery<EntriesResult<{ slug: string }>>(GET_ALL_POST_SLUGS_QUERY);
  return rows(result).map((e) => e.slug);
}

export async function fetchRelatedPosts(currentSlug: string, categorySlug: string, limit: number = 3): Promise<readonly BlogPostCard[]> {
  'use cache';
  cacheTag('posts', `posts:related:${currentSlug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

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
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_CATEGORIES;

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
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const all = await fetchAllCategories();
  return all.map((c) => c.slug);
}

export async function fetchPostsByCategory(categorySlug: string): Promise<readonly BlogPostCard[]> {
  'use cache';
  cacheTag('posts', `category:${categorySlug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const all = await fetchAllPosts();
  return all.filter((p) => p.categorySlug === categorySlug);
}

// ─── AUTHORS ──────────────────────────────────────────────────────────────

export async function fetchAllAuthors(): Promise<readonly Author[]> {
  'use cache';
  cacheTag('authors', 'authors:directory');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_AUTHORS;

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
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const all = await fetchAllAuthors();
  return all.map((a) => a.slug);
}

export async function fetchPostsByAuthor(authorSlug: string): Promise<readonly BlogPostCard[]> {
  'use cache';
  cacheTag('posts', `author:${authorSlug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const all = await fetchAllPosts();
  return all.filter((p) => p.authorSlug === authorSlug);
}

// ─── REVIEWERS ────────────────────────────────────────────────────────────

export async function fetchAllReviewers(): Promise<readonly Reviewer[]> {
  'use cache';
  cacheTag('reviewers', 'reviewers:directory');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_REVIEWERS;

  const result = await executeGraphQLQuery<EntriesResult<ReviewerResponse>>(GET_ALL_REVIEWERS_QUERY);
  return rows(result).map(mapReviewer);
}

export async function fetchReviewerBySlug(slug: string): Promise<Reviewer | null> {
  'use cache';
  cacheTag('reviewers', `reviewer:${slug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const all = await fetchAllReviewers();
  return all.find((r) => r.slug === slug) ?? null;
}

// ─── HELPERS ──────────────────────────────────────────────────────────────

interface TermsResult<T> { readonly terms: { readonly data: ReadonlyArray<T | null> | null } | null }
function mapTerms<T>(result: TermsResult<T>): readonly T[] {
  return (result.terms?.data ?? []).filter((t): t is T => t !== null);
}
