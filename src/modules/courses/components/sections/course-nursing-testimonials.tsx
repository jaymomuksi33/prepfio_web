import { Star, ClipboardCheck, Quote } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/modules/core/components/ui/avatar';
import { getInitials } from '@/modules/testimonials/lib/initials';
import type { CourseTestimonialsBlock } from '@/modules/courses/types';

interface CourseNursingTestimonialsProps {
  readonly section: CourseTestimonialsBlock;
}

/**
 * Nursing-School's bespoke "Testimonials" section.
 *
 * Visual concept: each testimonial is rendered as a clinical rotation
 * evaluation report — the formal document a preceptor fills out at
 * the end of each clinical rotation for a nursing student. Carries
 * the institutional header (ROTATION EVALUATION · CR-2026-001),
 * student identity block, structured fields (PROGRAM / OUTCOME +
 * COMPETENCY / PRECEPTOR COMMENTS), a star rating row, and a
 * "Signed · RN-Faculty · 2026" signature footer.
 *
 * Visually distinct from the generic CourseTestimonials (which uses
 * simple-card avatars + quotes). The evaluation-report metaphor ties
 * to nursing-school's identity — the student reads testimonials in
 * the format of the evaluations they receive every rotation.
 */
export function CourseNursingTestimonials({
  section,
}: CourseNursingTestimonialsProps) {
  const testimonials = section.testimonials;
  if (testimonials.length === 0) return null;

  return (
    <section className="section relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(45% 55% at 100% 0%, color-mix(in oklch, var(--accent-soft) 45%, transparent), transparent), radial-gradient(50% 60% at 0% 100%, color-mix(in oklch, var(--accent-soft) 35%, transparent), transparent)',
        }}
      />

      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          {section.eyebrow ? (
            <span className="eyebrow inline-flex items-center gap-2">
              <ClipboardCheck
                size={11}
                aria-hidden="true"
                className="text-accent"
              />
              {section.eyebrow}
            </span>
          ) : null}
          <h2 className="display-h2 mx-auto max-w-3xl">
            {section.headline}
            {section.headlineAccent ? (
              <>
                {' '}
                <span className="display-accent">{section.headlineAccent}</span>
              </>
            ) : null}
            {section.headlineSuffix ? <> {section.headlineSuffix}</> : null}
          </h2>
          {section.subline ? (
            <p className="lead mx-auto text-center max-w-2xl">
              {section.subline}
            </p>
          ) : null}
        </header>

        <ul className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, index) => (
            <li key={t.id}>
              <EvaluationReport testimonial={t} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface EvaluationReportProps {
  readonly testimonial: CourseTestimonialsBlock['testimonials'][number];
  readonly index: number;
}

/**
 * Single rotation-evaluation report. Five structural beats stacked
 * top-to-bottom: institutional header (eval code + avatar identity),
 * PROGRAM field, OUTCOME / COMPETENCY field, PRECEPTOR COMMENTS field
 * (the quote), and the rating + signature footer.
 */
function EvaluationReport({ testimonial: t, index }: EvaluationReportProps) {
  const evalCode = `CR-2026-${String(index + 1).padStart(3, '0')}`;
  const rating = t.rating;

  return (
    <article className="group relative flex h-full animate-in-up flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-colors hover:border-accent/50">
      {/* Subtle clinical-form ruled-line backdrop. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-20 bottom-14 -z-10 opacity-[0.05]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, var(--foreground) 0px, var(--foreground) 1px, transparent 1px, transparent 28px)',
        }}
      />

      {/* Institutional eval-code header. */}
      <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-accent/25 bg-accent-soft/30 px-4 py-3 sm:px-5">
        <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-accent">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          Rotation eval
        </span>
        <span className="font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
          {evalCode}
        </span>
      </header>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        {/* Student identity strip — avatar + name. */}
        <header className="flex items-center gap-3">
          <Avatar className="h-11 w-11 shrink-0 border border-accent/30 bg-accent-soft text-accent">
            <AvatarFallback className="font-display tracking-tight text-accent">
              {getInitials(t.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate font-display text-base leading-tight tracking-tight text-foreground">
              {t.name}
            </p>
            <p className="truncate font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
              Student · file open
            </p>
          </div>
        </header>

        {/* PROGRAM field. */}
        <EvalField label="Program">
          <p className="text-sm leading-relaxed text-foreground">{t.role}</p>
        </EvalField>

        {/* OUTCOME / COMPETENCY field. */}
        <EvalField label="Outcome · competency">
          <p className="font-display text-sm leading-tight tracking-tight text-accent">
            {t.outcome}
          </p>
        </EvalField>

        {/* PRECEPTOR COMMENTS field — the quote. */}
        <EvalField label="Preceptor comments">
          <blockquote className="flex gap-2 text-sm leading-relaxed text-foreground">
            <Quote
              size={12}
              aria-hidden="true"
              className="mt-1 shrink-0 text-accent"
            />
            <span>&ldquo;{t.quote}&rdquo;</span>
          </blockquote>
        </EvalField>

        {/* Rating footer. The prior "Signed · RN-Faculty · 2026" signature was
            removed: these are self-reported student reviews, and a faculty
            sign-off claim implied a clinical-verification process that does not
            exist (false-verification risk on a YMYL page). */}
        <footer className="mt-auto flex items-center justify-between gap-3 border-t border-dashed border-border/70 pt-3">
          <div className="space-y-1">
            <p className="font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
              Rating
            </p>
            {rating !== undefined ? (
              <div
                className="flex gap-0.5"
                role="img"
                aria-label={`${rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={11}
                    aria-hidden="true"
                    className={
                      i < rating
                        ? 'fill-accent text-accent'
                        : 'fill-border/30 text-border/30'
                    }
                  />
                ))}
              </div>
            ) : (
              <p className="font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
                —
              </p>
            )}
          </div>
          <p className="font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
            Student review
          </p>
        </footer>
      </div>
    </article>
  );
}

interface EvalFieldProps {
  readonly label: string;
  readonly children: React.ReactNode;
}

/** Labeled evaluation-field row — mono tick + uppercase label + body. */
function EvalField({ label, children }: EvalFieldProps) {
  return (
    <div className="space-y-1.5">
      <p className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.25em] text-muted-foreground">
        <span aria-hidden="true" className="inline-block h-px w-3 bg-accent/70" />
        ▾ {label}
      </p>
      {children}
    </div>
  );
}
