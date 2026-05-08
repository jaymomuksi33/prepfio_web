/**
 * Maps a Statamic collection (and optional slug) to the cache tags and route
 * paths that must be invalidated when an entry changes. Both the secret-gated
 * `/api/revalidate` endpoint and the HMAC-verified Statamic webhook funnel
 * through `computeInvalidations` so the rules stay in one place.
 */

export type Collection =
  | 'exams'
  | 'testimonials'
  | 'faqs'
  | 'pricing'
  | 'features'
  | 'stats'
  | 'posts'
  | 'globals';

export interface InvalidationInput {
  collection: Collection;
  slug?: string;
}

export interface InvalidationOutput {
  tags: readonly string[];
  paths: readonly string[];
}

const PATHS_PER_COLLECTION: Record<Collection, readonly string[]> = {
  exams: ['/'],
  testimonials: ['/'],
  faqs: ['/'],
  pricing: ['/', '/pricing'],
  features: ['/'],
  stats: ['/'],
  posts: ['/blog'],
  globals: ['/'],
};

export function computeInvalidations({
  collection,
  slug,
}: InvalidationInput): InvalidationOutput {
  const tags: string[] = [collection];
  if (slug) tags.push(`${collection}:${slug}`);

  const paths = [...PATHS_PER_COLLECTION[collection]];
  if (collection === 'posts' && slug) paths.push(`/blog/${slug}`);

  return { tags, paths };
}
