'use client';

import { ArrowRight } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';
import type { CourseColor } from '@/modules/courses/types';
import type { PricingCatalogEntry } from '@/modules/pricing/types';

interface CatalogCardProps {
  readonly entry: PricingCatalogEntry;
  readonly isSelected: boolean;
  readonly onSelect: (slug: string) => void;
}

/**
 * Single uniform pricing-catalog card. Same layout for every course — no
 * "feature" / "wide" / "compact" variants. The course's brand color drives
 * the `--course-color` CSS custom property, painting the accent rail and
 * hover/focus states without baking 6 colors into a Tailwind safelist.
 */
export function CatalogCard({ entry, isSelected, onSelect }: CatalogCardProps) {
  const accentStyle = {
    ['--course-color' as string]: courseColorToOklch(entry.color),
  } as React.CSSProperties;

  const hasDiscount = !!entry.fromOriginal && entry.fromOriginal > entry.fromPrice;
  const savingsDollars = hasDiscount
    ? (entry.fromOriginal as number) - entry.fromPrice
    : 0;

  return (
    <article
      style={accentStyle}
      className={cn(
        'group relative isolate flex h-full w-full flex-col overflow-hidden rounded-3xl border bg-card p-6 shadow-sm transition-all',
        'hover:-translate-y-0.5 hover:shadow-md',
        'focus-within:ring-2 focus-within:ring-[var(--course-color)]/40',
        isSelected
          ? 'border-[var(--course-color)] shadow-[0_0_0_1px_var(--course-color),0_24px_60px_-20px_var(--course-color)]'
          : 'border-border hover:border-[var(--course-color)]/40',
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[var(--course-color)] to-transparent opacity-60"
      />

      <header className="flex items-start justify-between gap-3">
        <h3 className="font-display text-2xl tracking-tight text-foreground">
          {entry.title}
        </h3>
        {hasDiscount && entry.maxSavingsPct >= 20 ? (
          <span className="shrink-0 rounded-full bg-success/15 px-2.5 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-widest text-success">
            Save {entry.maxSavingsPct}%
          </span>
        ) : null}
      </header>

      <p className="mt-3 text-sm leading-snug text-ink-soft">{entry.blurb}</p>

      <div className="mt-6 flex items-baseline gap-2">
        <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
          From
        </span>
        {hasDiscount ? (
          <span className="font-mono text-sm text-muted-foreground line-through decoration-2 decoration-destructive/60">
            ${entry.fromOriginal}
          </span>
        ) : null}
        <span className="font-display text-4xl leading-none tracking-tight tabular-nums text-foreground">
          ${entry.fromPrice}
        </span>
      </div>

      {hasDiscount ? (
        <p className="mt-1.5 font-mono text-[0.7rem] uppercase tracking-widest text-success">
          Save ${savingsDollars}
        </p>
      ) : null}

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {entry.durations.map((d) => (
          <li
            key={d}
            className="rounded-full border border-border bg-bg-tint/60 px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-widest text-muted-foreground"
          >
            {d}-day
          </li>
        ))}
        <li className="rounded-full border border-border bg-bg-tint/60 px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-widest text-muted-foreground">
          {entry.tierCount} {entry.tierCount === 1 ? 'tier' : 'tiers'}
        </li>
      </ul>

      <div className="mt-auto flex items-center justify-between gap-4 pt-6">
        <button
          type="button"
          onClick={() => onSelect(entry.slug)}
          className={cn(
            'inline-flex items-center gap-2 rounded-full font-semibold transition-all',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--course-color)] focus-visible:ring-offset-2 focus-visible:ring-offset-background',
            isSelected
              ? 'bg-[var(--course-color)] px-5 py-2.5 text-sm text-background shadow-md'
              : 'border border-border bg-transparent px-5 py-2.5 text-sm text-foreground hover:border-[var(--course-color)]/60 hover:bg-[var(--course-color)]/10',
          )}
          aria-expanded={isSelected}
          aria-controls={`tier-panel-${entry.slug}`}
        >
          {isSelected ? 'Hide plans' : 'See plans'}
          <ArrowRight
            size={14}
            strokeWidth={2.5}
            className={cn('transition-transform', isSelected && 'rotate-90')}
          />
        </button>

        {entry.headline ? (
          <span className="hidden text-[0.7rem] uppercase tracking-widest text-muted-foreground sm:inline">
            {entry.headline}
          </span>
        ) : null}
      </div>
    </article>
  );
}

function courseColorToOklch(color: CourseColor): string {
  switch (color) {
    case 'cyan':
      return 'oklch(0.78 0.13 200)';
    case 'violet':
      return 'oklch(0.7 0.18 290)';
    case 'emerald':
      return 'oklch(0.74 0.14 165)';
    case 'amber':
      return 'oklch(0.82 0.16 85)';
    case 'rose':
      return 'oklch(0.72 0.18 15)';
    case 'sky':
      return 'oklch(0.74 0.14 230)';
  }
}
