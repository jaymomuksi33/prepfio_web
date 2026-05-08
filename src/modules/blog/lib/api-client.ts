import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { MOCK_BLOG_CARDS, MOCK_BLOG_POSTS } from './mock-data';
import type { BlogPost, BlogPostCard } from '../types';

export async function fetchAllPosts(): Promise<readonly BlogPostCard[]> {
  'use cache';
  cacheTag('posts', 'posts:directory');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_BLOG_CARDS;

  // const result = await executeGraphQLQuery(GET_ALL_POSTS_QUERY, { limit: 50, page: 1 });
  // return mapPostCards(result);
  return MOCK_BLOG_CARDS;
}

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

export async function fetchAllPostSlugs(): Promise<readonly string[]> {
  'use cache';
  cacheTag('posts');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_BLOG_POSTS.map((p) => p.slug);

  // const result = await executeGraphQLQuery(GET_ALL_POST_SLUGS_QUERY);
  // return result.entries?.data?.map((e) => e.slug).filter(Boolean) ?? [];
  return MOCK_BLOG_POSTS.map((p) => p.slug);
}
