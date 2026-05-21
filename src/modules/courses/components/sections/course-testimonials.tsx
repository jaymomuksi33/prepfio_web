import type { ReactNode } from 'react';
import { Quote, Star } from 'lucide-react';

export interface CourseTestimonial {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly outcome: string;
  readonly quote: string;
  readonly rating?: 1 | 2 | 3 | 4 | 5;
}

// Hoisted regexes — avoid recompiling per call / per iteration (perf rule js-hoist-regexp).
const NAME_WHITESPACE = /\s+/;
const ASCII_UPPER_LETTER = /[A-Z]/;

/**
 * Reduces a display name like "Amina O." or "Priya K." to its first two
 * uppercase letter initials ("AO", "PK"). Strips non-letter characters
 * (periods, dashes) so a trailing initial like "Priya K." yields "PK", not
 * "P.".
 *
 * @param name Display name as it appears in the testimonial data.
 * @returns Up to two uppercase letters. Empty string when the name has no
 *   alphabetic characters (effectively unreachable in production data).
 */
function getInitials(name: string): string {
  return name
    .split(NAME_WHITESPACE)
    .map((part) => part.charAt(0).toUpperCase())
    .filter((ch) => ASCII_UPPER_LETTER.test(ch))
    .slice(0, 2)
    .join('');
}

interface CourseTestimonialsProps {
  readonly eyebrow?: string;
  /** H2 content. Accepts JSX so callers can inline accent spans. */
  readonly headline: ReactNode;
  readonly subline?: string;
  readonly testimonials: readonly CourseTestimonial[];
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
  subline,
  testimonials,
}: CourseTestimonialsProps) {
  if (testimonials.length === 0) return null;
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="display-h2 mx-auto max-w-3xl">{headline}</h2>
          {subline ? (
            <p className="lead mx-auto text-center max-w-2xl">{subline}</p>
          ) : null}
        </header>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <li
              key={t.id}
              className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-7 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <Quote size={18} className="shrink-0 text-accent" aria-hidden="true" />
                {typeof t.rating === 'number' ? (
                  <div
                    className="flex gap-0.5"
                    role="img"
                    aria-label={`${t.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        aria-hidden="true"
                        className={
                          i < t.rating!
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
                <div
                  aria-hidden="true"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent-soft font-display text-sm tracking-tight text-accent"
                >
                  {getInitials(t.name)}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm tracking-tight">{t.name}</p>
                  <p className="truncate font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                    {t.role} · {t.outcome}
                  </p>
                </div>
              </figcaption>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
