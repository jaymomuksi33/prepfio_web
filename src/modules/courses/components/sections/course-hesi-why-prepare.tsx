import {
  Target,
  Clock,
  ShieldCheck,
  Sparkles,
  Brain,
  Compass,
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

/**
 * Each icon family maps to a "periodic-table block" label rendered as
 * the small mono tag inside each element tile — gives the periodic-table
 * metaphor a credible secondary axis instead of a stylistic conceit.
 */
const BLOCK_LABEL: Record<CourseWhyChooseIcon, string> = {
  target: 'Accuracy',
  clock: 'Time',
  shield: 'Guarantee',
  sparkles: 'Value',
  brain: 'Mastery',
  compass: 'Direction',
};

interface CourseHesiWhyPrepareProps {
  readonly section: CourseWhyChooseSection;
}

/**
 * HESI A2's bespoke "Why prepare" section.
 *
 * Visual concept: each benefit is rendered as a periodic-table element
 * tile — atomic number top-left, "block" classification top-right (the
 * benefit's family: Accuracy / Time / Guarantee / Mastery), oversized
 * icon-as-element-symbol centered, outcome headline, and explainer
 * beneath an emerald rule. Tiles share the metallic-frame treatment
 * but the second tile inverts to the accent fill so the 2×2 grid
 * carries chromatic weight without every tile shouting.
 *
 * The metaphor commits to HESI's science-test identity — the page is
 * about Biology, Chemistry, A&P, and Physics, so the visual vocabulary
 * matches. Different rendering, same data shape as the generic
 * `CourseWhyChoose` — that's the right DRY: data canonical, view bespoke.
 */
export function CourseHesiWhyPrepare({ section }: CourseHesiWhyPrepareProps) {
  const total = section.benefits.length;
  return (
    <section className="section relative isolate overflow-hidden">
      {/* Atmospheric backdrop — a faint laboratory-grid pattern. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(50% 60% at 0% 100%, color-mix(in oklch, var(--accent-soft) 55%, transparent), transparent), radial-gradient(45% 55% at 100% 0%, color-mix(in oklch, var(--accent-soft) 40%, transparent), transparent)',
        }}
      />
      {/* Subtle grid lines like graph paper — only visible at very low opacity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            HESI A2 · Why prepare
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
            <p className="lead mx-auto text-center max-w-2xl">{section.subline}</p>
          ) : null}
        </header>

        {/* 2×2 periodic-table-style grid. */}
        <ul className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 sm:gap-5">
          {section.benefits.map((benefit, index) => (
            <li key={benefit.id}>
              <ElementTile
                benefit={benefit}
                index={index}
                total={total}
                Icon={ICONS[benefit.icon]}
                blockLabel={BLOCK_LABEL[benefit.icon]}
                inverted={index === 1}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface ElementTileProps {
  readonly benefit: CourseWhyChooseSection['benefits'][number];
  readonly index: number;
  readonly total: number;
  readonly Icon: LucideIcon;
  readonly blockLabel: string;
  readonly inverted: boolean;
}

/**
 * Single "element" tile. Mirrors the visual cadence of a periodic-table
 * cell: atomic number (top-left), block classification (top-right),
 * oversized symbol/icon centered, name (outcome), bond/electron-count
 * subtitle, and explainer.
 */
function ElementTile({
  benefit,
  index,
  total,
  Icon,
  blockLabel,
  inverted,
}: ElementTileProps) {
  const atomicNumber = String(index + 1).padStart(2, '0');
  const groupCount = String(total).padStart(2, '0');

  if (inverted) {
    return (
      <article className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-3xl border-2 border-accent bg-accent text-background shadow-lg transition-transform hover:-translate-y-0.5 p-5 sm:p-6 md:p-7">
        {/* Inverted variant uses background-on-accent for chromatic weight. */}
        <header className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-background/90">
            {atomicNumber}
            <span className="opacity-60"> / {groupCount}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-background/15 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-background">
            {blockLabel}
          </span>
        </header>

        <div className="my-4 grid place-items-center">
          <span
            aria-hidden="true"
            className="grid h-20 w-20 place-items-center rounded-2xl border border-background/30 bg-background/15 text-background"
          >
            <Icon size={40} strokeWidth={1.75} />
          </span>
        </div>

        <h3 className="text-center font-display text-xl leading-tight tracking-tight md:text-2xl">
          {benefit.outcome}
        </h3>
        <span
          aria-hidden="true"
          className="mx-auto h-px w-12 bg-background/50"
        />
        <p className="text-center text-sm leading-relaxed text-background/95">
          {benefit.explainer}
        </p>
      </article>
    );
  }

  return (
    <article className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-3xl border-2 border-accent/30 bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent/60 p-5 sm:p-6 md:p-7">
      {/* Faint glow plate behind the symbol — gives the icon "energy" without
          competing with the outcome text. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-16 -z-10 h-32 rounded-full opacity-60 blur-2xl transition-opacity group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(closest-side, color-mix(in oklch, var(--accent) 25%, transparent), transparent)',
        }}
      />

      <header className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-muted-foreground">
          {atomicNumber}
          <span className="opacity-60"> / {groupCount}</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft/40 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-accent">
          {blockLabel}
        </span>
      </header>

      <div className="my-4 grid place-items-center">
        <span
          aria-hidden="true"
          className="grid h-20 w-20 place-items-center rounded-2xl border border-accent/30 bg-accent-soft text-accent shadow-inner"
        >
          <Icon size={40} strokeWidth={1.75} />
        </span>
      </div>

      <h3 className="text-center font-display text-xl leading-tight tracking-tight text-foreground md:text-2xl">
        {benefit.outcome}
      </h3>
      <span
        aria-hidden="true"
        className="mx-auto h-px w-12 bg-accent/50"
      />
      <p className="text-center text-sm leading-relaxed text-ink-soft">
        {benefit.explainer}
      </p>
    </article>
  );
}
