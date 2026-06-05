import { Clock } from 'lucide-react';

/** Human date for a YYYY-MM-DD / ISO string in the site locale. */
function formatDate(value: string): string {
  return new Date(value).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * `PostMeta` — date + reading time pill row.
 *
 * Pure typography; used in card headers, post hero, and category/author
 * hero pages. Normalises date formatting in one place.
 */
export function PostMeta({
  publishedAt,
  updatedAt,
  readingMinutes,
  className,
}: {
  readonly publishedAt: string;
  /** CMS `last_modified`. Renders an "Updated" stamp when it post-dates publish — a freshness signal for readers + E-E-A-T (recency is weighted by search and AI engines). */
  readonly updatedAt?: string;
  readonly readingMinutes: number;
  readonly className?: string;
}) {
  const showUpdated = Boolean(
    updatedAt && updatedAt.slice(0, 10) !== publishedAt.slice(0, 10),
  );

  return (
    <div
      className={`inline-flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.22em] text-ink-soft ${className ?? ''}`}
    >
      <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
      {showUpdated && updatedAt ? (
        <>
          <span aria-hidden="true">·</span>
          <time dateTime={updatedAt}>Updated {formatDate(updatedAt)}</time>
        </>
      ) : null}
      <span aria-hidden="true">·</span>
      <span className="inline-flex items-center gap-1.5">
        <Clock size={11} aria-hidden="true" />
        {readingMinutes} min read
      </span>
    </div>
  );
}
