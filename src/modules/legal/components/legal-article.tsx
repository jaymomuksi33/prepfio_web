import { PostBody } from '@/modules/blog/components/post/block-renderer';
import type { LegalPage } from '../types';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const;

/** Format an ISO `YYYY-MM-DD` string as "Month D, YYYY" without locale/TZ drift. */
function formatDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!match) return '';
  const [, year, month, day] = match;
  const monthName = MONTHS[Number(month) - 1];
  return monthName ? `${monthName} ${Number(day)}, ${year}` : '';
}

/**
 * Shared renderer for every legal/policy document. Each flat route
 * (/privacy, /terms, …) fetches its entry and hands it to this component, so
 * the layout stays in one place.
 */
export function LegalArticle({ page }: { readonly page: LegalPage }) {
  const updated = formatDate(page.lastUpdated);

  return (
    <article className="pt-12 pb-16 md:pt-16 md:pb-24">
      <div className="container max-w-3xl">
        <header className="space-y-3 border-b border-border pb-8">
          <h1 className="display-h1 text-4xl md:text-5xl">{page.title}</h1>
          {updated ? (
            <p className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
              Last updated · {updated}
            </p>
          ) : null}
        </header>
        <div className="mt-8">
          <PostBody blocks={page.blocks} />
        </div>
      </div>
    </article>
  );
}
