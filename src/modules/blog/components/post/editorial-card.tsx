import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import type { Author, PostReview, Reviewer } from '../../types';
import { deriveInitials, pickAvatarPalette } from '../../lib/cover-art';

/**
 * `EditorialCard` — unified author + reviewer attribution card.
 *
 * Replaces the older fact-check-only ribbon. Twigera-style mastheads
 * name *everyone involved in producing the article* on one panel: the
 * author, the reviewer(s), and the last-reviewed date. Consolidating
 * these into a single card stops the trust signal from reading as an
 * ad and starts it reading as editorial process.
 *
 * Layout:
 *
 *   - Header strip — Editorial badge (left) + last-reviewed date
 *     (right) when at least one reviewer is present.
 *   - Body — two columns on `lg+`, stacked on smaller screens:
 *       (1) "Written by" — the post\'s author with avatar, name,
 *           credentials, role.
 *       (2) "Medically reviewed" — one row per reviewer with avatar,
 *           name, credentials, specialty.
 *
 * Each row links to the relevant archive page (`/blog/author/[slug]`
 * or `/blog/reviewer/[slug]`). Pure server component.
 *
 * Renders `null` only if author *and* reviewers are both absent —
 * otherwise the present halves render and the empty half is omitted.
 *
 * For Google\'s YMHL E-E-A-T guidelines this satisfies: author named
 * + credentials, reviewer named + credentials + specialty, last
 * reviewed date — all above the fold.
 */
export function EditorialCard({
  author,
  reviews,
  reviewersBySlug,
}: {
  readonly author: Author | null;
  readonly reviews: readonly PostReview[];
  readonly reviewersBySlug: ReadonlyMap<string, Reviewer>;
}) {
  // Resolve reviewers + drop any that didn't match (CMS drift safety).
  const resolvedReviewers = reviews.flatMap((r) => {
    const reviewer = reviewersBySlug.get(r.reviewerSlug);
    return reviewer ? [{ reviewer, reviewedAt: r.reviewedAt }] : [];
  });

  if (!author && resolvedReviewers.length === 0) return null;

  // Most recent review wins for the displayed date.
  const latest = [...resolvedReviewers].sort((a, b) =>
    a.reviewedAt < b.reviewedAt ? 1 : a.reviewedAt > b.reviewedAt ? -1 : 0,
  )[0];
  const latestDate = latest
    ? new Date(latest.reviewedAt).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : null;

  return (
    <section
      aria-label="Editorial attribution"
      className="overflow-hidden rounded-2xl border border-success/30 bg-success/5"
    >
      {/* Header strip — only shown when there is a review date to report. */}
      {latestDate ? (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-success/20 bg-success/10 px-4 py-2.5">
          <p className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.22em] text-success-text">
            <ShieldCheck size={12} aria-hidden="true" strokeWidth={2.5} />
            Editorial
          </p>
          <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-ink-soft">
            Last reviewed · {latestDate}
          </p>
        </div>
      ) : null}

      <div className="grid divide-y divide-success/20 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        {/* Written by */}
        {author ? <AuthorPanel author={author} /> : null}

        {/* Medically reviewed */}
        {resolvedReviewers.length > 0 ? (
          <ReviewerPanel
            reviewers={resolvedReviewers.map((r) => r.reviewer)}
          />
        ) : null}
      </div>
    </section>
  );
}

function AuthorPanel({ author }: { readonly author: Author }) {
  const palette = pickAvatarPalette(author.slug);
  const initials = deriveInitials(author.name);

  return (
    <div className="p-4">
      <p className="mb-3 font-mono text-[12px] uppercase tracking-[0.22em] text-ink-soft">
        Written by
      </p>
      <Link
        href={`/blog/author/${author.slug}`}
        className="group flex items-center gap-3"
      >
        <span
          aria-hidden="true"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl font-display text-xs font-medium text-background ring-1 ring-border"
          style={{
            background: `linear-gradient(135deg, ${palette.fromVar}, ${palette.toVar})`,
          }}
        >
          {initials}
        </span>
        <div className="min-w-0 leading-tight">
          <p className="font-display text-[14px] font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
            {author.name}
          </p>
          <p className="font-mono text-[12px] uppercase tracking-widest text-ink-soft">
            {author.credentials}
          </p>
          <p className="text-[12px] italic text-ink-soft">{author.role}</p>
        </div>
      </Link>
    </div>
  );
}

function ReviewerPanel({
  reviewers,
}: {
  readonly reviewers: readonly Reviewer[];
}) {
  return (
    <div className="p-4">
      <p className="mb-3 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.22em] text-success-text">
        <ShieldCheck size={11} aria-hidden="true" strokeWidth={2.5} />
        Medically reviewed
      </p>
      <ul className="space-y-3">
        {reviewers.map((reviewer) => {
          const palette = pickAvatarPalette(reviewer.slug);
          const initials = deriveInitials(reviewer.name);
          return (
            <li key={reviewer.slug}>
              <Link
                href={`/blog/reviewer/${reviewer.slug}`}
                className="group flex items-center gap-3"
              >
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-xs font-medium text-background ring-1 ring-success/30"
                  style={{
                    background: `linear-gradient(135deg, ${palette.fromVar}, ${palette.toVar})`,
                  }}
                >
                  {initials}
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="font-display text-[14px] font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
                    {reviewer.name}
                  </p>
                  <p className="font-mono text-[12px] uppercase tracking-widest text-ink-soft">
                    {reviewer.credentials}
                  </p>
                  <p className="text-[12px] italic text-ink-soft">
                    {reviewer.specialty}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
