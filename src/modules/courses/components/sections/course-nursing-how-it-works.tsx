import {
  ArrowRight,
  Sparkles,
  Stethoscope,
  ClipboardCheck,
  HeartPulse,
  Activity,
  CheckCircle2,
  Brain,
  BookOpen,
  Timer,
  Compass,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import type { CourseHowItWorksSection } from '@/modules/courses/types';

interface RotationMeta {
  readonly code: string;
  readonly rotationName: string;
  readonly competencies: readonly { readonly label: string; readonly icon: LucideIcon }[];
}

/**
 * The three "rotations" map the prep journey onto the clinical-rotation
 * structure that nursing students already live by. Foundation =
 * diagnostic + assessment of where you stand. Specialty = the targeted
 * plan for your weak subjects. Mastery = daily drill + retention.
 *
 * Each rotation surfaces 3 competencies — verbs nursing students
 * recognize from their syllabi — rendered as chips on the rotation card.
 */
const ROTATIONS: readonly RotationMeta[] = [
  {
    code: 'NS-R01',
    rotationName: 'Foundation rotation',
    competencies: [
      { label: 'Assessment', icon: Stethoscope },
      { label: 'Subject mapping', icon: BookOpen },
      { label: 'Baseline diagnostics', icon: ClipboardCheck },
    ],
  },
  {
    code: 'NS-R02',
    rotationName: 'Specialty rotation',
    competencies: [
      { label: 'Targeted study', icon: Compass },
      { label: 'Time management', icon: Timer },
      { label: 'Concept fluency', icon: Brain },
    ],
  },
  {
    code: 'NS-R03',
    rotationName: 'Mastery rotation',
    competencies: [
      { label: 'Spaced retention', icon: Activity },
      { label: 'Clinical application', icon: HeartPulse },
      { label: 'Outcome evaluation', icon: CheckCircle2 },
    ],
  },
];

interface CourseNursingHowItWorksProps {
  readonly section: CourseHowItWorksSection;
}

/**
 * Nursing-School's bespoke "How it works" section.
 *
 * Visual concept: three prep stages mapped onto clinical rotations —
 * Foundation / Specialty / Mastery — the rotation structure nursing
 * students already live by. Each rotation card has a "patient
 * wristband" top stripe (rotation code), the rotation name, the step
 * body, and a strip of clinical-style competency chips at the bottom
 * (Assessment / Subject mapping / Targeted study / Time management
 * / Spaced retention / Clinical application).
 *
 * Horizontal flow on lg+ with chevron connectors between rotations
 * mimicking the rotation-handoff path in a clinical schedule. Stacks
 * vertically on mobile.
 *
 * Strongly distinct from NCLEX-RN's CJMM vertical pathway and HESI's
 * subject-funnel grid. Same data shape; bespoke rendering.
 */
export function CourseNursingHowItWorks({
  section,
}: CourseNursingHowItWorksProps) {
  const steps = section.steps;
  if (steps.length === 0) return null;

  return (
    <section className="section section-tint relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(55% 70% at 50% 0%, color-mix(in oklch, var(--accent-soft) 50%, transparent), transparent), radial-gradient(45% 60% at 50% 100%, color-mix(in oklch, var(--accent-soft) 35%, transparent), transparent)',
        }}
      />

      <div className="container space-y-14">
        <header className="space-y-3 text-center">
          <span className="eyebrow inline-flex items-center gap-2">
            <Stethoscope size={11} aria-hidden="true" className="text-accent" />
            Nursing School · Rotation system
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

        {/* Rotation flow — horizontal on lg+, vertical on mobile. */}
        <ol className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
          {steps.map((step, index) => {
            const rotation = ROTATIONS[index] ?? ROTATIONS[0];
            return (
              <RotationCard
                key={step.id}
                step={step}
                index={index}
                rotationCode={rotation?.code ?? ''}
                rotationName={rotation?.rotationName ?? ''}
                competencies={rotation?.competencies ?? []}
                showConnector={index < steps.length - 1}
              />
            );
          })}
        </ol>

        <div className="flex flex-col items-center gap-3">
          <SignupTrigger size="md" variant="primary">
            {section.ctaLabel ?? 'Start the term-readiness diagnostic — free'}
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

interface RotationCardProps {
  readonly step: CourseHowItWorksSection['steps'][number];
  readonly index: number;
  readonly rotationCode: string;
  readonly rotationName: string;
  readonly competencies: readonly {
    readonly label: string;
    readonly icon: LucideIcon;
  }[];
  readonly showConnector: boolean;
}

/**
 * Single rotation card. Three structural beats:
 * 1. Patient-wristband top stripe (rotation code + rotation number)
 * 2. Body (rotation name + step title + step description + meta)
 * 3. Competency-chip strip at the bottom
 */
function RotationCard({
  step,
  index,
  rotationCode,
  rotationName,
  competencies,
  showConnector,
}: RotationCardProps) {
  const stepNumber = String(index + 1).padStart(2, '0');
  const animationDelay = `${index * 110}ms`;

  return (
    <>
      <li
        className="animate-in-up overflow-hidden rounded-3xl border border-border bg-card shadow-sm"
        style={{ animationDelay }}
      >
        {/* Wristband top stripe — rotation code + step number. */}
        <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-accent/30 bg-accent text-background px-4 py-2.5 sm:px-5">
          <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.25em]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-background/80 animate-pulse"
            />
            {rotationCode}
          </span>
          <span className="font-mono text-[0.65rem] uppercase tracking-widest">
            Rotation · {stepNumber}
          </span>
        </header>

        <div className="flex flex-col gap-4 p-5 sm:p-6 md:p-7">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-accent">
            {rotationName}
          </p>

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

          {/* Competency chips. */}
          <div className="mt-auto pt-3 border-t border-dashed border-border/70">
            <p className="mb-2 font-mono text-[0.6rem] uppercase tracking-[0.25em] text-muted-foreground">
              Competencies acquired
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {competencies.map((comp) => (
                <li key={comp.label}>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft/40 px-2 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-accent">
                    <comp.icon
                      size={10}
                      strokeWidth={2.4}
                      aria-hidden="true"
                    />
                    {comp.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </li>

      {showConnector ? (
        <li
          aria-hidden="true"
          className="grid place-items-center py-2 lg:py-0"
        >
          {/* Rotation-handoff connector. */}
          <span className="hidden lg:block">
            <ArrowRight
              size={28}
              strokeWidth={2}
              className="text-accent/70"
              aria-hidden="true"
            />
          </span>
          <span className="block lg:hidden">
            <ArrowRight
              size={24}
              strokeWidth={2}
              className="rotate-90 text-accent/70"
              aria-hidden="true"
            />
          </span>
        </li>
      ) : null}
    </>
  );
}
