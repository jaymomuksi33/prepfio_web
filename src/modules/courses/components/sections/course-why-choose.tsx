import type { LucideIcon } from 'lucide-react';
import {
  Target,
  Clock,
  ShieldCheck,
  Sparkles,
  Brain,
  Compass,
} from 'lucide-react';
import type {
  CourseWhyChooseBenefit,
  CourseWhyChooseIcon,
} from '@/modules/courses/types';

const ICONS: Record<CourseWhyChooseIcon, LucideIcon> = {
  target: Target,
  clock: Clock,
  shield: ShieldCheck,
  sparkles: Sparkles,
  brain: Brain,
  compass: Compass,
};

interface CourseWhyChooseProps {
  readonly eyebrow?: string;
  /** H2 text. Renders alongside `headlineAccent` (if set) styled with `display-accent`. */
  readonly headline: string;
  readonly headlineAccent?: string;
  /** Optional text rendered after the accent — for mid-string accent layouts. */
  readonly headlineSuffix?: string;
  readonly subline?: string;
  readonly benefits: readonly CourseWhyChooseBenefit[];
}

/**
 * Blueprint Block 4 — outcome-led benefits, NOT feature-led.
 *
 * Design intent: a generic 3- or 4-up icon grid is the AI-default and reads
 * as filler. This redesign goes 2×2 (more room per card), numbers each card
 * (01 / 04 …) so the reader feels a sequence, and treats the icon as an
 * editorial element — large rounded plate, soft accent ring, gradient floor
 * — instead of a tiny mono chip.
 *
 * Subtle visual ribbon on the bottom-right of each card carries the accent
 * colour into the corner; this gives the grid chromatic weight without
 * relying on the cards' background colours.
 */
export function CourseWhyChoose({
  eyebrow = 'Why Testavia',
  headline,
  headlineAccent,
  headlineSuffix,
  subline,
  benefits,
}: CourseWhyChooseProps) {
  const total = benefits.length;
  return (
    <section className="section relative isolate overflow-hidden">
      {/* Soft atmospheric backdrop — keeps the section from reading as flat
          when sandwiched between other section colors. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(40% 60% at 100% 0%, color-mix(in oklch, var(--accent-soft) 45%, transparent), transparent)',
        }}
      />

      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            {headline}
            {headlineAccent ? (
              <>
                {' '}
                <span className="display-accent">{headlineAccent}</span>
              </>
            ) : null}
            {headlineSuffix ? <> {headlineSuffix}</> : null}
          </h2>
          {subline ? (
            <p className="lead mx-auto text-center max-w-2xl">{subline}</p>
          ) : null}
        </header>

        <ul className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
          {benefits.map((benefit, index) => (
            <li key={benefit.id}>
              <BenefitCard benefit={benefit} index={index} total={total} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface BenefitCardProps {
  readonly benefit: CourseWhyChooseBenefit;
  readonly index: number;
  readonly total: number;
}

/**
 * Single outcome-benefit card. Carries the numbered mono label, the
 * icon-on-plate treatment, and a decorative accent ribbon in the bottom-right.
 */
function BenefitCard({ benefit, index, total }: BenefitCardProps) {
  const Icon = ICONS[benefit.icon];
  const label = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  return (
    <article className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-sm transition-colors hover:border-accent/40 md:p-10">
      {/* Bottom-right accent ribbon — colored corner, decorative only. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full transition-transform group-hover:scale-110"
        style={{
          background:
            'radial-gradient(closest-side, color-mix(in oklch, var(--accent) 18%, transparent), transparent 75%)',
        }}
      />

      <div className="relative flex items-start justify-between gap-3">
        {/* Icon plate — large, soft gradient floor, subtle ring. */}
        <span
          aria-hidden="true"
          className="relative grid h-14 w-14 place-items-center rounded-2xl border border-accent/25 bg-accent-soft text-accent shadow-sm"
        >
          <Icon size={26} strokeWidth={2} />
        </span>

        <span className="font-mono text-[0.75rem] uppercase tracking-[0.25em] text-muted-foreground">
          {label}
        </span>
      </div>

      <h3 className="relative font-display text-xl leading-tight tracking-tight md:text-2xl">
        {benefit.outcome}
      </h3>

      <p className="relative text-base leading-relaxed text-ink-soft md:text-md md:text-base">
        {benefit.explainer}
      </p>

      {/* Bottom accent rule that grows on hover — gives the card a sense of
          interactive readiness without competing with the actual CTA. */}
      <div
        aria-hidden="true"
        className="relative mt-auto h-px w-12 origin-left bg-accent/40 transition-transform duration-300 group-hover:scale-x-[3]"
      />
    </article>
  );
}
