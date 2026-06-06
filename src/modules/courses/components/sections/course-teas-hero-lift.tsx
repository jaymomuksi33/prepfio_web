import { ArrowRight, GraduationCap, Sparkles } from 'lucide-react';

interface CourseTeasHeroLiftProps {
  /** Featured student name (CMS social-proof quote name). */
  readonly studentName: string;
  /** Unnamed outcome note (CMS quote credentials, e.g. "Accepted to a BSN program"). */
  readonly studentNote: string;
  /** Trust stat value rendered in the footer chip (CMS social pass-rate value). */
  readonly trustValue: string;
  /** Trust stat label (CMS social pass-rate label). */
  readonly trustLabel: string;
}

/**
 * TEAS 7's distinctive hero visual — a "before → after" score-lift panel.
 * The +12-point average lift is the headline number on the TEAS landing
 * page, so the hero anchors on a concrete before/after (64 → 87) with a
 * CMS-driven student attribution and a CMS trust stat beneath it.
 *
 * The attribution and trust line come from the course's social-proof data
 * (CMS) so editors control them — and so the page carries no named-school
 * acceptance claims, which are a legal-risk the content review flagged.
 *
 * Editorial intent: the two large score numbers with an arrow between
 * them are the typographic moment of the page. No animation library
 * needed — uses the codebase's `animate-in-up` CSS utility with staggered
 * delays so the before-score, arrow, and after-score reveal in sequence.
 */
export function CourseTeasHeroLift({
  studentName,
  studentNote,
  trustValue,
  trustLabel,
}: CourseTeasHeroLiftProps) {
  return (
    <div className="relative animate-in-up [animation-delay:120ms]">
      {/* Anchor badge — top-left edge label. */}
      <span className="absolute -top-3 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-card px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-widest text-foreground shadow-sm">
        <Sparkles
          size={11}
          aria-hidden="true"
          className="text-accent"
        />
        Avg. lift: +12 points
      </span>

      {/* Outer card with halo backdrop. */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card/60 p-6 shadow-xl backdrop-blur-sm sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(65% 55% at 50% 0%, color-mix(in oklch, var(--accent-soft) 75%, transparent), transparent), radial-gradient(50% 70% at 100% 100%, color-mix(in oklch, var(--accent-soft) 50%, transparent), transparent)',
          }}
        />

        {/* Before → After score panel. */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
          <ScoreColumn
            label="Before"
            score="64"
            tag="Diagnostic"
            tone="dim"
            delay="220ms"
          />
          <div
            className="flex flex-col items-center gap-1 animate-in-up"
            style={{ animationDelay: '320ms' }}
          >
            <ArrowRight
              size={26}
              strokeWidth={2.4}
              aria-hidden="true"
              className="text-accent"
            />
            <span className="font-mono text-[0.65rem] uppercase tracking-widest text-accent">
              6 weeks
            </span>
          </div>
          <ScoreColumn
            label="After"
            score="87"
            tag="Real exam"
            tone="bright"
            delay="420ms"
          />
        </div>

        {/* Student attribution. */}
        <p
          className="mt-5 flex items-center justify-center gap-2 text-center font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground animate-in-up sm:mt-6"
          style={{ animationDelay: '520ms' }}
        >
          <GraduationCap
            size={12}
            aria-hidden="true"
            className="text-accent"
          />
          {studentName} · {studentNote}
        </p>

        {/* Trust stat — CMS-driven, no named-school claims. */}
        <div
          className="mt-6 flex items-center justify-center gap-2.5 rounded-2xl border border-border bg-bg-tint/40 px-4 py-3 animate-in-up sm:mt-7"
          style={{ animationDelay: '600ms' }}
        >
          <span className="font-display text-2xl leading-none tracking-tight text-accent tabular-nums">
            {trustValue}
          </span>
          <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
            {trustLabel}
          </span>
        </div>
      </div>
    </div>
  );
}

interface ScoreColumnProps {
  readonly label: string;
  readonly score: string;
  readonly tag: string;
  readonly tone: 'dim' | 'bright';
  readonly delay: string;
}

/**
 * One side of the before-after panel. The `dim` variant uses muted text
 * (the starting score is intentionally lower-weight), the `bright`
 * variant inverts to the accent for the after-score so the visitor's
 * eye lands on the destination, not the origin.
 */
function ScoreColumn({ label, score, tag, tone, delay }: ScoreColumnProps) {
  const isBright = tone === 'bright';
  return (
    <div
      className="flex flex-col items-center gap-1.5 animate-in-up"
      style={{ animationDelay: delay }}
    >
      <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <span
        className={
          isBright
            ? 'font-display text-5xl leading-none tracking-tighter tabular-nums text-accent sm:text-6xl'
            : 'font-display text-5xl leading-none tracking-tighter tabular-nums text-foreground/40 sm:text-6xl'
        }
      >
        {score}
        <span
          className={
            isBright
              ? 'align-baseline font-mono text-base text-accent/80 ml-0.5'
              : 'align-baseline font-mono text-base text-muted-foreground ml-0.5'
          }
        >
          %
        </span>
      </span>
      <span
        className={
          isBright
            ? 'inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft/40 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-accent'
            : 'inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground'
        }
      >
        {tag}
      </span>
    </div>
  );
}
