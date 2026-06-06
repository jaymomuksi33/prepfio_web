'use client';

import { useState } from 'react';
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
  Fingerprint,
  Quote,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';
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
 * Pearson-VUE-style status classification per persona icon. Mirrors
 * the kind of "candidate status" you'd find on a real exam-day intake
 * form — terse, mono, institutional.
 */
const CANDIDATE_STATUS: Record<CourseWhoForIcon, string> = {
  graduate: 'PRE-LICENSURE',
  repeat: 'REVIEW · RETAKE',
  globe: 'INTERNATIONAL · IEN',
  clock: 'ACCELERATED',
  briefcase: 'EMPLOYMENT-CONTINGENT',
  heart: 'CARE-TRACK',
  shield: 'STANDARD',
  sparkles: 'BRIDGE · OPEN-FILE',
};

/**
 * Per-card barcode-stripe pattern. Each dossier renders a fake
 * Pearson-VUE-style barcode strip at the bottom; the pattern of bar
 * widths is unique per index so the visual signature feels machine-
 * generated rather than templated. Numbers encode 1–3 unit widths.
 */
const BARCODE_PATTERNS: readonly (readonly number[])[] = [
  [2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 2, 1, 1, 2, 1, 3, 1, 2, 1, 1, 2],
  [1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 1, 1, 2, 1, 2, 3, 1, 1, 2],
  [3, 1, 2, 1, 1, 2, 1, 3, 2, 1, 1, 2, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1],
];

interface CourseNclexWhoForProps {
  readonly whoFor: CourseWhoFor;
  /**
   * Exam-family label rendered in the dossier header bar (e.g. 'NCLEX-RN · 2026').
   * Defaults to 'NCLEX-RN'. Pass 'NCLEX-PN' on PN pages and 'NCLEX' on the hub.
   */
  readonly examLabel?: string;
}

/**
 * NCLEX's bespoke "Who is this for?" section, rendered as a tab switcher.
 *
 * The human content spec calls for a tabbed persona switcher (New Grad /
 * Retaker / LPN-to-RN) where each tab swaps in its own testimonial, plan
 * duration, and CTA — rather than three static cards. We honor that here
 * while keeping the Pearson-VUE candidate-dossier aesthetic: the tab list is
 * the row of candidate names, and the active tab expands a single dossier
 * (dark institutional header bar, candidate ID, status classification,
 * PRE-EXAM STATUS / SUGGESTED STUDY TRACK fields, barcode strip) alongside
 * that persona's testimonial.
 *
 * Client component: tab selection is interactive state. All persona content
 * is still server-fetched and passed in as serializable props.
 */
export function CourseNclexWhoFor({
  whoFor,
  examLabel = 'NCLEX-RN',
}: CourseNclexWhoForProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = whoFor.personas[activeIndex] ?? whoFor.personas[0];
  if (!active) return null;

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

      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          {whoFor.eyebrow ? (
            <span className="eyebrow inline-flex items-center gap-2">
              <Fingerprint size={11} aria-hidden="true" className="text-accent" />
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
            <p className="lead mx-auto text-center max-w-2xl">{whoFor.subline}</p>
          ) : null}
        </header>

        {/* Tab list — one candidate per persona. */}
        <div
          role="tablist"
          aria-label="Candidate paths"
          className="flex flex-wrap justify-center gap-2"
        >
          {whoFor.personas.map((persona, index) => {
            const Icon = ICONS[persona.icon];
            const isActive = index === activeIndex;
            return (
              <button
                key={persona.id}
                id={`whofor-tab-${persona.id}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`whofor-panel-${persona.id}`}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors',
                  isActive
                    ? 'bg-foreground text-background shadow-sm'
                    : 'border border-border bg-card text-muted-foreground hover:text-foreground',
                )}
              >
                <Icon size={15} strokeWidth={2} aria-hidden="true" />
                {persona.headline}
              </button>
            );
          })}
        </div>

        <CandidateDossier
          key={active.id}
          persona={active}
          index={activeIndex}
          examLabel={examLabel}
        />
      </div>
    </section>
  );
}

interface CandidateDossierProps {
  readonly persona: CourseWhoForPersona;
  readonly index: number;
  readonly examLabel: string;
}

/**
 * Single candidate-dossier panel for the active tab. The dark top bar carries
 * the candidate ID; the identity strip shows icon + persona name +
 * classification; PRE-EXAM STATUS, SUGGESTED STUDY TRACK, and (when present)
 * RECOMMENDED PLAN fields fill the body; a barcode strip closes the dossier.
 * When the persona carries a testimonial it renders alongside on wide screens.
 */
function CandidateDossier({ persona, index, examLabel }: CandidateDossierProps) {
  const Icon = ICONS[persona.icon];
  const status = CANDIDATE_STATUS[persona.icon];
  const candidateId = `CAND-${String(index + 1).padStart(3, '0')}`;
  const trackLabel = examLabel.replace(/^NCLEX-?/, '') || 'NCLEX';
  const barcodeLegend = `▌ ${candidateId} · ${trackLabel} · 26`;
  const barcodePattern =
    BARCODE_PATTERNS[index % BARCODE_PATTERNS.length] ?? BARCODE_PATTERNS[0] ?? [];
  const hasTestimonial = Boolean(
    persona.testimonialQuote && persona.testimonialAttribution,
  );

  return (
    <div
      id={`whofor-panel-${persona.id}`}
      role="tabpanel"
      aria-labelledby={`whofor-tab-${persona.id}`}
      className={cn(
        'mx-auto grid max-w-5xl gap-5',
        hasTestimonial ? 'md:grid-cols-[1.1fr_0.9fr] md:items-stretch' : 'max-w-2xl',
      )}
    >
      <article className="animate-in-up flex flex-col overflow-hidden rounded-3xl border border-accent/30 bg-card shadow-sm">
        {/* Dark institutional top bar. */}
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-b border-border bg-bg-deep px-4 py-3 sm:px-5">
          <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-accent">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            {candidateId}
          </span>
          <span className="font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
            {examLabel} · 2026
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
          {/* Candidate identity strip. */}
          <header className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="relative grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-accent/30 bg-bg-deep text-accent shadow-inner"
            >
              <Icon size={20} strokeWidth={2} />
            </span>
            <div className="min-w-0 space-y-1">
              <h3 className="font-display text-lg leading-tight tracking-tight text-foreground md:text-xl">
                {persona.headline}
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-accent/40 bg-accent-soft/40 px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-accent">
                {status}
              </span>
            </div>
          </header>

          <DossierField label="Pre-exam status">
            <p className="text-sm leading-relaxed text-foreground">{persona.description}</p>
          </DossierField>

          {persona.planMeta ? (
            <DossierField label="Recommended plan">
              <p className="text-sm leading-relaxed text-ink-soft">{persona.planMeta}</p>
            </DossierField>
          ) : null}

          <DossierField label="Suggested study track">
            <a
              href="#pricing"
              className="group/cta inline-flex items-center justify-between gap-2 rounded-2xl border border-accent/40 bg-bg-deep px-3.5 py-2.5 text-left transition-colors hover:border-accent/70 hover:bg-bg-tint/50"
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
          </DossierField>

          {/* Barcode footer — visual signature unique per candidate. */}
          <div className="mt-auto space-y-1.5 pt-3">
            <Barcode pattern={barcodePattern} />
            <p className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
              <span>{barcodeLegend}</span>
              <span>· Open file</span>
            </p>
          </div>
        </div>
      </article>

      {hasTestimonial ? (
        <figure className="flex flex-col justify-center gap-4 rounded-3xl border border-border bg-bg-deep p-6 shadow-sm sm:p-8">
          <Quote size={24} className="text-accent" aria-hidden="true" />
          <blockquote className="font-display text-lg leading-snug tracking-tight text-foreground md:text-xl">
            &ldquo;{persona.testimonialQuote}&rdquo;
          </blockquote>
          <figcaption className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
            {persona.testimonialAttribution}
          </figcaption>
        </figure>
      ) : null}
    </div>
  );
}

interface DossierFieldProps {
  readonly label: string;
  readonly children: React.ReactNode;
}

/** Tabular dossier-style field row. Mono uppercase label + body. */
function DossierField({ label, children }: DossierFieldProps) {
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

interface BarcodeProps {
  readonly pattern: readonly number[];
}

/**
 * CSS-rendered fake barcode. The `pattern` array encodes bar widths in
 * arbitrary units (1, 2, or 3) with single-unit gaps between bars. Each
 * candidate gets a different pattern so the barcode reads as machine-
 * generated rather than a recycled stock graphic.
 */
function Barcode({ pattern }: BarcodeProps) {
  return (
    <div
      aria-hidden="true"
      className="flex h-9 items-stretch gap-[2px] rounded-md bg-bg-deep px-2 py-1.5"
    >
      {pattern.map((width, i) => (
        <span
          key={`bar-${i}`}
          className="inline-block bg-foreground/80"
          style={{ width: `${width * 1.5}px` }}
        />
      ))}
    </div>
  );
}
