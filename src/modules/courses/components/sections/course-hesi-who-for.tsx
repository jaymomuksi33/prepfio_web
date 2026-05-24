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
  ClipboardList,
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

/** Medical-chart-style classification per persona-icon. */
const CHART_TAG: Record<CourseWhoForIcon, string> = {
  graduate: 'New admit',
  repeat: 'Second attempt',
  globe: 'IEN',
  clock: 'Time-constrained',
  briefcase: 'Working candidate',
  heart: 'Care-focused',
  shield: 'Risk-managed',
  sparkles: 'Value-focused',
};

interface CourseHesiWhoForProps {
  readonly whoFor: CourseWhoFor;
}

/**
 * HESI A2's bespoke "Who is this for?" section.
 *
 * Visual concept: each persona rendered as a clinical-study-profile
 * card with a chart-style institutional header bar, file-number tag,
 * patient-identifier-style icon, structured PROFILE / RECOMMENDED
 * PROTOCOL fields, and a routing action chip at the bottom. The
 * medical-chart aesthetic ties to HESI's medical-school-entrance
 * identity — the visitor reads a profile that looks like the kind
 * of clinical documentation they'll encounter in nursing school.
 *
 * Strongly distinct from NCLEX-RN's icon-card-grid `CourseWhoFor`.
 * Same data shape; bespoke rendering.
 */
export function CourseHesiWhoFor({ whoFor }: CourseHesiWhoForProps) {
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
              <ClipboardList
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
              <ClinicalProfileCard persona={persona} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface ClinicalProfileCardProps {
  readonly persona: CourseWhoForPersona;
  readonly index: number;
}

/**
 * Single clinical-style profile card. Three structural beats from top to
 * bottom: institutional header bar (file number + study ID), patient
 * identifier (icon + name + chart tag), structured chart fields, and a
 * routing chip pointing to the recommended pricing tier.
 */
function ClinicalProfileCard({ persona, index }: ClinicalProfileCardProps) {
  const Icon = ICONS[persona.icon];
  const chartTag = CHART_TAG[persona.icon];
  const fileNumber = `HESI-${String(index + 1).padStart(3, '0')}`;

  return (
    <article className="group relative flex h-full animate-in-up flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-colors hover:border-accent/50">
      {/* Institutional header bar — file number + study ID. */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-b border-border bg-bg-tint/40 px-4 py-3 sm:px-5">
        <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-widest text-foreground">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          Study profile
        </span>
        <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
          File: {fileNumber}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
        {/* Patient identifier — icon + name + chart classification tag. */}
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
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
              {chartTag}
            </span>
          </div>
        </header>

        {/* PROFILE field — the persona description rendered as a chart entry. */}
        <div className="space-y-1.5">
          <p className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground">
            <span
              aria-hidden="true"
              className="inline-block h-px w-3 bg-accent/70"
            />
            Profile
          </p>
          <p className="text-sm leading-relaxed text-foreground">
            {persona.description}
          </p>
        </div>

        {/* Recommended protocol — the tier recommendation as a chart entry. */}
        <div className="space-y-1.5">
          <p className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground">
            <span
              aria-hidden="true"
              className="inline-block h-px w-3 bg-accent/70"
            />
            Recommended protocol
          </p>
          <a
            href="#pricing"
            className="group/cta mt-1 inline-flex items-center justify-between gap-2 rounded-2xl border border-accent/30 bg-accent-soft/40 px-3.5 py-2.5 text-left transition-colors hover:border-accent/60 hover:bg-accent-soft/60"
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
        </div>
      </div>
    </article>
  );
}
