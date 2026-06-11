import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';
import { pageCanonical } from '@/modules/core/lib/pagination';

/**
 * `ServerPagination` — server-rendered, URL-driven pager for listing pages.
 *
 * Every control is a real `<Link href="…?page=N">`: no client JS, no hydration
 * cost, fully crawlable, and prefetched by Next on hover. It replaces shipping
 * an entire collection to the browser with a per-page fetch. Page 1 links to
 * the bare `baseHref` (clean canonical); deeper pages append `?page=N`.
 *
 * Shared by `/blog`, `/blog/category/[slug]`, and `/blog/author/[slug]` — the
 * only difference is `baseHref`. Renders nothing when there is a single page.
 *
 * @example
 *   <ServerPagination currentPage={2} totalPages={5} baseHref="/blog" />
 */

/** Pages either side of the current one kept visible when the list is truncated. */
const VISIBLE_NEIGHBOURS = 1;
/** Below this total, every page number is shown; above it, the list truncates. */
const MAX_BEFORE_TRUNCATE = 7;

const pillBase =
  'inline-flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-full px-3 font-mono text-[12px] uppercase tracking-[0.18em] transition-colors';
const pillIdle = 'border border-border text-ink-soft hover:border-accent/40 hover:text-foreground';
const pillActive = 'bg-accent text-accent-foreground';
const pillDisabled = 'border border-border/60 text-ink-soft/40';

/**
 * Build the list of pages to render: every page when small, otherwise first,
 * last, and the current page ± {@link VISIBLE_NEIGHBOURS}, with `null` marking
 * each elided gap (rendered as an ellipsis).
 */
function buildPageList(currentPage: number, totalPages: number): readonly (number | null)[] {
  if (totalPages <= MAX_BEFORE_TRUNCATE) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set<number>([1, totalPages]);
  for (let offset = -VISIBLE_NEIGHBOURS; offset <= VISIBLE_NEIGHBOURS; offset += 1) {
    const page = currentPage + offset;
    if (page >= 1 && page <= totalPages) pages.add(page);
  }

  const sorted = Array.from(pages).sort((a, b) => a - b);
  const result: (number | null)[] = [];
  sorted.forEach((page, index) => {
    if (index > 0 && page - sorted[index - 1] > 1) result.push(null);
    result.push(page);
  });
  return result;
}

export function ServerPagination({
  currentPage,
  totalPages,
  baseHref,
}: {
  readonly currentPage: number;
  readonly totalPages: number;
  /** Listing root, e.g. `/blog` or `/blog/category/nclex-rn`. */
  readonly baseHref: string;
}) {
  if (totalPages <= 1) return null;

  const pageList = buildPageList(currentPage, totalPages);
  const isFirst = currentPage <= 1;
  const isLast = currentPage >= totalPages;

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1.5 pt-4">
      {isFirst ? (
        <span className={cn(pillBase, pillDisabled)} aria-disabled="true">
          <ChevronLeft size={14} strokeWidth={2.5} aria-hidden="true" />
          <span className="hidden sm:inline">Prev</span>
        </span>
      ) : (
        <Link
          href={pageCanonical(baseHref, currentPage - 1)}
          rel="prev"
          aria-label="Previous page"
          className={cn(pillBase, pillIdle)}
        >
          <ChevronLeft size={14} strokeWidth={2.5} aria-hidden="true" />
          <span className="hidden sm:inline">Prev</span>
        </Link>
      )}

      {pageList.map((page, index) =>
        page === null ? (
          <span
            key={`gap-${index}`}
            className="px-1 font-mono text-[12px] text-ink-soft/50"
            aria-hidden="true"
          >
            …
          </span>
        ) : page === currentPage ? (
          <span key={page} aria-current="page" className={cn(pillBase, pillActive)}>
            {page}
          </span>
        ) : (
          <Link
            key={page}
            href={pageCanonical(baseHref, page)}
            aria-label={`Page ${page}`}
            className={cn(pillBase, pillIdle)}
          >
            {page}
          </Link>
        ),
      )}

      {isLast ? (
        <span className={cn(pillBase, pillDisabled)} aria-disabled="true">
          <span className="hidden sm:inline">Next</span>
          <ChevronRight size={14} strokeWidth={2.5} aria-hidden="true" />
        </span>
      ) : (
        <Link
          href={pageCanonical(baseHref, currentPage + 1)}
          rel="next"
          aria-label="Next page"
          className={cn(pillBase, pillIdle)}
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight size={14} strokeWidth={2.5} aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}
