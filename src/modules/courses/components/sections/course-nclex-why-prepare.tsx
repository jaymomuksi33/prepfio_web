import {
  Target,
  Clock,
  ShieldCheck,
  Sparkles,
  Brain,
  Compass,
  Activity,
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
 * CAT-exam-software channel label per benefit icon. Mirrors the kind of
 * status code you'd see on a Pearson VUE or NCSBN-style item-bank
 * diagnostic — short, monospace, alphanumeric.
 */
const CHANNEL_LABEL: Record<CourseWhyChooseIcon, string> = {
  target: 'ITEM-COVERAGE',
  clock: 'PREP-WINDOW',
  shield: 'AUTHORSHIP',
  sparkles: 'VALUE',
  brain: 'PASS-PROBABILITY',
  compass: 'ROUTING',
};

/**
 * Synthetic pass-probability per icon. These are illustrative readouts
 * — the CAT pass-probability concept is real (the readiness assessment
 * outputs Low → Very High), and these numbers make the dial visualise
 * the benefit's strength as a CAT-style score.
 */
const PASS_PROBABILITY: Record<CourseWhyChooseIcon, number> = {
  target: 92,
  clock: 78,
  shield: 88,
  brain: 95,
  sparkles: 84,
  compass: 80,
};

interface CourseNclexWhyPrepareProps {
  readonly section: CourseWhyChooseSection;
  /**
   * Exam-family label used in the eyebrow and channel codes — defaults
   * to 'NCLEX-RN'. Pass 'NCLEX-PN' on PN pages and 'NCLEX' on the hub
   * so the CAT channel codes read as 'PN-CAT · 01' / 'NCLEX-CAT · 01'
   * respectively, instead of all reading 'RN-CAT'.
   */
  readonly examLabel?: string;
}

/**
 * Derive the short channel-code prefix from an exam label.
 * `NCLEX-RN` → `RN`, `NCLEX-PN` → `PN`, `NCLEX` → `NCLEX`.
 */
function deriveChannelPrefix(examLabel: string): string {
  const stripped = examLabel.replace(/^NCLEX-?/, '');
  return stripped.length > 0 ? stripped : 'NCLEX';
}

/**
 * NCLEX-RN's bespoke "Why prepare" section.
 *
 * Visual concept: each benefit is rendered as a CAT-style exam-software
 * readiness panel. Dark top bar with channel code (RN-CAT · 01) and
 * three status LED dots; a circular pass-probability dial (CSS
 * conic-gradient) with the synthetic readiness number centered; the
 * outcome headline below; explainer; and a footer status strip showing
 * the channel label (PASS-PROBABILITY / ITEM-COVERAGE / AUTHORSHIP /
 * PREP-WINDOW) with a "READY" indicator.
 *
 * The instrument-panel metaphor ties to NCLEX-RN's CAT identity — the
 * actual exam is computer-adaptive with pass-probability scoring, so
 * the visual vocabulary borrows from that interface aesthetic.
 * Distinct from HESI's periodic-table tiles and TEAS's stamped cards.
 */
export function CourseNclexWhyPrepare({
  section,
  examLabel = 'NCLEX-RN',
}: CourseNclexWhyPrepareProps) {
  const total = section.benefits.length;
  const channelPrefix = deriveChannelPrefix(examLabel);
  const eyebrowText = section.eyebrow ?? `${examLabel} · Why prepare`;
  return (
    <section className="section relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(50% 60% at 100% 0%, color-mix(in oklch, var(--accent-soft) 55%, transparent), transparent), radial-gradient(50% 60% at 0% 100%, color-mix(in oklch, var(--accent-soft) 40%, transparent), transparent)',
        }}
      />

      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow inline-flex items-center gap-2">
            <Activity size={11} aria-hidden="true" className="text-accent" />
            {eyebrowText}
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
              <ReadinessPanel
                benefit={benefit}
                index={index}
                total={total}
                Icon={ICONS[benefit.icon]}
                channelLabel={CHANNEL_LABEL[benefit.icon]}
                channelPrefix={channelPrefix}
                passProbability={PASS_PROBABILITY[benefit.icon]}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface ReadinessPanelProps {
  readonly benefit: CourseWhyChooseSection['benefits'][number];
  readonly index: number;
  readonly total: number;
  readonly Icon: LucideIcon;
  readonly channelLabel: string;
  readonly channelPrefix: string;
  readonly passProbability: number;
}

/**
 * Single CAT-style readiness panel. Three structural beats:
 * 1. Top status bar (channel code + 3 LED dots)
 * 2. Body — dial + outcome + explainer
 * 3. Bottom status strip (channel label + READY indicator)
 */
function ReadinessPanel({
  benefit,
  index,
  total,
  Icon,
  channelLabel,
  channelPrefix,
  passProbability,
}: ReadinessPanelProps) {
  const channelCode = `${channelPrefix}-CAT · ${String(index + 1).padStart(2, '0')}`;
  const totalCode = String(total).padStart(2, '0');

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-accent/30 bg-card shadow-sm transition-colors hover:border-accent/60">
      {/* Top instrument bar — channel code + LED indicator dots. */}
      <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border bg-bg-deep px-4 py-2.5">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-accent">
          {channelCode}
        </span>
        <div className="flex items-center gap-1.5">
          <StatusLed tone="accent" />
          <StatusLed tone="dim" />
          <StatusLed tone="dim" />
        </div>
      </header>

      {/* Panel body — dial on the left, content on the right. */}
      <div className="grid flex-1 gap-5 p-5 sm:p-6 md:grid-cols-[auto_1fr] md:items-start md:gap-6 md:p-7">
        <ProbabilityDial probability={passProbability} Icon={Icon} />

        <div className="space-y-3">
          <h3 className="font-display text-lg leading-tight tracking-tight text-foreground md:text-xl">
            {benefit.outcome}
          </h3>
          <p className="text-sm leading-relaxed text-ink-soft">
            {benefit.explainer}
          </p>
        </div>
      </div>

      {/* Bottom status strip. */}
      <footer className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-border bg-bg-deep px-4 py-2.5">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground">
          ▸ {channelLabel}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-widest text-success-text">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
          Ready · {totalCode}
        </span>
      </footer>
    </article>
  );
}

interface ProbabilityDialProps {
  readonly probability: number;
  readonly Icon: LucideIcon;
}

/**
 * Pass-probability dial — a CSS-only conic gradient renders the filled
 * arc; an inner circle masks the centre so we get a "ring" effect.
 * The probability percentage and the benefit icon sit in the centre,
 * giving the dial a hybrid gauge/badge identity.
 */
function ProbabilityDial({ probability, Icon }: ProbabilityDialProps) {
  const arcStyle = {
    background: `conic-gradient(from -90deg, var(--accent) 0% ${probability}%, color-mix(in oklch, var(--accent) 12%, transparent) ${probability}% 100%)`,
  };
  return (
    <div className="relative mx-auto grid h-24 w-24 place-items-center md:mx-0">
      {/* Outer arc — the gradient ring. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={arcStyle}
      />
      {/* Inner mask — solid centre to create the ring effect. */}
      <div
        aria-hidden="true"
        className="absolute inset-2 rounded-full bg-card"
      />
      {/* Centred icon + percentage stack. */}
      <div className="relative flex flex-col items-center gap-0.5">
        <Icon size={16} strokeWidth={2} aria-hidden="true" className="text-accent" />
        <span className="font-display text-lg leading-none tracking-tight text-foreground tabular-nums">
          {probability}
          <span className="font-mono text-[0.6rem] text-muted-foreground">%</span>
        </span>
      </div>
    </div>
  );
}

interface StatusLedProps {
  readonly tone: 'accent' | 'dim';
}

/** Tiny status-LED dot — accent variant gets a soft glow halo. */
function StatusLed({ tone }: StatusLedProps) {
  if (tone === 'accent') {
    return (
      <span aria-hidden="true" className="relative h-2 w-2">
        <span className="absolute inset-0 rounded-full bg-accent" />
        <span className="absolute -inset-1 rounded-full bg-accent/30 blur-sm" />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="h-2 w-2 rounded-full border border-border bg-bg-tint"
    />
  );
}
