import type { Author, BlogPostCard, Category } from '../../types';
import { PostCard } from '../shared/post-card';

/**
 * `FeaturedRow` — two-up secondary-featured slot beneath the hero.
 *
 * Renders at most two cards. When more featured posts exist, the parent
 * page should slice them off and pass the remainder to `PostGrid`.
 */
export function FeaturedRow({
  posts,
  categoryBySlug,
  authorBySlug,
}: {
  readonly posts: readonly BlogPostCard[];
  readonly categoryBySlug: ReadonlyMap<string, Category>;
  readonly authorBySlug: ReadonlyMap<string, Author>;
}) {
  if (posts.length === 0) return null;
  return (
    <ul className="grid gap-7 md:grid-cols-2">
      {posts.slice(0, 2).map((p) => (
        <li key={p.id}>
          <PostCard
            post={p}
            category={categoryBySlug.get(p.categorySlug) ?? null}
            author={authorBySlug.get(p.authorSlug) ?? null}
            size="md"
          />
        </li>
      ))}
    </ul>
  );
}
