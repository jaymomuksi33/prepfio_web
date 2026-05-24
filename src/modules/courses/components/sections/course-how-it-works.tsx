import { ArrowRight, Sparkles } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import type { CourseHowItWorksStep } from '@/modules/courses/types';

interface CourseHowItWorksProps {
  readonly eyebrow?: string;
  /** H2 text. Renders alongside `headlineAccent` (if set) styled with `display-accent`. */
  readonly headline: string;
  readonly headlineAccent?: string;
  /** Optional text rendered after the accent. */
  readonly headlineSuffix?: string;
  readonly subline?: string;
  readonly steps: readonly CourseHowItWorksStep[];
  /**
   * Label for the inline CTA below the step list. The CTA itself always
   * triggers the same primary action (signup modal) — blueprint §4.
   */
  readonly ctaLabel?: string;
}

/**
 * Editorial 3-step "how it works" — blueprint Block 5.
 *
 * Layout rationale: a generic 3-column grid of cards is the AI-default and
 * reads as boilerplate. This section instead uses an alternating offset
 * "shelf" rhythm — each row pairs an oversized numeric character with the
 * step body, swapping sides every step. The number IS the editorial moment
 * per blueprint §4 ("one oversized typographic display per page"), printed
 * in `display-accent` colour so the accent reads as a journey marker.
 *
 * Mobile reverts to clean vertical stacks (the offsets only engage on `md:`
 * and up) so the typography doesn't fight short viewports.
 *
 * Connecting visual: a thin vertical accent rule on the inside edge of each
 * shelf, giving the steps the feel of a route on a map without resorting to
 * an SVG path.
 */
export function CourseHowItWorks({
  eyebrow = 'How it works',
  headline,
  headlineAccent,
  headlineSuffix,
  subline,
  steps,
  ctaLabel = 'Start step 1 — free practice test',
}: CourseHowItWorksProps) {
  if (steps.length === 0) return null;
  return (
    <section className="section section-tint relative isolate overflow-hidden">
      {/* Soft atmospheric backdrop — keeps the section distinct without competing with the typography. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60% 80% at 10% 0%, color-mix(in oklch, var(--accent-soft) 55%, transparent), transparent), radial-gradient(50% 70% at 90% 100%, color-mix(in oklch, var(--accent-soft) 40%, transparent), transparent)',
        }}
      />

      <div className="container space-y-14">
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

        <ol className="mx-auto max-w-5xl space-y-6 md:space-y-16">
          {steps.map((step, index) => (
            <StepShelf key={step.id} step={step} index={index} />
          ))}
        </ol>

        <div className="flex flex-col items-center gap-3">
          <SignupTrigger size="md" variant="primary">
            {ctaLabel}
            <ArrowRight size={14} />
          </SignupTrigger>
          <p className="inline-flex items-center gap-1.5 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
            <Sparkles size={11} aria-hidden="true" className="text-accent" />
            Free for 7 days · no credit card · no auto-bill
          </p>
        </div>
      </div>
    </section>
  );
}

interface StepShelfProps {
  readonly step: CourseHowItWorksStep;
  readonly index: number;
}

/**
 * Single step row. Alternates the side that the oversized number renders on
 * (even-index → left, odd-index → right). The number itself is wrapped in a
 * gradient-masked accent so it reads as a typographic statement rather than
 * a UI numeral.
 */
function StepShelf({ step, index }: StepShelfProps) {
  const isOdd = index % 2 === 1;
  const stepLabel = String(index + 1).padStart(2, '0');
  // Staggered reveal — first step ~immediate, subsequent steps fan in.
  const animationDelay = `${index * 90}ms`;

  return (
    <li
      className={cn(
        // Mobile: dense horizontal row (small numeral | body). Desktop: editorial shelf.
        'animate-in-up grid items-center gap-4 md:items-stretch md:gap-10',
        'grid-cols-[auto_1fr] md:grid-cols-[auto_1fr]',
        // On odd rows, flip the visual order so the number renders on the right.
        isOdd && 'md:[&>*:first-child]:order-2',
      )}
      style={{ animationDelay }}
    >
      {/* Numeric character — the editorial moment. */}
      <div
        className={cn(
          'relative flex shrink-0 items-center justify-center md:items-start md:min-w-[12rem]',
          // Mirror the inside-edge accent rule depending on which side the number sits on.
          isOdd
            ? 'md:border-r md:border-accent/25 md:pr-8 md:items-end md:justify-end'
            : 'md:border-l md:border-accent/25 md:pl-8',
        )}
      >
        <span
          aria-hidden="true"
          className="font-display text-[3.5rem] leading-none tracking-tighter text-accent/85 md:text-[9rem]"
          style={{
            // Subtle inner-gradient on the digits — keeps them feeling typographic, not flat.
            background:
              'linear-gradient(180deg, color-mix(in oklch, var(--accent) 95%, transparent), color-mix(in oklch, var(--accent) 55%, transparent))',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: 'transparent',
          }}
        >
          {stepLabel}
        </span>
      </div>

      {/* Step body */}
      <div className="flex flex-col justify-center gap-2.5 md:py-6">
        <p className="font-mono text-[0.75rem] uppercase tracking-[0.25em] text-accent">
          Step {stepLabel}
        </p>
        <h3 className="font-display text-2xl leading-tight tracking-tight md:text-3xl">
          {step.title}
        </h3>
        <p className="text-base leading-relaxed text-ink-soft">
          {step.description}
        </p>
        {step.meta ? (
          <p className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-foreground">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            {step.meta}
          </p>
        ) : null}
      </div>
    </li>
  );
}
