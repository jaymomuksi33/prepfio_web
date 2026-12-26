import { ArrowRight, Sparkles, ChevronRight } from 'lucide-react';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { cn } from '@/modules/core/lib/cn';
import type { CourseHowItWorksSection } from '@/modules/courses/types';

interface CourseHesiHowItWorksProps {
  readonly section: CourseHowItWorksSection;
}

type TileState = 'scan' | 'weak' | 'mastered';

/** 8 HESI subject labels rendered as the grid units in every stage. */
const SUBJECT_LABELS: readonly string[] = [
  'Math',
  'Reading',
  'Vocab',
  'Grammar',
  'Biology',
  'Chemistry',
  'A & P',
  'Physics',
] as const;

/**
 * State of every subject tile per step. Step 1 = all scanning;
 * step 2 = the science triad (Bio, Chem, A&P) flagged as weak;
 * step 3 = those same three flipped to mastered. This is the page's
 * visual mechanism — the reader sees the prep loop on a HESI-shaped
 * diagram, not just a numbered list.
 */
const TILE_STATES: readonly (readonly TileState[])[] = [
  ['scan', 'scan', 'scan', 'scan', 'scan', 'scan', 'scan', 'scan'],
  ['scan', 'scan', 'scan', 'scan', 'weak', 'weak', 'weak', 'scan'],
  ['scan', 'scan', 'scan', 'scan', 'mastered', 'mastered', 'mastered', 'scan'],
];

/**
 * HESI A2's bespoke "How it works" section.
 *
 * Visual concept: the 8-subject grid renders inside every step card.
 * Step 1 shows the grid in a scanning state, step 2 highlights the
 * three weak subjects in alert (warning) tone, step 3 flips those
 * same three to mastered (success) tone. The reader watches the
 * same eight tiles evolve across the three stages — the prep
 * mechanism is literally visualized, not described.
 *
 * Strongly distinct from the editorial alternating-shelf treatment
 * used by NCLEX-RN's `CourseHowItWorks`. Stages flow left-to-right
 * on desktop with chevron connectors; stack vertically on mobile
 * with the chevron rotated.
 */
export function CourseHesiHowItWorks({
  section,
}: CourseHesiHowItWorksProps) {
  const steps = section.steps;
  if (steps.length === 0) return null;

  return (
    <section className="section section-tint relative isolate overflow-hidden">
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
          <span className="eyebrow inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            HESI A2 · Mechanism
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

        {/* 3-stage flow. Vertical on mobile, horizontal on lg+. */}
        <ol className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
          {steps.map((step, index) => {
            const states = TILE_STATES[index] ?? TILE_STATES[0] ?? [];
            return (
              <FunnelStage
                key={step.id}
                step={step}
                index={index}
                total={steps.length}
                states={states}
                connector={index < steps.length - 1}
              />
            );
          })}
        </ol>

        <div className="flex flex-col items-center gap-3">
          <SignupTrigger size="md" variant="primary">
            {section.ctaLabel ?? 'Start the diagnostic — free'}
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

interface FunnelStageProps {
  readonly step: CourseHowItWorksSection['steps'][number];
  readonly index: number;
  readonly total: number;
  readonly states: readonly TileState[];
  readonly connector: boolean;
}

/**
 * Single funnel stage — step header + 8-tile subject grid with the
 * per-stage state colouring, then step body. Followed by an optional
 * chevron connector (lg+ only) pointing to the next stage.
 */
function FunnelStage({
  step,
  index,
  total,
  states,
  connector,
}: FunnelStageProps) {
  const stepLabel = String(index + 1).padStart(2, '0');
  const animationDelay = `${index * 110}ms`;

  return (
    <>
      <li
        className="animate-in-up flex h-full flex-col gap-5 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6 md:p-7"
        style={{ animationDelay }}
      >
        <header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-accent">
            Stage {stepLabel}
          </span>
          <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
            {stepLabel} / {String(total).padStart(2, '0')}
          </span>
        </header>

        {/* 8-tile subject grid — 4×2 — the page's mechanism diagram. */}
        <ul
          aria-label={`Subjects at stage ${stepLabel}`}
          className="grid grid-cols-4 gap-1.5"
        >
          {SUBJECT_LABELS.map((label, i) => (
            <SubjectMicroTile
              key={label}
              label={label}
              state={states[i] ?? 'scan'}
            />
          ))}
        </ul>

        <div className="space-y-2">
          <h3 className="font-display text-lg leading-tight tracking-tight md:text-xl">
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
        </div>
      </li>

      {connector ? (
        <li aria-hidden="true" className="grid place-items-center py-2 lg:py-0">
          <ChevronRight
            size={28}
            strokeWidth={2}
            className="rotate-90 text-accent/70 lg:rotate-0"
          />
        </li>
      ) : null}
    </>
  );
}

interface SubjectMicroTileProps {
  readonly label: string;
  readonly state: TileState;
}

/**
 * Single subject micro-tile. Three states encode the prep journey:
 * - scan: muted border, dim text — "we see it but haven't started"
 * - weak: warning tint — "diagnostic flagged this subject"
 * - mastered: success tint — "drilled and confirmed"
 */
function SubjectMicroTile({ label, state }: SubjectMicroTileProps) {
  const stateClass =
    state === 'mastered'
      ? 'border-success/50 bg-success/15 text-success-text'
      : state === 'weak'
        ? 'border-warning/50 bg-warning/15 text-warning-text'
        : 'border-border bg-bg-tint/30 text-muted-foreground';

  return (
    <li
      className={cn(
        'flex items-center justify-center rounded-lg border px-1.5 py-2 font-mono text-[0.6rem] uppercase tracking-widest transition-colors',
        stateClass,
      )}
    >
      {label}
    </li>
  );
}
