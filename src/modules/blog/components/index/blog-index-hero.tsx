import type { Author, BlogPostCard, Category } from '../../types';
import { PostCard } from '../shared/post-card';

/**
 * `BlogIndexHero` — masthead of `/blog`.
 *
 * Renders the editorial eyebrow and headline, then a hero-sized PostCard
 * for the featured post. If no featured post exists, the hero card is
 * omitted entirely so the index never shows an empty slot.
 */
export function BlogIndexHero({
  featuredPost,
  category,
  author,
}: {
  readonly featuredPost: BlogPostCard | null;
  readonly category: Category | null;
  readonly author: Author | null;
}) {
  return (
    <header className="space-y-10">
      <div className="space-y-4">
        <span className="eyebrow">Field notes</span>
        <h1 className="display-h1 max-w-3xl">
          Strategy from the floor.{' '}
          <span className="display-accent">Stories from the test centre.</span>
        </h1>
        <p className="lead">
          Written by practising nurses and nurse-educators. Real exam strategy,
          honest study plans, and the occasional opinion you would not get from
          a textbook.
        </p>
      </div>
      {featuredPost ? (
        <PostCard
          post={featuredPost}
          category={category}
          author={author}
          size="hero"
        />
      ) : null}
    </header>
  );
}
