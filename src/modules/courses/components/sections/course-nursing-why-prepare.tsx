import {
  Target,
  Clock,
  ShieldCheck,
  Sparkles,
  Brain,
  Compass,
  ClipboardList,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type {
  CourseWhyChooseIcon,
  CourseWhyChooseSection,
} from '@/modules/courses/types';

const ICONS: Record<CourseWhyChooseIcon, LucideIcon> = {
  target: Target,
  clock: Clock,
  shield: ShieldCheck,
  sparkles: Sparkles,
  brain: Brain,
  compass: Compass,
};

type CarePlanPriority = 'critical' | 'high' | 'moderate';

/**
 * Per-icon nursing-care-plan classification. The `assessment` line is
 * the implied gap or pain — what a nursing diagnosis would identify as
 * the problem. The `priority` matches the clinical-priority labels
 * used on real care plans (Critical / High / Moderate). Both are
 * derived from the icon family rather than carried in data — the data
 * type stays portable across exam pages.
 */
const CARE_META: Record<
  CourseWhyChooseIcon,
  { readonly assessment: string; readonly priority: CarePlanPriority }
> = {
  target: { assessment: 'Course-coverage gap identified', priority: 'high' },
  clock: { assessment: 'Time-to-improvement gap identified', priority: 'moderate' },
  shield: { assessment: 'Content-authority gap identified', priority: 'high' },
  brain: { assessment: 'Exam-readiness gap identified', priority: 'critical' },
  sparkles: { assessment: 'Value gap identified', priority: 'moderate' },
  compass: { assessment: 'Direction gap identified', priority: 'moderate' },
};

const PRIORITY_STYLE: Record<
  CarePlanPriority,
  { readonly label: string; readonly tone: string }
> = {
  critical: {
    label: 'Priority · Critical',
    tone: 'border-destructive/50 bg-destructive/15 text-destructive',
  },
  high: {
    label: 'Priority · High',
    tone: 'border-warning/50 bg-warning/15 text-warning-text',
  },
  moderate: {
    label: 'Priority · Moderate',
    tone: 'border-accent/50 bg-accent-soft/40 text-accent',
  },
};

interface CourseNursingWhyPrepareProps {
  readonly section: CourseWhyChooseSection;
}

/**
 * Nursing-School's bespoke "Why prepare" section.
 *
 * Visual concept: each benefit is rendered as a nursing care-plan
 * card — the document nursing students learn to write daily. Each
 * card has the institutional header (CARE PLAN · 01), a clinical-
 * priority badge (Critical / High / Moderate), and three structured
 * fields modeled on a real care plan:
 *
 * - ASSESSMENT (the identified gap)
 * - INTERVENTION (the benefit outcome — what PrepFio does)
 * - EXPECTED OUTCOME (the explainer — what the student gets)
 *
 * Plus a signature footer mimicking the "Signed · RN-faculty" footer
 * on real care plans. The visual vocabulary commits to nursing-
 * school's identity — the student reads a benefit page that mirrors
 * the format they're already filling out in clinical.
 */
export function CourseNursingWhyPrepare({
  section,
}: CourseNursingWhyPrepareProps) {
  const total = section.benefits.length;
  return (
    <section className="section relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(50% 60% at 0% 100%, color-mix(in oklch, var(--accent-soft) 50%, transparent), transparent), radial-gradient(45% 55% at 100% 0%, color-mix(in oklch, var(--accent-soft) 40%, transparent), transparent)',
        }}
      />

      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow inline-flex items-center gap-2">
            <ClipboardList
              size={11}
              aria-hidden="true"
              className="text-accent"
            />
            Nursing School · Why prepare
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

        <ul className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 sm:gap-5">
          {section.benefits.map((benefit, index) => (
            <li key={benefit.id}>
              <CarePlanCard
                benefit={benefit}
                index={index}
                total={total}
                Icon={ICONS[benefit.icon]}
                assessment={CARE_META[benefit.icon].assessment}
                priority={CARE_META[benefit.icon].priority}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface CarePlanCardProps {
  readonly benefit: CourseWhyChooseSection['benefits'][number];
  readonly index: number;
  readonly total: number;
  readonly Icon: LucideIcon;
  readonly assessment: string;
  readonly priority: CarePlanPriority;
}

/**
 * Single nursing care-plan card. Institutional header bar carries the
 * care-plan number and priority badge; the three structured fields
 * fill the body; a signature footer ties off the document with a
 * "Signed · RN-faculty · Reviewed" line.
 */
function CarePlanCard({
  benefit,
  index,
  total,
  Icon,
  assessment,
  priority,
}: CarePlanCardProps) {
  const planNumber = String(index + 1).padStart(2, '0');
  const totalCount = String(total).padStart(2, '0');
  const priorityClass = PRIORITY_STYLE[priority];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-colors hover:border-accent/50">
      {/* Subtle clinical-form ruled-line backdrop. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, var(--foreground) 0px, var(--foreground) 1px, transparent 1px, transparent 28px)',
        }}
      />

      {/* Institutional header bar. */}
      <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-b border-border bg-bg-tint/40 px-4 py-3 sm:px-5">
        <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-accent">
          <Icon size={11} strokeWidth={2.4} aria-hidden="true" />
          Care plan · {planNumber}
          <span className="opacity-60"> / {totalCount}</span>
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-widest ${priorityClass.tone}`}
        >
          {priorityClass.label}
        </span>
      </header>

      <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
        {/* ASSESSMENT field — derived from icon family. */}
        <CarePlanField label="Assessment">
          <p className="text-sm leading-relaxed text-ink-soft">{assessment}</p>
        </CarePlanField>

        {/* INTERVENTION field — the benefit outcome (what PrepFio does). */}
        <CarePlanField label="Intervention">
          <h3 className="font-display text-lg leading-tight tracking-tight text-foreground md:text-xl">
            {benefit.outcome}
          </h3>
        </CarePlanField>

        {/* EXPECTED OUTCOME field — the explainer (what the student gets). */}
        <CarePlanField label="Expected outcome">
          <p className="text-sm leading-relaxed text-foreground">
            {benefit.explainer}
          </p>
        </CarePlanField>

        {/* Signature footer. */}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-dashed border-border/70 pt-4">
          <span className="font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
            Signed · RN-faculty
          </span>
          <span className="font-mono text-[0.6rem] uppercase tracking-widest text-accent">
            · Reviewed
          </span>
        </div>
      </div>
    </article>
  );
}

interface CarePlanFieldProps {
  readonly label: string;
  readonly children: React.ReactNode;
}

/** Single care-plan field row — mono label tick + body content. */
function CarePlanField({ label, children }: CarePlanFieldProps) {
  return (
    <div className="space-y-1.5">
      <p className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.25em] text-muted-foreground">
        <span aria-hidden="true" className="inline-block h-px w-3 bg-accent/70" />
        {label}
      </p>
      {children}
    </div>
  );
}
