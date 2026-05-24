import { Quote, Star } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/modules/core/components/ui/avatar';
import { getInitials } from '@/modules/testimonials/lib/initials';
import type { CourseTestimonialItem } from '@/modules/courses/types';

interface CourseTestimonialsProps {
  readonly eyebrow?: string;
  /** H2 text. Renders alongside `headlineAccent` (if set) styled with `display-accent`. */
  readonly headline: string;
  readonly headlineAccent?: string;
  /** Optional text rendered after the accent. */
  readonly headlineSuffix?: string;
  readonly subline?: string;
  readonly testimonials: readonly CourseTestimonialItem[];
}

/**
 * Blueprint Block 6 — testimonials with faces + numeric outcomes. Distinct
 * from the before/after case studies (which lead with the score lift). This
 * is short-form recognition: name, role, outcome, quote. Three to six per
 * page is the cognitive sweet spot.
 */
export function CourseTestimonials({
  eyebrow = 'Reviews',
  headline,
  headlineAccent,
  headlineSuffix,
  subline,
  testimonials,
}: CourseTestimonialsProps) {
  if (testimonials.length === 0) return null;
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            {headline}
            {headlineAccent ? (
              <>
                {' '}
                <span className="display-accent">{headlineAccent}</span>
              </>
            ) : null}
            {headlineSuffix ? <> {headlineSuffix}</> : null}
          </h2>
          {subline ? (
            <p className="lead mx-auto text-center max-w-2xl">{subline}</p>
          ) : null}
        </header>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => {
            const rating = t.rating;
            return (
            <li
              key={t.id}
              className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-7 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <Quote size={18} className="shrink-0 text-accent" aria-hidden="true" />
                {rating !== undefined ? (
                  <div
                    className="flex gap-0.5"
                    role="img"
                    aria-label={`${rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        aria-hidden="true"
                        className={
                          i < rating
                            ? 'fill-accent text-accent'
                            : 'fill-border/30 text-border/30'
                        }
                      />
                    ))}
                  </div>
                ) : null}
              </div>

              <blockquote className="flex-1 text-sm leading-relaxed text-foreground">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <figcaption className="flex items-center gap-3 border-t border-border/60 pt-4">
                <Avatar className="h-10 w-10 bg-accent-soft">
                  <AvatarFallback className="font-display tracking-tight">
                    {getInitials(t.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm tracking-tight">{t.name}</p>
                  <p className="truncate font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                    {t.role} · {t.outcome}
                  </p>
                </div>
              </figcaption>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
