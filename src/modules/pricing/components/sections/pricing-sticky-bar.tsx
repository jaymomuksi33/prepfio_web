'use client';

import { ArrowRight } from 'lucide-react';
import type { PricingCatalogEntry } from '@/modules/pricing/types';

interface PricingStickyBarProps {
  readonly selected: PricingCatalogEntry | null;
  readonly onScrollToCatalog: () => void;
  readonly onScrollToTiers: () => void;
}

/**
 * Mobile-only sticky bar pinned to the viewport bottom. Two states:
 *  - no selection → "Choose your course" routes to the catalog grid
 *  - selected     → shows the chosen course + "from $X" and routes to the
 *                   open tier panel.
 *
 * Desktop hides this entirely — the catalog grid and tier panel are already
 * in-flow above the fold on lg.
 */
export function PricingStickyBar({
  selected,
  onScrollToCatalog,
  onScrollToTiers,
}: PricingStickyBarProps) {
  const hasSelection = selected !== null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="pointer-events-auto mx-auto flex w-full max-w-md items-center gap-3 rounded-full border border-border bg-card/95 p-1.5 pl-4 shadow-xl backdrop-blur">
        <div className="min-w-0 flex-1">
          {hasSelection ? (
            <>
              <p className="truncate font-display text-sm tracking-tight text-foreground">
                {selected!.title}
              </p>
              <p className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                From ${selected!.fromPrice}
                {selected!.fromOriginal && selected!.fromOriginal > selected!.fromPrice ? (
                  <span className="ml-1 text-muted-foreground/70 line-through">
                    ${selected!.fromOriginal}
                  </span>
                ) : null}
              </p>
            </>
          ) : (
            <>
              <p className="font-display text-sm tracking-tight text-foreground">
                11 courses · from $29
              </p>
              <p className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                Tap a course to see plans
              </p>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={hasSelection ? onScrollToTiers : onScrollToCatalog}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground shadow-md hover:brightness-105 active:translate-y-px"
        >
          {hasSelection ? 'See plans' : 'Choose course'}
          <ArrowRight size={14} strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
