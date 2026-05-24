import { ArrowRight, Sparkles, Check, CircleDot } from 'lucide-react';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import type { CourseHowItWorksSection } from '@/modules/courses/types';

interface CourseTeasHowItWorksProps {
  readonly section: CourseHowItWorksSection;
}

/**
 * Status labels per stage — modeled on a real admissions-portal status
 * tracker. The first stage is "received" (admission file opens), the
 * second is "matched" (program decision), the third is "ready" (cleared
 * for the real exam). The visitor reads the page like a status board.
 */
const STAGE_STATUS: readonly { readonly code: string; readonly label: string }[] =
  [
    { code: 'A-01', label: 'Diagnostic Received' },
    { code: 'A-02', label: 'Plan Matched' },
    { code: 'A-03', label: 'Admission Ready' },
  ];

/**
 * TEAS 7's bespoke "How it works" section.
 *
 * Visual concept: 3 stages laid out as an admissions-portal status
 * tracker. Each stage is a numbered stop on a horizontal path,
 * showing a status code (A-01 / A-02 / A-03), status label
 * (Diagnostic Received / Plan Matched / Admission Ready), step
 * title, description, and a checkmark/active indicator. A thin
 * dashed path with a midpoint dot connects each pair of stages,
 * giving the section the feel of a transit map between admission
 * milestones.
 *
 * Strongly distinct from HESI's subject-funnel grid treatment. Same
 * data shape; bespoke rendering.
 */
export function CourseTeasHowItWorks({
  section,
}: CourseTeasHowItWorksProps) {
  const steps = section.steps;
  if (steps.length === 0) return null;

  return (
    <section className="section section-tint relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(55% 70% at 50% 0%, color-mix(in oklch, var(--accent-soft) 50%, transparent), transparent), radial-gradient(50% 60% at 50% 100%, color-mix(in oklch, var(--accent-soft) 35%, transparent), transparent)',
        }}
      />

      <div className="container space-y-14">
        <header className="space-y-3 text-center">
          <span className="eyebrow inline-flex items-center gap-2">
            <CircleDot size={11} aria-hidden="true" className="text-accent" />
            TEAS 7 · Admission tracker
          </span>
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

        {/* Status-tracker flow. Vertical on mobile, horizontal on lg+. */}
        <ol className="mx-auto grid max-w-6xl gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch lg:gap-4">
          {steps.map((step, index) => {
            const status = STAGE_STATUS[index] ?? STAGE_STATUS[0];
            return (
              <StageStop
                key={step.id}
                step={step}
                index={index}
                statusCode={status?.code ?? ''}
                statusLabel={status?.label ?? ''}
                showConnector={index < steps.length - 1}
                isFirst={index === 0}
              />
            );
          })}
        </ol>

        <div className="flex flex-col items-center gap-3">
          <SignupTrigger size="md" variant="primary">
            {section.ctaLabel ?? 'Open my admission file — free'}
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

interface StageStopProps {
  readonly step: CourseHowItWorksSection['steps'][number];
  readonly index: number;
  readonly statusCode: string;
  readonly statusLabel: string;
  readonly showConnector: boolean;
  readonly isFirst: boolean;
}

/**
 * Single status-tracker stop. The leading numeric badge sits inside the
 * card's top edge (half-overlapping the border) like a station marker;
 * the status code + label sit just below; then the step body. The
 * "Active" pill at the bottom of the first stop signals "this is where
 * you start." The horizontal connector lives in its own grid cell on
 * desktop; on mobile it stacks as a vertical line between cards.
 */
function StageStop({
  step,
  index,
  statusCode,
  statusLabel,
  showConnector,
  isFirst,
}: StageStopProps) {
  const stepNumber = String(index + 1).padStart(2, '0');
  const animationDelay = `${index * 110}ms`;

  return (
    <>
      <li
        className="relative animate-in-up rounded-3xl border border-accent/30 bg-card p-5 pt-9 shadow-sm sm:p-6 sm:pt-9 md:p-7 md:pt-10"
        style={{ animationDelay }}
      >
        {/* Half-overlapping station marker — sits over the top border. */}
        <span
          aria-hidden="true"
          className="absolute -top-5 left-6 grid h-10 w-10 place-items-center rounded-full border-2 border-accent bg-background font-display text-base tracking-tight text-accent shadow-sm"
        >
          {stepNumber}
        </span>

        <div className="flex flex-col gap-4">
          {/* Status meta — code + label. */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-accent">
              {statusCode}
            </span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent/60" />
            <span className="font-mono text-[0.65rem] uppercase tracking-widest text-foreground">
              {statusLabel}
            </span>
          </div>

          <h3 className="font-display text-xl leading-tight tracking-tight md:text-2xl">
            {step.title}
          </h3>
          <p className="text-sm leading-relaxed text-ink-soft">
            {step.description}
          </p>
          {step.meta ? (
            <p className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-bg-tint/40 px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-widest text-foreground">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {step.meta}
            </p>
          ) : null}

          {/* Active indicator only on the first stop. */}
          {isFirst ? (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/50 bg-accent text-background px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-widest">
              <Check size={11} aria-hidden="true" strokeWidth={3} />
              Active · start here
            </span>
          ) : null}
        </div>
      </li>

      {showConnector ? (
        <li
          aria-hidden="true"
          className="relative grid place-items-center py-3 lg:py-0"
        >
          {/* Horizontal dashed line on lg+; vertical on mobile. */}
          <span
            aria-hidden="true"
            className="block h-px w-12 border-t border-dashed border-accent/60 lg:w-full"
          />
          <span
            aria-hidden="true"
            className="absolute h-px w-8 border-t border-dashed border-accent/60 rotate-90 lg:hidden"
          />
          <CircleDot
            size={14}
            aria-hidden="true"
            className="absolute text-accent"
          />
        </li>
      ) : null}
    </>
  );
}
