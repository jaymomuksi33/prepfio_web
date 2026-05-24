import {
  ArrowRight,
  Sparkles,
  Brain,
  Eye,
  GitBranch,
  Lightbulb,
  Activity,
  CheckCircle2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import type { CourseHowItWorksSection } from '@/modules/courses/types';

interface CourseNclexHowItWorksProps {
  readonly section: CourseHowItWorksSection;
  /**
   * Exam-family label rendered in the section eyebrow. Defaults to
   * 'NCLEX-RN'. Pass 'NCLEX-PN' on PN pages and 'NCLEX' on the hub.
   */
  readonly examLabel?: string;
}

interface CjmmOperation {
  readonly label: string;
  readonly icon: LucideIcon;
}

/**
 * CJMM (Clinical Judgment Measurement Model) is the 6-operation
 * cognitive model the NCLEX scores against. Mapping the 3 prep steps
 * onto CJMM pairs makes the prep mechanism mirror the exam mechanism
 * — the same cognitive operations the candidate will execute on test
 * day. Each stage carries two CJMM operations rendered as chips.
 */
const STAGE_OPERATIONS: readonly (readonly CjmmOperation[])[] = [
  [
    { label: 'Recognize cues', icon: Eye },
    { label: 'Analyze cues', icon: Brain },
  ],
  [
    { label: 'Prioritize hypotheses', icon: GitBranch },
    { label: 'Generate solutions', icon: Lightbulb },
  ],
  [
    { label: 'Take action', icon: Activity },
    { label: 'Evaluate outcomes', icon: CheckCircle2 },
  ],
];

const STAGE_TITLES: readonly string[] = [
  'Recognition phase',
  'Decision phase',
  'Action phase',
];

/**
 * NCLEX-RN's bespoke "How it works" section.
 *
 * Visual concept: a vertical clinical-judgment pathway. The three
 * prep stages are mapped onto the six-operation CJMM model — the
 * same cognitive framework NGN questions score against — so the prep
 * mechanism mirrors the exam mechanism. Each stage is a node on a
 * vertical reasoning path with a numbered circular marker on the
 * left, a stage code at the top, the two CJMM cognitive operations
 * rendered as chips, the step title, and the description.
 *
 * Strongly distinct from HESI's subject-funnel grid and TEAS's
 * admission-tracker horizontal flow. Same data shape; bespoke
 * rendering tied to a real NCLEX artifact.
 */
export function CourseNclexHowItWorks({
  section,
  examLabel = 'NCLEX-RN',
}: CourseNclexHowItWorksProps) {
  const steps = section.steps;
  if (steps.length === 0) return null;
  const eyebrowText = section.eyebrow ?? `${examLabel} · CJMM pathway`;

  return (
    <section className="section section-tint relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(55% 70% at 0% 30%, color-mix(in oklch, var(--accent-soft) 55%, transparent), transparent), radial-gradient(50% 60% at 100% 70%, color-mix(in oklch, var(--accent-soft) 40%, transparent), transparent)',
        }}
      />

      <div className="container space-y-14">
        <header className="space-y-3 text-center">
          <span className="eyebrow inline-flex items-center gap-2">
            <Brain size={11} aria-hidden="true" className="text-accent" />
            {eyebrowText}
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
          <p className="lead mx-auto text-center max-w-2xl">
            Three stages mapped to the six CJMM cognitive operations —
            the same model NGN questions score against. Your prep
            rehearses the exam, not just the content.
          </p>
        </header>

        {/* Vertical clinical-pathway flow. */}
        <ol className="mx-auto max-w-3xl">
          {steps.map((step, index) => {
            const operations =
              STAGE_OPERATIONS[index] ?? STAGE_OPERATIONS[0] ?? [];
            const stageTitle = STAGE_TITLES[index] ?? STAGE_TITLES[0] ?? '';
            return (
              <PathwayNode
                key={step.id}
                step={step}
                index={index}
                total={steps.length}
                operations={operations}
                stageTitle={stageTitle}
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
            Free for 7 days · 50 NGN-aligned questions · no credit card
          </p>
        </div>
      </div>
    </section>
  );
}

interface PathwayNodeProps {
  readonly step: CourseHowItWorksSection['steps'][number];
  readonly index: number;
  readonly total: number;
  readonly operations: readonly CjmmOperation[];
  readonly stageTitle: string;
}

/**
 * Single CJMM pathway node. The left rail carries the numbered marker
 * and the connecting vertical line; the right column holds the stage
 * code, the two CJMM operation chips, the step title, the description,
 * and the meta tag.
 */
function PathwayNode({
  step,
  index,
  total,
  operations,
  stageTitle,
}: PathwayNodeProps) {
  const stepNumber = String(index + 1).padStart(2, '0');
  const isLast = index === total - 1;
  const animationDelay = `${index * 110}ms`;

  return (
    <li
      className="relative grid animate-in-up grid-cols-[auto_1fr] gap-4 pb-10 last:pb-0 sm:gap-7 sm:pb-12"
      style={{ animationDelay }}
    >
      {/* Left rail — numbered node + connecting line to the next node. */}
      <div className="flex flex-col items-center">
        <span
          aria-hidden="true"
          className="relative z-10 grid h-12 w-12 place-items-center rounded-full border-2 border-accent bg-card shadow-sm"
        >
          <span className="font-display text-base tracking-tight text-accent">
            {stepNumber}
          </span>
          {/* Outer halo. */}
          <span
            aria-hidden="true"
            className="absolute -inset-2 rounded-full bg-accent/15 blur-md"
          />
        </span>
        {!isLast ? (
          <span
            aria-hidden="true"
            className="mt-1 w-px flex-1 bg-gradient-to-b from-accent/60 to-accent/10"
          />
        ) : null}
      </div>

      {/* Right column — content card. */}
      <article className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6 md:p-7">
        {/* Stage code strip. */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-accent">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            CJMM · Stage {stepNumber}
          </span>
          <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
            {stageTitle}
          </span>
        </div>

        {/* CJMM operation chips — the two cognitive operations for this stage. */}
        <ul className="mt-4 flex flex-wrap gap-2">
          {operations.map((op) => (
            <li key={op.label}>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft/40 px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-widest text-accent">
                <op.icon size={11} strokeWidth={2.4} aria-hidden="true" />
                {op.label}
              </span>
            </li>
          ))}
        </ul>

        {/* Step title + description. */}
        <div className="mt-5 space-y-2.5">
          <h3 className="font-display text-xl leading-tight tracking-tight text-foreground md:text-2xl">
            {step.title}
          </h3>
          <p className="text-sm leading-relaxed text-ink-soft">
            {step.description}
          </p>
        </div>

        {step.meta ? (
          <p className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-bg-tint/40 px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-widest text-foreground">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            {step.meta}
          </p>
        ) : null}
      </article>
    </li>
  );
}
