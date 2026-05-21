import { Clock } from 'lucide-react';

/**
 * `PostMeta` — date + reading time pill row.
 *
 * Pure typography; used in card headers, post hero, and category/author
 * hero pages. Normalises date formatting in one place.
 */
export function PostMeta({
  publishedAt,
  readingMinutes,
  className,
}: {
  readonly publishedAt: string;
  readonly readingMinutes: number;
  readonly className?: string;
}) {
  const formattedDate = new Date(publishedAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div
      className={`inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-soft ${className ?? ''}`}
    >
      <time dateTime={publishedAt}>{formattedDate}</time>
      <span aria-hidden="true">·</span>
      <span className="inline-flex items-center gap-1.5">
        <Clock size={11} aria-hidden="true" />
        {readingMinutes} min read
      </span>
    </div>
  );
}
