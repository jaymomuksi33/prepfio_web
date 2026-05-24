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
  ScrollText,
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

/** Applicant-status classification per persona-icon — academic-transcript flavor. */
const APPLICANT_STATUS: Record<CourseWhoForIcon, string> = {
  graduate: 'First-cycle applicant',
  repeat: 'Reapplicant',
  globe: 'International applicant',
  clock: 'Accelerated track',
  briefcase: 'Working applicant',
  heart: 'Care-track applicant',
  shield: 'Standard applicant',
  sparkles: 'Open file',
};

interface CourseTeasWhoForProps {
  readonly whoFor: CourseWhoFor;
}

/**
 * TEAS 7's bespoke "Who is this for?" section.
 *
 * Visual concept: each persona is rendered as an academic-application
 * transcript card with an institutional-style header (APPL-001 · TEAS 7
 * · OPEN PROFILE), tabular field rows (APPLICANT STATUS, FIELD OF
 * INTEREST, RECOMMENDED PLAN) styled like a Common-App-style portal
 * entry, and a violet "Open application" CTA at the bottom.
 *
 * The transcript metaphor matches TEAS's identity — every persona is
 * essentially an applicant profile heading toward a BSN/ABSN program,
 * so the visual vocabulary borrows from academic-application paperwork.
 * Distinct from HESI's clinical-chart treatment.
 */
export function CourseTeasWhoFor({ whoFor }: CourseTeasWhoForProps) {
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
              <ScrollText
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
              <TranscriptCard persona={persona} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface TranscriptCardProps {
  readonly persona: CourseWhoForPersona;
  readonly index: number;
}

/**
 * Single transcript-style profile card. Institutional header bar with
 * applicant ID at top, persona identity block (icon + name + status
 * tag), and structured tabular fields (FIELD OF INTEREST and
 * RECOMMENDED PLAN) rendered as labeled rows. The CTA at the bottom
 * mimics an "Open application" portal button.
 */
function TranscriptCard({ persona, index }: TranscriptCardProps) {
  const Icon = ICONS[persona.icon];
  const applicantStatus = APPLICANT_STATUS[persona.icon];
  const applicationNumber = `APPL-${String(index + 1).padStart(3, '0')}`;

  return (
    <article className="group relative flex h-full animate-in-up flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-colors hover:border-accent/50">
      {/* Subtle horizontal ruled lines like a transcript form. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-24 bottom-6 -z-10 opacity-[0.05]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, var(--foreground) 0px, var(--foreground) 1px, transparent 1px, transparent 32px)',
        }}
      />

      {/* Institutional header bar. */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-b border-accent/30 bg-accent-soft/30 px-4 py-3 sm:px-5">
        <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-accent">
          {applicationNumber}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
          Open profile
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
        {/* Applicant identity block. */}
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
            <p className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
              {applicantStatus}
            </p>
          </div>
        </header>

        {/* FIELD OF INTEREST — persona prose. */}
        <TranscriptField label="Field of interest">
          <p className="text-sm leading-relaxed text-foreground">
            {persona.description}
          </p>
        </TranscriptField>

        {/* RECOMMENDED PLAN — tier recommendation. */}
        <TranscriptField label="Recommended plan">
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
        </TranscriptField>

        {/* Footer signature line. */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-dashed border-border/70 pt-4">
          <span className="font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
            Signed · admissions
          </span>
          <span className="font-display text-sm italic tracking-wide text-accent/80">
            ⌁ Testavia
          </span>
        </div>
      </div>
    </article>
  );
}

interface TranscriptFieldProps {
  readonly label: string;
  readonly children: React.ReactNode;
}

/**
 * Labeled transcript-style row. Mono uppercase label with a small accent
 * tick on the left; the field value below.
 */
function TranscriptField({ label, children }: TranscriptFieldProps) {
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
