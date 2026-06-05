import type { Author, BlogPost, Category, PostReview, Reviewer } from '../../types';
import { ARTICLE_SUMMARY_ANCHOR_ID } from '@/modules/seo/lib/site';
import { PostCover } from './post-cover';
import { CategoryChip } from '../shared/category-chip';
import { PostMeta } from '../shared/post-meta';
import { EditorialCard } from './editorial-card';

/**
 * `PostHero` — the masthead of a `/blog/[slug]` page.
 *
 * Title leads; excerpt sits under it; category + date + reading time
 * form a minimal meta row. Author and medical reviewers live together
 * in the `EditorialCard` immediately below — a single canonical
 * attribution surface rather than a byline-here + reviewer-strip-there
 * split. Cover art closes the hero.
 *
 * The cover image is `priority` so it serves as the LCP element.
 */
export function PostHero({
  post,
  category,
  author,
  reviews,
  reviewersBySlug,
}: {
  readonly post: BlogPost;
  readonly category: Category | null;
  readonly author: Author | null;
  readonly reviews: readonly PostReview[];
  readonly reviewersBySlug: ReadonlyMap<string, Reviewer>;
}) {
  return (
    <header className="space-y-7">
      <h1 className="font-display text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.02] tracking-[-0.04em] text-foreground">
        {post.title}
      </h1>

      {/* TL;DR the Article `speakable` schema points voice/LLM consumers at. */}
      <p id={ARTICLE_SUMMARY_ANCHOR_ID} className="lead">
        {post.excerpt}
      </p>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pt-1">
        {category ? <CategoryChip category={category} /> : null}
        <PostMeta
          publishedAt={post.publishedAt}
          updatedAt={post.seo?.lastModified}
          readingMinutes={post.readingMinutes}
        />
      </div>

      <EditorialCard
        author={author}
        reviews={reviews}
        reviewersBySlug={reviewersBySlug}
      />

      <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
        <PostCover
          slug={post.slug}
          title={post.title}
          coverImage={post.coverImage}
          priority
          rounded="rounded-3xl"
        />
      </div>
    </header>
  );
}
