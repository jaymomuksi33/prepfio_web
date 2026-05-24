import {
  Target,
  Clock,
  ShieldCheck,
  Sparkles,
  Brain,
  Compass,
  Stamp,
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
 * Admissions-themed classification per benefit icon — rendered as the
 * mono tag near the bottom of each card, mimicking the "DEPT · TYPE"
 * code lines on real admission documents.
 */
const FILE_TAG: Record<CourseWhyChooseIcon, string> = {
  target: 'Adm · Cutoff',
  clock: 'Adm · Window',
  shield: 'Adm · Guarantee',
  sparkles: 'Adm · Value',
  brain: 'Adm · Mastery',
  compass: 'Adm · Routing',
};

/** Subtle rotation per stamp so each looks human-stamped, not pixel-perfect. */
const STAMP_ROTATIONS: readonly string[] = ['-6deg', '4deg', '-3deg', '5deg'];

interface CourseTeasWhyPrepareProps {
  readonly section: CourseWhyChooseSection;
}

/**
 * TEAS 7's bespoke "Why prepare" section.
 *
 * Visual concept: each benefit is rendered as a stamped admissions
 * document. Dotted-grid form-paper background, a slightly rotated
 * circular "APPROVED" stamp at the top right (with the benefit's
 * index — APPROVED · 01 / 02 / 03 / 04), a file-number tag at the
 * top left, big outcome headline, and a "DEPT · TYPE"-style mono
 * tag at the bottom that classifies the benefit as Cutoff / Window /
 * Guarantee / Mastery.
 *
 * The admissions-document metaphor matches TEAS's identity — the page
 * is about getting into BSN/ABSN programs, not about test mechanics,
 * so the visual vocabulary borrows from admission paperwork.
 */
export function CourseTeasWhyPrepare({ section }: CourseTeasWhyPrepareProps) {
  return (
    <section className="section relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(45% 60% at 100% 0%, color-mix(in oklch, var(--accent-soft) 50%, transparent), transparent), radial-gradient(50% 65% at 0% 100%, color-mix(in oklch, var(--accent-soft) 35%, transparent), transparent)',
        }}
      />

      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow inline-flex items-center gap-2">
            <Stamp size={11} aria-hidden="true" className="text-accent" />
            TEAS 7 · Why prepare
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
              <StampedCard
                benefit={benefit}
                index={index}
                Icon={ICONS[benefit.icon]}
                fileTag={FILE_TAG[benefit.icon]}
                stampRotation={STAMP_ROTATIONS[index % STAMP_ROTATIONS.length] ?? '0deg'}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface StampedCardProps {
  readonly benefit: CourseWhyChooseSection['benefits'][number];
  readonly index: number;
  readonly Icon: LucideIcon;
  readonly fileTag: string;
  readonly stampRotation: string;
}

/**
 * Single stamped-card. Three layers stacked:
 * 1. Dotted-grid background (form paper)
 * 2. Card content (headline + explainer + file tag)
 * 3. Rotated APPROVED stamp graphic at the top right
 */
function StampedCard({
  benefit,
  index,
  Icon,
  fileTag,
  stampRotation,
}: StampedCardProps) {
  const fileNumber = `NO-${String(index + 1).padStart(3, '0')}`;
  const stampNumber = String(index + 1).padStart(2, '0');

  return (
    <article className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-sm transition-transform hover:-translate-y-0.5 sm:p-7 md:p-8">
      {/* Form-paper dotted-grid background. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
        style={{
          backgroundImage:
            'radial-gradient(circle, var(--foreground) 1px, transparent 1.5px)',
          backgroundSize: '14px 14px',
        }}
      />

      {/* Top-left file-number tag. */}
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-tint/50 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-foreground">
          <Icon size={11} strokeWidth={2.4} aria-hidden="true" className="text-accent" />
          File · {fileNumber}
        </span>
        {/* Spacer to balance — stamp is absolute-positioned over the corner. */}
        <span aria-hidden="true" className="w-20" />
      </div>

      {/* Rotated APPROVED stamp — absolutely positioned in the top-right. */}
      <ApprovedStamp number={stampNumber} rotation={stampRotation} />

      {/* Benefit body. */}
      <div className="space-y-3 pt-1">
        <h3 className="font-display text-xl leading-tight tracking-tight text-foreground md:text-2xl">
          {benefit.outcome}
        </h3>
        <p className="text-sm leading-relaxed text-ink-soft">
          {benefit.explainer}
        </p>
      </div>

      {/* Bottom mono classification tag. */}
      <div className="mt-auto flex flex-wrap items-end justify-between gap-x-3 gap-y-1 border-t border-dashed border-border/70 pt-4">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-accent">
          {fileTag}
        </span>
        <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
          Stamp · {stampNumber}
        </span>
      </div>
    </article>
  );
}

interface ApprovedStampProps {
  readonly number: string;
  readonly rotation: string;
}

/**
 * The APPROVED stamp — circular badge with a rotated transform and a
 * double-ring border that mimics an actual rubber stamp. The slight
 * rotation breaks the otherwise rectangular card grid and signals
 * "stamped by a human" rather than "rendered by a template."
 */
function ApprovedStamp({ number, rotation }: ApprovedStampProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-4 top-4 grid h-20 w-20 place-items-center"
      style={{ transform: `rotate(${rotation})` }}
    >
      <div className="relative grid h-full w-full place-items-center rounded-full border-[2.5px] border-accent/70 bg-card/40 backdrop-blur-[1px]">
        {/* Inner ring. */}
        <div className="absolute inset-1.5 rounded-full border border-accent/40" />
        <div className="text-center leading-none">
          <p className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-accent">
            Approved
          </p>
          <p className="mt-1 font-display text-base tracking-tight text-accent">
            · {number} ·
          </p>
        </div>
      </div>
    </div>
  );
}
