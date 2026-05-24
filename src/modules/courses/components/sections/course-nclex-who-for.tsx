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
  sparkles: 'OPEN-FILE',
};

/**
 * Per-card barcode-stripe pattern. Each persona card renders a fake
 * Pearson-VUE-style barcode strip at the bottom; the pattern of bar
 * widths is unique per card so the visual signature feels machine-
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
 * NCLEX-RN's bespoke "Who is this for?" section.
 *
 * Visual concept: each persona is rendered as a Pearson-VUE-style
 * candidate dossier card. Dark institutional header bar with the
 * candidate ID (CAND-001), candidate identity strip with status
 * classification (PRE-LICENSURE / REVIEW · RETAKE / INTERNATIONAL ·
 * IEN), tabular PRE-EXAM STATUS and SUGGESTED STUDY TRACK rows, and
 * a CSS-rendered barcode strip at the bottom encoding the candidate
 * ID. The exam-day-intake aesthetic ties to NCLEX-RN's exam-day
 * identity — every persona is a candidate heading to a Pearson VUE
 * testing center, so the visual vocabulary borrows from that intake
 * paperwork.
 *
 * Distinct from HESI's clinical-study profile and TEAS's academic-
 * transcript treatments. Same data shape; bespoke rendering.
 */
export function CourseNclexWhoFor({
  whoFor,
  examLabel = 'NCLEX-RN',
}: CourseNclexWhoForProps) {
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
              <Fingerprint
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
              <CandidateDossier
                persona={persona}
                index={index}
                examLabel={examLabel}
              />
            </li>
          ))}
        </ul>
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
 * Single candidate-dossier card. The dark top bar carries the candidate
 * ID; the identity strip below shows icon + persona name + classification
 * tag; structured PRE-EXAM STATUS and SUGGESTED STUDY TRACK fields fill
 * the body; a barcode strip + candidate-ID legend close the card.
 */
function CandidateDossier({
  persona,
  index,
  examLabel,
}: CandidateDossierProps) {
  const Icon = ICONS[persona.icon];
  const status = CANDIDATE_STATUS[persona.icon];
  const candidateId = `CAND-${String(index + 1).padStart(3, '0')}`;
  const trackLabel = examLabel.replace(/^NCLEX-?/, '') || 'NCLEX';
  const barcodeLegend = `▌ ${candidateId} · ${trackLabel} · 26`;
  const barcodePattern =
    BARCODE_PATTERNS[index % BARCODE_PATTERNS.length] ?? BARCODE_PATTERNS[0] ?? [];

  return (
    <article className="group relative flex h-full animate-in-up flex-col overflow-hidden rounded-3xl border border-accent/30 bg-card shadow-sm transition-colors hover:border-accent/60">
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

        {/* PRE-EXAM STATUS field. */}
        <DossierField label="Pre-exam status">
          <p className="text-sm leading-relaxed text-foreground">
            {persona.description}
          </p>
        </DossierField>

        {/* SUGGESTED STUDY TRACK field. */}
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

        {/* Barcode footer — visual signature unique per card. */}
        <div className="mt-auto space-y-1.5 pt-3">
          <Barcode pattern={barcodePattern} />
          <p className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
            <span>{barcodeLegend}</span>
            <span>· Open file</span>
          </p>
        </div>
      </div>
    </article>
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
 * card gets a different pattern so the barcode reads as machine-
 * generated per candidate rather than a recycled stock graphic.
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
