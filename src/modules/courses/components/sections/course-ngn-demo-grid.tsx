'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { Check, CircleCheck } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';

/**
 * Vertical tabs of NGN item-type demos — tab list on the left, active demo
 * on the right. First tab is selected by default so the visitor sees a full
 * worked example on landing; clicking any tab swaps the right panel to that
 * format's demo.
 *
 * Why tabs instead of a 7-card grid: a stack of 7 worked examples eats
 * substantial vertical real estate. Tabs collapse the choices into a
 * compact left rail and put one demo at a time in the focus area.
 *
 * Mobile: collapses to a horizontal scrollable tab strip on top + the panel
 * below. Vertical layout only engages on `md:` and up.
 *
 * PLACEHOLDER items written to public NCSBN test-plan style. Replace with
 * verified items before launch — same authoring discipline as the rest of
 * the question bank.
 */

export type CourseNgnLayout =
  | 'multi-select'
  | 'bowtie'
  | 'cloze'
  | 'matrix'
  | 'trend'
  | 'highlight'
  | 'cluster';

export interface CourseNgnDemoOption {
  readonly text: string;
  readonly correct: boolean;
}

export interface CourseNgnDemoCard {
  readonly id: string;
  readonly layout: CourseNgnLayout;
  readonly itemTypeLabel: string;
  readonly bankCount: string;
  readonly category: string;
  readonly stem: string;
  readonly options?: readonly CourseNgnDemoOption[];
  /**
   * For bowtie items: the center "Condition" text — the knot of the bowtie.
   * Real NCSBN bowtie has 3 zones (Actions ← Condition → Monitor); this
   * field carries what goes in the center.
   */
  readonly bowtieCondition?: string;
  /**
   * For cloze items: the sentence template with `{0}`, `{1}`, … markers
   * indicating where each blank lives. The markers are replaced inline with
   * the corresponding entry in `clozeBlanks` at render time, matching the
   * way real NCSBN cloze items present their blanks inside the sentence.
   * Example: `"Administer {0} within {1} of stroke onset."`
   */
  readonly clozeSentence?: string;
  /** For cloze items: the blank values in marker order (`{0}`, `{1}`, …). */
  readonly clozeBlanks?: readonly string[];
  /** For cloze items: the available chips, including distractors. */
  readonly clozeChips?: readonly string[];
  /** For matrix items: column headers (typically 2 actions). */
  readonly matrixColumns?: readonly string[];
  /** For matrix items: each row is a finding + the index of the correct column. */
  readonly matrixRows?: readonly { readonly label: string; readonly correctColumn: number }[];
  /** For trend items: time-series values. The highlighted entry is the answer. */
  readonly trendSeries?: readonly { readonly time: string; readonly value: string; readonly flag?: boolean }[];
  /** For highlight items: text with `[[mark]]wrap[[/mark]]` syntax for the highlighted spans. */
  readonly highlightText?: string;
  /** For cluster items: numbered step labels. */
  readonly clusterSteps?: readonly { readonly label: string; readonly outcome: string }[];
  readonly rationale: string;
}

interface CourseNgnDemoGridProps {
  readonly eyebrow?: string;
  /** H2 content. Accepts JSX so callers can inline accent spans. */
  readonly headline: ReactNode;
  readonly subline?: string;
  readonly cards: readonly CourseNgnDemoCard[];
}

export function CourseNgnDemoGrid({
  eyebrow = 'NGN coverage',
  headline,
  subline,
  cards,
}: CourseNgnDemoGridProps) {
  const initial = cards[0]?.id;
  const [activeId, setActiveId] = useState<string | undefined>(initial);
  if (cards.length === 0 || !initial) return null;
  const activeCard = cards.find((c) => c.id === activeId) ?? cards[0];
  if (!activeCard) return null;

  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="display-h2 mx-auto max-w-3xl">{headline}</h2>
          {subline ? (
            <p className="lead mx-auto text-center max-w-2xl">{subline}</p>
          ) : null}
        </header>

        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-[320px_1fr]">
          {/* Tab list — horizontal scroller on mobile, vertical sidebar on md+. */}
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="NGN item types"
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 scroll-fade-x md:mx-0 md:flex-col md:gap-2 md:overflow-visible md:px-0 md:pb-0 md:[mask-image:none]"
          >
            {cards.map((card) => {
              const isActive = card.id === activeCard.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  id={`${card.id}-tab`}
                  aria-selected={isActive}
                  aria-controls={`${card.id}-panel`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(card.id)}
                  className={cn(
                    'group relative shrink-0 rounded-2xl border px-4 py-3 text-left transition-colors md:shrink',
                    isActive
                      ? 'border-accent/50 bg-accent-soft/40 shadow-sm'
                      : 'border-border bg-card hover:border-accent/30 hover:bg-bg-tint/30',
                  )}
                >
                  {/* Left-edge accent stripe on active tab (md+ only). */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute left-0 top-3 bottom-3 hidden w-[3px] rounded-r-full transition-colors md:block',
                      isActive ? 'bg-accent' : 'bg-transparent',
                    )}
                  />
                  <p
                    className={cn(
                      'font-display text-sm leading-tight tracking-tight md:text-base',
                      isActive ? 'text-foreground' : 'text-foreground/90',
                    )}
                  >
                    {card.itemTypeLabel}
                  </p>
                  <p
                    className={cn(
                      'mt-1 font-mono text-[0.75rem] uppercase tracking-widest',
                      isActive ? 'text-accent' : 'text-muted-foreground',
                    )}
                  >
                    {card.category}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active demo panel. */}
          <article
            role="tabpanel"
            id={`${activeCard.id}-panel`}
            aria-labelledby={`${activeCard.id}-tab`}
            className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm"
          >
            <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border/60 bg-bg-tint/50 px-4 py-3 sm:px-5">
              <span className="font-mono text-[0.75rem] uppercase tracking-widest text-foreground">
                {activeCard.itemTypeLabel}
              </span>
              <span className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                {activeCard.bankCount}
              </span>
            </header>

            <div className="space-y-4 p-5 md:p-7">
              <p className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
                {activeCard.category}
              </p>
              <p className="text-sm leading-relaxed text-foreground md:text-base">
                {activeCard.stem}
              </p>

              <NgnDemoBody card={activeCard} />

              <div className="rounded-2xl border border-accent/30 bg-accent-soft/30 p-4 text-xs leading-relaxed text-foreground md:text-sm">
                <p className="flex items-center gap-1.5 font-mono text-[0.75rem] uppercase tracking-widest text-accent">
                  <CircleCheck size={11} strokeWidth={2.25} aria-hidden="true" />
                  Rationale
                </p>
                <p className="mt-1.5">{activeCard.rationale}</p>
              </div>
            </div>
          </article>
        </div>

        <p className="mx-auto max-w-2xl text-center font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
          Sample items · click any tab to swap the demo · full bank lives inside the platform
        </p>
      </div>
    </section>
  );
}

/**
 * Dispatches to the format-specific body sub-renderer based on the card's
 * `layout` tag. Keeps the per-format JSX local to each sub-component instead
 * of sprawling across the parent.
 */
function NgnDemoBody({ card }: { card: CourseNgnDemoCard }) {
  switch (card.layout) {
    case 'multi-select':
      return <MultiSelectBody options={card.options ?? []} />;
    case 'bowtie':
      return (
        <BowtieBody
          condition={card.bowtieCondition ?? ''}
          options={card.options ?? []}
        />
      );
    case 'cloze':
      return (
        <ClozeBody
          sentence={card.clozeSentence ?? ''}
          blanks={card.clozeBlanks ?? []}
          chips={card.clozeChips ?? []}
        />
      );
    case 'matrix':
      return (
        <MatrixBody
          columns={card.matrixColumns ?? []}
          rows={card.matrixRows ?? []}
        />
      );
    case 'trend':
      return <TrendBody series={card.trendSeries ?? []} />;
    case 'highlight':
      return <HighlightBody text={card.highlightText ?? ''} />;
    case 'cluster':
      return <ClusterBody steps={card.clusterSteps ?? []} />;
  }
}

/**
 * Reusable single-option row used by multi-select and bowtie layouts. Correct
 * options carry a success tint and a filled checkmark. Incorrect options stay
 * neutral. The `prefix` toggles the marker shape between a square (checkbox)
 * and a pill (chip).
 */
function OptionRow({
  text,
  correct,
  prefix,
}: {
  text: string;
  correct: boolean;
  prefix?: 'checkbox' | 'chip';
}) {
  return (
    <li
      className={cn(
        'flex items-start gap-2 rounded-lg border px-3 py-2 text-xs',
        correct
          ? 'border-success/40 bg-success/10 text-success-text'
          : 'border-border text-foreground',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'mt-0.5 grid h-4 w-4 shrink-0 place-items-center border',
          prefix === 'chip' ? 'rounded-full' : 'rounded',
          correct ? 'border-success bg-success text-background' : 'border-border',
        )}
      >
        {correct ? <Check size={10} strokeWidth={3} /> : null}
      </span>
      <span>{text}</span>
    </li>
  );
}

/** Body for "extended multiple response" (SATA) items — vertical checkbox list. */
function MultiSelectBody({
  options,
}: {
  options: readonly CourseNgnDemoOption[];
}) {
  return (
    <ul className="space-y-1.5">
      {options.map((opt, i) => (
        <OptionRow key={i} text={opt.text} correct={opt.correct} prefix="checkbox" />
      ))}
    </ul>
  );
}

/**
 * Body for bowtie items — three-zone layout matching the real NCSBN bowtie:
 * two action boxes on the LEFT, a condition box in the CENTER (the "knot"),
 * two monitor boxes on the RIGHT. SVG wings flanking the condition fill the
 * bowtie silhouette behind the boxes.
 *
 * Answered state: shows only the two correct action picks and the two
 * correct monitor picks (real exam doesn't display distractors in the slots
 * once they're filled). A small "Distractors not picked" row underneath
 * lists the wrong options, dimmed, so the demo still has the educational
 * "what wasn't right" beat.
 *
 * Mobile: collapses to a vertical stack — Actions, then Condition, then
 * Monitor — no wing SVG (the silhouette doesn't read at narrow widths).
 */
function BowtieBody({
  condition,
  options,
}: {
  condition: string;
  options: readonly CourseNgnDemoOption[];
}) {
  const actionsAll = options.slice(0, 4);
  const monitorsAll = options.slice(4, 8);
  const actionPicks = actionsAll.filter((o) => o.correct).slice(0, 2);
  const monitorPicks = monitorsAll.filter((o) => o.correct).slice(0, 2);
  const actionDistractors = actionsAll.filter((o) => !o.correct);
  const monitorDistractors = monitorsAll.filter((o) => !o.correct);

  return (
    <div className="space-y-3">
      {/* Mobile: vertical stack (no wings) */}
      <div className="space-y-3 md:hidden">
        <BowtieList label="Actions" items={actionPicks} />
        <BowtieConditionBox condition={condition} />
        <BowtieList label="Monitor for" items={monitorPicks} />
      </div>

      {/* Desktop: real bowtie shape — 4 corner boxes + center knot.
          Connecting dashed lines from each corner box converge on the matching
          corner of the condition box; the 4 diagonals trace the bowtie outline. */}
      <div className="relative hidden md:block">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <g
            stroke="color-mix(in oklch, var(--accent) 40%, transparent)"
            strokeWidth="0.4"
            strokeLinecap="round"
            fill="none"
          >
            {/* TL action → TL of condition */}
            <line x1="33" y1="25" x2="42" y2="34" />
            {/* BL action → BL of condition */}
            <line x1="33" y1="75" x2="42" y2="66" />
            {/* TR monitor → TR of condition */}
            <line x1="67" y1="25" x2="58" y2="34" />
            {/* BR monitor → BR of condition */}
            <line x1="67" y1="75" x2="58" y2="66" />
          </g>
        </svg>

        <div className="relative grid grid-cols-3 grid-rows-2 items-stretch gap-3">
          {/* Top-left: action pick #1 */}
          <BowtieCornerBox label="Action" item={actionPicks[0]} />
          {/* Center column spans both rows: the knot */}
          <div className="row-span-2 flex items-center justify-center">
            <BowtieConditionBox condition={condition} />
          </div>
          {/* Top-right: monitor pick #1 */}
          <BowtieCornerBox label="Monitor" item={monitorPicks[0]} />
          {/* Bottom-left: action pick #2 */}
          <BowtieCornerBox label="Action" item={actionPicks[1]} />
          {/* Bottom-right: monitor pick #2 */}
          <BowtieCornerBox label="Monitor" item={monitorPicks[1]} />
        </div>
      </div>

      {/* Distractor row — shows what the wrong options would have been. */}
      {actionDistractors.length + monitorDistractors.length > 0 ? (
        <div className="rounded-lg border border-dashed border-border bg-bg-tint/30 px-3 py-2">
          <p className="mb-1.5 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
            Distractors (not picked)
          </p>
          <div className="flex flex-wrap gap-1.5">
            {[...actionDistractors, ...monitorDistractors].map((d, i) => (
              <span
                key={i}
                className="inline-flex items-center rounded-full border border-border bg-card px-2.5 py-1 text-[0.75rem] text-muted-foreground line-through"
              >
                {d.text}
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** A single bowtie corner box (action or monitor pick). */
function BowtieCornerBox({
  label,
  item,
}: {
  label: string;
  item: CourseNgnDemoOption | undefined;
}) {
  if (!item) {
    return <div aria-hidden="true" />;
  }
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-success/40 bg-success/10 px-3 py-2.5 text-success-text">
      <span className="font-mono text-[0.75rem] uppercase tracking-widest opacity-80">
        {label}
      </span>
      <span className="flex items-start gap-1.5 text-xs">
        <Check
          size={11}
          strokeWidth={3}
          aria-hidden="true"
          className="mt-0.5 shrink-0"
        />
        {item.text}
      </span>
    </div>
  );
}

/** The center "knot" of the bowtie — the condition. */
function BowtieConditionBox({ condition }: { condition: string }) {
  return (
    <div className="relative z-10 rounded-2xl border-2 border-accent bg-card px-4 py-4 text-center shadow-md">
      <p className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
        Condition
      </p>
      <p className="mt-1 font-display text-sm leading-tight tracking-tight text-foreground">
        {condition}
      </p>
    </div>
  );
}

/** Vertical-stack fallback used by the bowtie's mobile layout. */
function BowtieList({
  label,
  items,
}: {
  label: string;
  items: readonly CourseNgnDemoOption[];
}) {
  return (
    <div>
      <p className="mb-1.5 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
        {label}
      </p>
      <ul className="space-y-1.5">
        {items.map((opt, i) => (
          <OptionRow key={i} text={opt.text} correct={opt.correct} prefix="chip" />
        ))}
      </ul>
    </div>
  );
}

// Hoisted regexes — split-once / match-once across renders (perf rule js-hoist-regexp).
const CLOZE_BLANK_PATTERN = /(\{\d+\})/g;
const CLOZE_BLANK_TOKEN = /^\{(\d+)\}$/;

/**
 * Body for cloze / drag-and-drop items. The sentence renders with the
 * answer chips INLINE at each blank position — matching how real NCSBN
 * cloze items display the filled-in form. The `{0}`, `{1}`, … markers in
 * `sentence` are replaced with the corresponding entries from `blanks`.
 *
 * Below the sentence, the chip pool shows all available options; correct
 * picks are tinted to match the inline blanks, distractors stay neutral.
 */
function ClozeBody({
  sentence,
  blanks,
  chips,
}: {
  sentence: string;
  blanks: readonly string[];
  chips: readonly string[];
}) {
  const parts = sentence.split(CLOZE_BLANK_PATTERN);
  return (
    <div className="space-y-3">
      <p className="rounded-xl border border-border bg-bg-tint/40 p-4 text-sm leading-8 text-foreground md:text-base">
        {parts.map((part, i) => {
          const match = part.match(CLOZE_BLANK_TOKEN);
          if (match) {
            const idx = Number.parseInt(match[1], 10);
            const value = blanks[idx];
            if (value === undefined) return null;
            return (
              <span
                key={i}
                className="mx-0.5 inline-flex items-center rounded-md border border-success/50 bg-success/15 px-2 py-0.5 font-mono text-[0.75rem] font-semibold uppercase tracking-wide text-success-text"
              >
                {value}
              </span>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </p>
      <div>
        <p className="mb-1.5 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
          Available chips (some are distractors)
        </p>
        <div className="flex flex-wrap gap-1.5">
          {chips.map((chip, i) => {
            const isCorrect = blanks.includes(chip);
            return (
              <span
                key={i}
                className={cn(
                  'inline-flex items-center rounded-full border px-2.5 py-1 text-[0.75rem]',
                  isCorrect
                    ? 'border-success/40 bg-success/10 text-success-text'
                    : 'border-border bg-card text-foreground',
                )}
              >
                {chip}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Body for matrix multiple-response items — a real `<table>` of findings × actions.
 * Each row indicates a clinical finding; columns are the candidate actions.
 * The correct cell per row carries a filled checkmark.
 */
function MatrixBody({
  columns,
  rows,
}: {
  columns: readonly string[];
  rows: readonly { readonly label: string; readonly correctColumn: number }[];
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <table className="w-full border-collapse text-left text-xs">
        <thead className="bg-bg-tint/50">
          <tr>
            <th className="px-2.5 py-2 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
              Finding
            </th>
            {columns.map((c) => (
              <th
                key={c}
                className="px-2.5 py-2 text-center font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-border/60">
              <td className="px-2.5 py-2 text-foreground">{row.label}</td>
              {columns.map((_, ci) => {
                const isCorrect = row.correctColumn === ci;
                return (
                  <td key={ci} className="px-2.5 py-2 text-center">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'inline-grid h-4 w-4 place-items-center rounded border',
                        isCorrect
                          ? 'border-success bg-success text-background'
                          : 'border-border',
                      )}
                    >
                      {isCorrect ? <Check size={10} strokeWidth={3} /> : null}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Body for trend items — a row of timestamped value pills. The flagged pill
 * is success-tinted, showing the early-warning reasoning these items test.
 */
function TrendBody({
  series,
}: {
  series: readonly { readonly time: string; readonly value: string; readonly flag?: boolean }[];
}) {
  return (
    <div className="space-y-2">
      <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
        Over the last shift
      </p>
      <div className="flex flex-wrap items-end gap-1.5">
        {series.map((point, i) => (
          <div
            key={i}
            className={cn(
              'flex flex-col items-center rounded-md border px-2 py-1.5',
              point.flag
                ? 'border-success/40 bg-success/10 text-success-text'
                : 'border-border text-foreground',
            )}
          >
            <span className="font-mono text-[0.75rem] uppercase tracking-widest opacity-70">
              {point.time}
            </span>
            <span className="font-display text-sm leading-none tracking-tight">
              {point.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Hoisted regex — split once per call, not per call site (perf rule js-hoist-regexp).
const HIGHLIGHT_PATTERN = /(\[\[mark\]\].*?\[\[\/mark\]\])/g;
const HIGHLIGHT_TOKEN = /^\[\[mark\]\](.*?)\[\[\/mark\]\]$/;

/**
 * Body for "highlight in text" items. Splits the source text on
 * `[[mark]]…[[/mark]]` tokens and renders matched spans as `<mark>` elements
 * tinted success — the findings a reader should have highlighted.
 */
function HighlightBody({ text }: { text: string }) {
  const parts = text.split(HIGHLIGHT_PATTERN);
  return (
    <div className="rounded-xl border border-border bg-bg-tint/40 p-3 text-xs leading-relaxed text-foreground">
      <p className="mb-1.5 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
        Chart note · findings requiring follow-up are highlighted
      </p>
      <p>
        {parts.map((part, i) => {
          const match = part.match(HIGHLIGHT_TOKEN);
          if (match) {
            return (
              <mark
                key={i}
                className="rounded bg-success/20 px-0.5 text-success-text"
              >
                {match[1]}
              </mark>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </p>
    </div>
  );
}

/**
 * Body for unfolding case-study cluster items. Renders the three CJMM stages
 * (recognize cues → analyze cues → prioritize / take action) as a numbered
 * ordered list, each step shown with its outcome.
 */
function ClusterBody({
  steps,
}: {
  steps: readonly { readonly label: string; readonly outcome: string }[];
}) {
  return (
    <ol className="space-y-2">
      {steps.map((s, i) => (
        <li
          key={i}
          className="flex items-start gap-2.5 rounded-lg border border-success/40 bg-success/10 px-3 py-2 text-xs"
        >
          <span
            aria-hidden="true"
            className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success font-mono text-[0.75rem] text-background"
          >
            {i + 1}
          </span>
          <div className="space-y-0.5">
            <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
              Step {i + 1} · {s.label}
            </p>
            <p className="text-success-text">{s.outcome}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
