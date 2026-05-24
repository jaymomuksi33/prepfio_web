import {
  GraduationCap,
  Repeat,
  Globe,
  Clock,
  Briefcase,
  Heart,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  Stethoscope,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type {
  CourseWhoFor,
  CourseWhoForIcon,
  CourseWhoForPersona,
} from '@/modules/courses/types';

const ICONS: Record<CourseWhoForIcon, LucideIcon> = {
  graduate: GraduationCap,
  repeat: Repeat,
  globe: Globe,
  clock: Clock,
  briefcase: Briefcase,
  heart: Heart,
  shield: ShieldCheck,
  sparkles: Sparkles,
};

/**
 * Per-persona clinical-shift assignment metadata. The `shiftHours`,
 * `unitCode`, and `acuity` are stylistic — they translate the abstract
 * persona into the visual vocabulary of a real nursing-school shift
 * assignment sheet (the daily handout students get telling them which
 * unit / patient / acuity level they're covering).
 */
const SHIFT_META: Record<
  CourseWhoForIcon,
  {
    readonly shiftHours: string;
    readonly unitCode: string;
    readonly acuity: string;
  }
> = {
  graduate: {
    shiftHours: '0700 – 1900',
    unitCode: 'FOUNDATIONS · 4-WEST',
    acuity: 'Acuity · Stable · New admit',
  },
  repeat: {
    shiftHours: '0700 – 1900',
    unitCode: 'REMEDIATION · 5-NORTH',
    acuity: 'Acuity · High · Second attempt',
  },
  globe: {
    shiftHours: '0700 – 1900',
    unitCode: 'BRIDGE · INTERNATIONAL',
    acuity: 'Acuity · Stable · Re-credentialing',
  },
  clock: {
    shiftHours: '0700 – 2300',
    unitCode: 'ACCELERATED · 3-SOUTH',
    acuity: 'Acuity · Stable · Time-pressured',
  },
  briefcase: {
    shiftHours: 'Mixed shifts',
    unitCode: 'WORKING · FLEX',
    acuity: 'Acuity · Stable · Employed',
  },
  heart: {
    shiftHours: '0700 – 1900',
    unitCode: 'CARE-TRACK · 2-EAST',
    acuity: 'Acuity · Stable',
  },
  shield: {
    shiftHours: '0700 – 1900',
    unitCode: 'STANDARD · 4-WEST',
    acuity: 'Acuity · Stable',
  },
  sparkles: {
    shiftHours: '0700 – 1900',
    unitCode: 'OPEN · 4-WEST',
    acuity: 'Acuity · Stable',
  },
};

interface CourseNursingWhoForProps {
  readonly whoFor: CourseWhoFor;
}

/**
 * Nursing-School's bespoke "Who is this for?" section.
 *
 * Visual concept: each persona is rendered as a clinical-shift
 * assignment sheet — the daily handout nursing students receive
 * telling them which unit, which patient, and what acuity level
 * they're covering. The "STUDENT ASSIGNMENT · 01" header carries
 * the shift hours; the body shows unit code (FOUNDATIONS · 4-WEST /
 * REMEDIATION · 5-NORTH / ACCELERATED · 3-SOUTH), persona identity,
 * ROTATION + RECOMMENDED PLAN fields, and a "vitals" indicator
 * strip at the bottom signaling assignment stability.
 *
 * The shift-assignment metaphor matches nursing-school's identity —
 * the visitor reads each persona on a card that mirrors the format
 * they'll see every clinical day for the next 2–4 years.
 * Distinct from HESI's clinical-study-profile (more academic),
 * TEAS's academic-transcript, and NCLEX's Pearson VUE dossier.
 */
export function CourseNursingWhoFor({ whoFor }: CourseNursingWhoForProps) {
  return (
    <section className="section relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(40% 50% at 100% 0%, color-mix(in oklch, var(--accent-soft) 50%, transparent), transparent), radial-gradient(45% 55% at 0% 100%, color-mix(in oklch, var(--accent-soft) 35%, transparent), transparent)',
        }}
      />

      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          {whoFor.eyebrow ? (
            <span className="eyebrow inline-flex items-center gap-2">
              <Stethoscope
                size={11}
                aria-hidden="true"
                className="text-accent"
              />
              {whoFor.eyebrow}
            </span>
          ) : null}
          <h2 className="display-h2 mx-auto max-w-3xl">
            {whoFor.headline}
            {whoFor.headlineAccent ? (
              <>
                {' '}
                <span className="display-accent">{whoFor.headlineAccent}</span>
              </>
            ) : null}
          </h2>
          {whoFor.subline ? (
            <p className="lead mx-auto text-center max-w-2xl">
              {whoFor.subline}
            </p>
          ) : null}
        </header>

        <ul className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
          {whoFor.personas.map((persona, index) => (
            <li key={persona.id}>
              <AssignmentSheet persona={persona} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface AssignmentSheetProps {
  readonly persona: CourseWhoForPersona;
  readonly index: number;
}

/**
 * Single clinical-shift assignment sheet. Top hospital-header carries
 * the assignment number and shift hours; identity strip shows unit code
 * + persona name; ROTATION and RECOMMENDED PLAN fields fill the body;
 * a "vitals" indicator strip closes the card.
 */
function AssignmentSheet({ persona, index }: AssignmentSheetProps) {
  const Icon = ICONS[persona.icon];
  const shift = SHIFT_META[persona.icon];
  const assignmentId = `ASN-${String(index + 1).padStart(3, '0')}`;

  return (
    <article className="group relative flex h-full animate-in-up flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-colors hover:border-accent/50">
      {/* Hospital-style institutional header bar. */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-b border-border bg-bg-tint/50 px-4 py-3 sm:px-5">
        <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-foreground">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
          Student assignment · {String(index + 1).padStart(2, '0')}
        </span>
        <span className="font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
          {shift.shiftHours}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
        {/* Identity + unit-code block. */}
        <header className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent/30 bg-accent-soft text-accent"
          >
            <Icon size={20} strokeWidth={2} />
          </span>
          <div className="min-w-0 space-y-1">
            <h3 className="font-display text-lg leading-tight tracking-tight text-foreground md:text-xl">
              {persona.headline}
            </h3>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent">
              {shift.unitCode}
            </p>
          </div>
        </header>

        {/* ROTATION field. */}
        <AssignmentField label="Rotation">
          <p className="text-sm leading-relaxed text-foreground">
            {persona.description}
          </p>
        </AssignmentField>

        {/* RECOMMENDED PLAN field. */}
        <AssignmentField label="Recommended plan">
          <a
            href="#pricing"
            className="group/cta inline-flex items-center justify-between gap-2 rounded-2xl border border-accent/40 bg-accent-soft/40 px-3.5 py-2.5 text-left transition-colors hover:border-accent/70 hover:bg-accent-soft/60"
          >
            <span className="font-display text-sm leading-tight tracking-tight text-foreground">
              {persona.recommendedLabel}
            </span>
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="shrink-0 text-accent transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
            />
          </a>
        </AssignmentField>

        {/* Vitals / acuity strip at the bottom. */}
        <div className="mt-auto space-y-2 pt-3">
          {/* Faux vital-signs bar — visual signature. */}
          <div
            aria-hidden="true"
            className="flex h-5 items-stretch gap-[2px] rounded-md bg-bg-deep px-1.5 py-1"
          >
            {/* Mimics an EKG-style strip: 10 small vertical bars with subtle varying heights. */}
            {[3, 1, 4, 2, 5, 1, 3, 2, 4, 1, 3, 2, 4, 1, 3].map((h, i) => (
              <span
                key={i}
                className="inline-block self-end bg-accent/70"
                style={{ width: '2px', height: `${h * 16}%` }}
              />
            ))}
          </div>
          <p className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
            <span>▾ {assignmentId}</span>
            <span className="text-right">{shift.acuity}</span>
          </p>
        </div>
      </div>
    </article>
  );
}

interface AssignmentFieldProps {
  readonly label: string;
  readonly children: React.ReactNode;
}

function AssignmentField({ label, children }: AssignmentFieldProps) {
  return (
    <div className="space-y-1.5">
      <p className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.25em] text-muted-foreground">
        <span aria-hidden="true" className="inline-block h-px w-3 bg-accent/70" />
        ▸ {label}
      </p>
      {children}
    </div>
  );
}
