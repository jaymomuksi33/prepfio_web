import type { Author, BlogPostCard, Category } from '../../types';
import { PostCard } from '../shared/post-card';

/**
 * `PostGrid` — responsive grid of post cards.
 *
 * Used by `/blog` recent strip, `/blog/category/[slug]`, and
 * `/blog/author/[slug]`. Two- or three-column depending on breakpoint.
 * Receives resolved category/author maps so cards stay payload-cheap.
 *
 * @example
 *   <PostGrid posts={posts} categoryBySlug={cmap} authorBySlug={amap} columns={3} />
 */
export function PostGrid({
  posts,
  categoryBySlug,
  authorBySlug,
  columns = 3,
  emptyMessage = 'No posts in this archive yet.',
}: {
  readonly posts: readonly BlogPostCard[];
  readonly categoryBySlug: ReadonlyMap<string, Category>;
  readonly authorBySlug: ReadonlyMap<string, Author>;
  readonly columns?: 2 | 3;
  readonly emptyMessage?: string;
}) {
  if (posts.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-border p-10 text-center text-sm italic text-ink-soft">
        {emptyMessage}
      </p>
    );
  }

  return (
    <ul
      className={
        columns === 2
          ? 'grid gap-7 md:grid-cols-2'
          : 'grid gap-7 md:grid-cols-2 lg:grid-cols-3'
      }
    >
      {posts.map((p) => (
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
