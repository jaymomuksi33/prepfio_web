import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';
import { routes } from '@/modules/core/lib/routes';
import type { CourseColor } from '@/modules/courses/types';
import type { PricingCatalogEntry } from '@/modules/pricing/types';

interface CatalogStripProps {
  readonly entry: PricingCatalogEntry;
}

/**
 * One horizontal row for a single course in the catalog. Reads dense
 * — title + blurb on the left, price + duration chips center, link-out
 * CTA on the right. The "See plans" CTA navigates to the course's own
 * pricing section (`/${slug}#pricing`) where the full tier matrix lives.
 *
 * Server-compatible — uses a plain `<Link>` and CSS custom property for
 * per-course accent color. No client state.
 */
export function CatalogStrip({ entry }: CatalogStripProps) {
  const accentStyle: React.CSSProperties & Record<'--course-color', string> = {
    '--course-color': courseColorToOklch(entry.color),
  };

  const hasDiscount = !!entry.fromOriginal && entry.fromOriginal > entry.fromPrice;
  const savingsDollars =
    entry.fromOriginal != null && entry.fromOriginal > entry.fromPrice
      ? entry.fromOriginal - entry.fromPrice
      : 0;

  return (
    <li style={accentStyle} className="group">
      <Link
        href={routes.coursePricing(entry.slug)}
        prefetch={false}
        className={cn(
          'relative isolate flex w-full overflow-hidden rounded-2xl border border-border bg-card transition-all',
          'hover:-translate-y-0.5 hover:border-[var(--course-color)]/60 hover:shadow-md',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--course-color)] focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        )}
      >
        {/* Left accent rail — pure visual, hidden from a11y tree */}
        <span
          aria-hidden="true"
          className="w-1 shrink-0 bg-[var(--course-color)] opacity-70 group-hover:opacity-100"
        />

        <div className="grid w-full gap-4 p-5 md:p-6 lg:grid-cols-[1fr_auto_auto] lg:items-center lg:gap-8">
          {/* Title + blurb */}
          <div className="min-w-0 space-y-2">
            <div className="flex items-baseline gap-3">
              <h3 className="truncate font-display text-xl tracking-tight text-foreground md:text-2xl">
                {entry.title}
              </h3>
              {hasDiscount && entry.maxSavingsPct >= 20 ? (
                <span className="shrink-0 rounded-full bg-success/15 px-2 py-0.5 font-mono text-[0.65rem] font-semibold uppercase tracking-widest text-success-text">
                  Save {entry.maxSavingsPct}%
                </span>
              ) : null}
            </div>
            <p className="text-sm leading-snug text-ink-soft md:text-md md:leading-relaxed">
              {entry.blurb}
            </p>
            <ul className="flex flex-wrap gap-1.5 pt-1">
              {entry.durations.map((d) => (
                <li
                  key={d}
                  className="rounded-full border border-border bg-bg-tint/60 px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground"
                >
                  {d}-day
                </li>
              ))}
              <li className="rounded-full border border-border bg-bg-tint/60 px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                {entry.tierCount} {entry.tierCount === 1 ? 'tier' : 'tiers'}
              </li>
              {entry.headline ? (
                <li className="rounded-full border border-success/40 bg-success/10 px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-widest text-success-text">
                  {entry.headline}
                </li>
              ) : null}
            </ul>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 lg:flex-col lg:items-end lg:gap-1">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                From
              </span>
              {hasDiscount ? (
                <span className="font-mono text-sm text-muted-foreground line-through decoration-2 decoration-destructive/60">
                  ${entry.fromOriginal}
                </span>
              ) : null}
              <span className="font-display text-3xl leading-none tracking-tight tabular-nums text-foreground md:text-4xl">
                ${entry.fromPrice}
              </span>
            </div>
            {hasDiscount ? (
              <span className="font-mono text-[0.65rem] uppercase tracking-widest text-success-text">
                Save ${savingsDollars}
              </span>
            ) : null}
          </div>

          {/* CTA */}
          <div className="flex items-center">
            <span
              className={cn(
                'inline-flex items-center gap-2 rounded-full border border-border bg-transparent px-5 py-2.5 text-sm font-semibold text-foreground transition-all',
                'group-hover:border-[var(--course-color)] group-hover:bg-[var(--course-color)] group-hover:text-background',
              )}
            >
              See plans
              <ArrowRight
                size={14}
                strokeWidth={2.5}
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
}

// Course family colors are sourced from the design-token palette in
// globals.css (`--exam-{color}-fg`) so they swap between dark + light
// themes alongside the rest of the system. Maps the course-color string
// → CSS variable reference (string so it composes inside Tailwind
// arbitrary-value classes like `bg-[var(--course-color)]`).
function courseColorToOklch(color: CourseColor): string {
  switch (color) {
    case 'blue':
      return 'var(--exam-blue-fg)';
    case 'violet':
      return 'var(--exam-violet-fg)';
    case 'emerald':
      return 'var(--exam-emerald-fg)';
    case 'amber':
      return 'var(--exam-amber-fg)';
    case 'rose':
      return 'var(--exam-rose-fg)';
    case 'sky':
      return 'var(--exam-sky-fg)';
  }
}
