import {
  Layers,
  Activity,
  Gauge,
  Video,
  BarChart3,
  ShieldCheck,
  Users,
  MessageSquare,
  Sparkles,
  Smartphone,
  CalendarClock,
  FileCheck2,
  Library,
  NotebookPen,
  ScanEye,
  FlaskConical,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type {
  CourseFeatureGrid as CourseFeatureGridData,
  CourseFeatureIcon,
} from '@/modules/courses/types';

const ICONS: Record<CourseFeatureIcon, LucideIcon> = {
  qbank: Layers,
  simulator: Activity,
  assessment: Gauge,
  video: Video,
  dashboard: BarChart3,
  guarantee: ShieldCheck,
  coaching: Users,
  community: MessageSquare,
  predictor: Sparkles,
  mobile: Smartphone,
  'study-plan': CalendarClock,
  'exit-exam': FileCheck2,
  flashcards: Library,
  notebook: NotebookPen,
  rationales: ScanEye,
};

/**
 * Per-icon clinical-reference category label. Mirrors the kind of
 * "CAT · WARD" or "CAT · LAB" code line you'd find at the top of a
 * real nursing-school reference card — terse, mono, institutional.
 * The leading "CAT" plays on the NCLEX CAT acronym while literally
 * meaning "Category" — a deliberate double-read for nursing readers.
 */
const REFERENCE_CATEGORY: Record<CourseFeatureIcon, string> = {
  qbank: 'CAT · Q-Bank',
  simulator: 'CAT · Simulator',
  assessment: 'CAT · Diagnostic',
  video: 'CAT · Video Library',
  dashboard: 'CAT · Dashboard',
  guarantee: 'CAT · Guarantee',
  coaching: 'CAT · Coaching',
  community: 'CAT · Community',
  predictor: 'CAT · Predictor',
  mobile: 'CAT · Mobile',
  'study-plan': 'CAT · Term Planner',
  'exit-exam': 'CAT · Exit Prep',
  flashcards: 'CAT · Flashcards',
  notebook: 'CAT · Notebook',
  rationales: 'CAT · Rationales',
};

interface CourseNursingFeatureGridProps {
  readonly featureGrid: CourseFeatureGridData;
}

/**
 * Nursing-School's bespoke "Features" section.
 *
 * Visual concept: each feature is rendered as a clinical reference
 * card — the kind nursing students keep clipped to their badge or in
 * their pocket-spiral. Each card carries a reference number
 * (REF · 01), a category code (CAT · Q-Bank / CAT · Video Library),
 * a centered icon plate, a feature title, a description, and a
 * "Source · Testavia Clinical · v2026.1" signature footer with the
 * institutional formality of a real clinical-reference card.
 *
 * Structurally distinct from the care-plan cards (`why-prepare`,
 * which use Assessment / Intervention / Expected Outcome). This is a
 * single-purpose reference panel, not a structured care document.
 * The two formats sit cleanly next to each other on the page without
 * reading as the same component reskinned.
 */
export function CourseNursingFeatureGrid({
  featureGrid,
}: CourseNursingFeatureGridProps) {
  const features = featureGrid.features;
  if (features.length === 0) return null;
  const total = features.length;

  return (
    <section className="section section-tint relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(50% 60% at 50% 0%, color-mix(in oklch, var(--accent-soft) 50%, transparent), transparent), radial-gradient(45% 55% at 50% 100%, color-mix(in oklch, var(--accent-soft) 35%, transparent), transparent)',
        }}
      />

      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          {featureGrid.eyebrow ? (
            <span className="eyebrow inline-flex items-center gap-2">
              <FlaskConical
                size={11}
                aria-hidden="true"
                className="text-accent"
              />
              {featureGrid.eyebrow}
            </span>
          ) : null}
          <h2 className="display-h2 mx-auto max-w-3xl">
            {featureGrid.headline}
            {featureGrid.headlineAccent ? (
              <>
                {' '}
                <span className="display-accent">
                  {featureGrid.headlineAccent}
                </span>
              </>
            ) : null}
          </h2>
          {featureGrid.subline ? (
            <p className="lead mx-auto text-center max-w-2xl">
              {featureGrid.subline}
            </p>
          ) : null}
        </header>

        <ul className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {features.map((feature, index) => (
            <li key={feature.id}>
              <ReferenceCard
                feature={feature}
                index={index}
                total={total}
                Icon={ICONS[feature.icon]}
                category={REFERENCE_CATEGORY[feature.icon]}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface ReferenceCardProps {
  readonly feature: CourseFeatureGridData['features'][number];
  readonly index: number;
  readonly total: number;
  readonly Icon: LucideIcon;
  readonly category: string;
}

/**
 * Single clinical-reference card. Four structural beats:
 * 1. Top strip (REF · 01 + category code)
 * 2. Icon plate (centered, larger than the why-prepare care-plan
 *    icons so the visual hierarchy reads differently)
 * 3. Title + description body
 * 4. Source-signature footer with version tag
 */
function ReferenceCard({
  feature,
  index,
  total,
  Icon,
  category,
}: ReferenceCardProps) {
  const refNumber = String(index + 1).padStart(2, '0');
  const totalCount = String(total).padStart(2, '0');

  return (
    <article className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-sm transition-colors hover:border-accent/50 sm:p-6">
      {/* Top corner cut — visual flair that says "tear here" like a
          real pocket reference card. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -top-3 h-12 w-12 rotate-45 bg-bg-tint/60"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, var(--border) 0 1px, transparent 1px 5px)',
        }}
      />

      {/* Top strip — reference number + category code. */}
      <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-dashed border-border/70 pb-3">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-accent">
          Ref · {refNumber}
          <span className="opacity-50"> / {totalCount}</span>
        </span>
        <span className="font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
          {category}
        </span>
      </header>

      {/* Icon plate — centered, larger than care-plan icons. */}
      <div className="flex justify-center py-2">
        <span
          aria-hidden="true"
          className="relative grid h-16 w-16 place-items-center rounded-2xl border border-accent/30 bg-accent-soft text-accent shadow-inner"
        >
          <Icon size={28} strokeWidth={1.75} />
          {/* Subtle "stamp" outline behind the icon plate. */}
          <span
            aria-hidden="true"
            className="absolute -inset-1 rounded-2xl border border-dashed border-accent/30"
          />
        </span>
      </div>

      {/* Title + description. */}
      <div className="space-y-2 text-center">
        <h3 className="font-display text-lg leading-tight tracking-tight text-foreground">
          {feature.headline}
        </h3>
        <p className="text-sm leading-relaxed text-ink-soft">
          {feature.description}
        </p>
      </div>

      {/* Source-signature footer. */}
      <footer className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-dashed border-border/70 pt-3">
        <span className="font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
          Source · Testavia Clinical
        </span>
        <span className="font-mono text-[0.6rem] uppercase tracking-widest text-accent">
          v2026.1
        </span>
      </footer>
    </article>
  );
}
