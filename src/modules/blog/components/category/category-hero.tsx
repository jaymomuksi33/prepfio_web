import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import type { Category } from '../../types';

/**
 * `CategoryHero` — masthead of `/blog/category/[slug]`.
 *
 * Shows the category name, a tagline (one-liner positioning), a longer
 * description, and a count of posts in the archive. Mirrors the design
 * rhythm of the post hero so users feel they have not moved environments.
 */
export function CategoryHero({
  category,
  postCount,
}: {
  readonly category: Category;
  readonly postCount: number;
}) {
  return (
    <header className="space-y-6">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-widest text-ink-soft transition-colors hover:text-foreground"
      >
        <ChevronLeft size={12} aria-hidden="true" />
        Back to all posts
      </Link>

      <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-accent">
        Category · {postCount} {postCount === 1 ? 'post' : 'posts'}
      </p>

      <h1 className="font-display text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.02] tracking-[-0.04em] text-foreground">
        {category.name}
      </h1>

      <p className="font-display text-[clamp(1.15rem,1.8vw,1.5rem)] font-medium italic leading-snug tracking-tight text-ink-soft">
        {category.tagline}
      </p>

      <p className="lead">{category.description}</p>
    </header>
  );
}
