import Link from 'next/link';
import { Mail } from 'lucide-react';
import type { BlogPostCard, Category } from '../../types';
import type { TocEntry } from '../../lib/toc';
import { TableOfContents } from './table-of-contents';
import { SidebarExamsCard } from './sidebar-exams-card';

/**
 * `PostSidebar` — the right rail on `/blog/[slug]`.
 *
 * Four sections, top-to-bottom:
 *
 *   1. Table of contents — auto-built from h2/h3 headings; the inner
 *      component is a thin client island so the active section
 *      highlights as the reader scrolls.
 *   2. Exam tracks — funnel-shaped card surfacing all exam offerings
 *      with the current post\'s track highlighted.
 *   3. More in this category — up to three other posts (title-only).
 *   4. Compact newsletter capture.
 *
 * Article meta (category, date, reading time) and author byline are
 * intentionally NOT repeated here — the post hero already shows both.
 * Sidebar real estate goes to navigation and conversion, not to data
 * already on the page.
 *
 * Most of the sidebar is server-rendered; only the TOC subsection
 * hydrates on the client.
 */
export function PostSidebar({
  category,
  toc,
  moreInCategory,
}: {
  readonly category: Category | null;
  readonly toc: readonly TocEntry[];
  readonly moreInCategory: readonly BlogPostCard[];
}) {
  return (
    <aside className="space-y-8">
      {/* Table of contents — client island for scroll-spy. */}
      {toc.length > 0 ? (
        <div className="rounded-2xl border border-border bg-card p-5">
          <TableOfContents items={toc} />
        </div>
      ) : null}

      {/* Exam tracks — funnel card */}
      <SidebarExamsCard categorySlug={category?.slug ?? null} />

      {/* More in category */}
      {moreInCategory.length > 0 && category ? (
        <section
          aria-labelledby="sidebar-more"
          className="rounded-2xl border border-border bg-card p-5"
        >
          <p
            id="sidebar-more"
            className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-soft"
          >
            More in {category.name}
          </p>
          <ul className="space-y-3">
            {moreInCategory.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group block space-y-1"
                >
                  <p className="font-display text-[14px] font-medium leading-snug tracking-tight transition-colors group-hover:text-accent">
                    {p.title}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
                    {p.readingMinutes} min read
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Compact newsletter */}
      <section
        aria-labelledby="sidebar-newsletter"
        className="rounded-2xl border border-accent/20 bg-accent/5 p-5"
      >
        <p
          id="sidebar-newsletter"
          className="mb-2 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-accent"
        >
          <Mail size={11} aria-hidden="true" />
          Get the digest
        </p>
        <p className="mb-4 font-display text-[18px] font-medium leading-snug tracking-tight">
          One method essay a month. <span className="italic text-ink-soft">No filler.</span>
        </p>
        <form aria-label="Newsletter signup" className="grid gap-2">
          <label htmlFor="sidebar-newsletter-email" className="sr-only">
            Email
          </label>
          <input
            id="sidebar-newsletter-email"
            type="email"
            placeholder="you@example.com"
            required
            className="h-10 rounded-full border border-border bg-background px-4 text-[13px] placeholder:text-ink-soft focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center rounded-full bg-foreground px-4 text-[13px] font-semibold text-background transition-all hover:bg-primary hover:text-primary-foreground active:translate-y-px"
          >
            Subscribe
          </button>
        </form>
      </section>
    </aside>
  );
}
