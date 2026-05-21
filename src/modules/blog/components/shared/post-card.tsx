import Link from 'next/link';
import type { BlogPostCard, Category, Author } from '../../types';
import { PostCover } from '../post/post-cover';
import { CategoryChip } from './category-chip';
import { PostMeta } from './post-meta';
import { AuthorByline } from '../post/author-byline';
import { cn } from '@/modules/core/lib/cn';

/**
 * `PostCard` — universal post listing card.
 *
 * Used by `/blog`, `/blog/category/[slug]`, `/blog/author/[slug]`, and the
 * related-posts strip. Three sizes:
 *   - 'sm'    — vertical card, used in grids
 *   - 'md'    — vertical card with byline
 *   - 'hero'  — horizontal hero card used on the index featured slot
 *
 * Lookup data (`category`, `author`) is passed in by the parent so the
 * card itself stays purely presentational — no fetches at the component
 * level.
 */
type Size = 'sm' | 'md' | 'hero';

export function PostCard({
  post,
  category,
  author,
  size = 'md',
}: {
  readonly post: BlogPostCard;
  readonly category: Category | null;
  readonly author?: Author | null;
  readonly size?: Size;
}) {
  if (size === 'hero') {
    return (
      <article className="group grid gap-8 overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-[1.15fr_1fr] md:items-stretch">
        <Link
          href={`/blog/${post.slug}`}
          aria-label={post.title}
          className="relative block aspect-[16/10] md:aspect-auto"
        >
          <PostCover
            slug={post.slug}
            title={post.title}
            coverImage={post.coverImage}
            rounded=""
            priority
            className="border-0"
          />
        </Link>
        <div className="grid content-center gap-5 p-6 sm:p-7 md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            {category ? <CategoryChip category={category} /> : null}
            <PostMeta
              publishedAt={post.publishedAt}
              readingMinutes={post.readingMinutes}
            />
          </div>
          <h2 className="font-display text-[clamp(1.65rem,2.7vw,2.4rem)] font-medium leading-[1.1] tracking-tight">
            <Link
              href={`/blog/${post.slug}`}
              className="transition-colors group-hover:text-accent"
            >
              {post.title}
            </Link>
          </h2>
          <p className="text-[16px] leading-relaxed text-ink-soft max-w-[58ch]">
            {post.excerpt}
          </p>
          {author ? <AuthorByline author={author} /> : null}
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        'group flex flex-col gap-4 rounded-3xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-md',
      )}
    >
      <Link
        href={`/blog/${post.slug}`}
        aria-label={post.title}
        className="relative block aspect-[16/10]"
      >
        <PostCover
          slug={post.slug}
          title={post.title}
          coverImage={post.coverImage}
          rounded="rounded-2xl"
        />
      </Link>
      <div className="flex flex-wrap items-center gap-3">
        {category ? <CategoryChip category={category} /> : null}
        <PostMeta
          publishedAt={post.publishedAt}
          readingMinutes={post.readingMinutes}
        />
      </div>
      <h3 className="font-display text-xl font-medium leading-tight tracking-tight">
        <Link
          href={`/blog/${post.slug}`}
          className="transition-colors group-hover:text-accent"
        >
          {post.title}
        </Link>
      </h3>
      <p className="text-sm leading-relaxed text-ink-soft">{post.excerpt}</p>
      {size === 'md' && author ? (
        <div className="mt-auto pt-2">
          <AuthorByline author={author} />
        </div>
      ) : null}
    </article>
  );
}
