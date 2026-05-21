import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Author, BlogPostCard, Category } from '../../types';
import { PostCover } from './post-cover';
import { PostMeta } from '../shared/post-meta';

/**
 * `RelatedPosts` — horizontal-row list rendered at the foot of a post.
 *
 * Each row: small 16:10 cover thumbnail on the left, category chip +
 * title + meta on the right. Reads like a tight magazine "keep reading"
 * footer — three columns of full cards was overkill for an end-of-post
 * widget where the article is the main event.
 *
 * Receives already-resolved category and author lookups so the
 * component stays presentational. `authorBySlug` is retained in the
 * signature for symmetry with sibling components even though authors
 * are not surfaced on the row treatment.
 *
 * @example
 *   <RelatedPosts
 *     posts={await fetchRelatedPosts(slug, categorySlug, 3)}
 *     categoryBySlug={categoryMap}
 *     authorBySlug={authorMap}
 *   />
 */
export function RelatedPosts({
  posts,
  categoryBySlug,
}: {
  readonly posts: readonly BlogPostCard[];
  readonly categoryBySlug: ReadonlyMap<string, Category>;
  readonly authorBySlug: ReadonlyMap<string, Author>;
}) {
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="related" className="mt-16">
      <header className="mb-6 space-y-2">
        <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-accent">
          Keep reading
        </p>
        <h2
          id="related"
          className="font-display text-[clamp(1.5rem,2.2vw,2rem)] font-medium tracking-tight"
        >
          More from Testavia
        </h2>
      </header>

      <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card/40">
        {posts.map((p) => {
          const category = categoryBySlug.get(p.categorySlug) ?? null;
          return (
            <li key={p.id}>
              <Link
                href={`/blog/${p.slug}`}
                className="group grid grid-cols-[72px_minmax(0,1fr)] items-center gap-3 p-3 transition-colors hover:bg-bg-tint sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:gap-5 sm:p-4"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <PostCover
                    slug={p.slug}
                    title={p.title}
                    coverImage={p.coverImage}
                    rounded="rounded-lg"
                    className="border-0"
                  />
                </div>

                {/* Text */}
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {category ? (
                      <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[12px] uppercase tracking-[0.22em] text-accent">
                        {category.name}
                      </span>
                    ) : null}
                    <PostMeta
                      publishedAt={p.publishedAt}
                      readingMinutes={p.readingMinutes}
                      className="hidden sm:inline-flex"
                    />
                  </div>
                  <h3 className="font-display text-[15px] font-medium leading-snug tracking-tight transition-colors group-hover:text-accent sm:text-base">
                    {p.title}
                  </h3>
                  <PostMeta
                    publishedAt={p.publishedAt}
                    readingMinutes={p.readingMinutes}
                    className="inline-flex sm:hidden"
                  />
                </div>

                {/* Trailing arrow — desktop only */}
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="hidden text-ink-soft transition-all group-hover:text-accent sm:block"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
