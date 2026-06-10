'use client';

import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { useCallback, useMemo } from 'react';
import { cn } from '@/modules/core/lib/cn';
import { useScrollSpy } from '@/modules/core/hooks/use-scroll-spy';
import {
  EXAM_FAMILY_LABEL,
  EXAM_FAMILY_ORDER,
  type ExamFamily,
  type PricingCatalogEntry,
} from '@/modules/pricing/types';
import { CatalogStrip } from './catalog-strip';

interface CatalogTabsProps {
  readonly catalog: readonly PricingCatalogEntry[];
}

/**
 * Scroll-driven vertical-tab catalog browser.
 *
 * Desktop: sticky vertical sidebar on the left, vertically-stacked panels
 * on the right. The active tab follows scroll position via IntersectionObserver
 * (`useScrollSpy`) — as the user reads down the page, the sidebar's active
 * state animates to the family currently in view. Clicking a tab smooth-
 * scrolls to its panel.
 *
 * Mobile: collapses to a horizontal scroll-chip rail. Panels still stack
 * vertically below. Scroll-spy still fires but the rail isn't sticky, so
 * the visual feedback is less obvious — that's fine; mobile users tend to
 * scroll linearly and don't need the spy as much.
 *
 * The panels are rendered as a plain `<div id>` stack (NOT `BaseTabs.Panel`)
 * because Base UI's tabs hide inactive panels — which would break scroll-spy.
 * Base UI's role here is the sidebar's a11y semantics (keyboard nav,
 * `aria-selected`, `role="tab"`) + the controlled `value` API the scroll-spy
 * drives.
 */
export function CatalogTabs({ catalog }: CatalogTabsProps) {
  const byFamily = useMemo(() => groupByFamily(catalog), [catalog]);
  const familiesWithEntries = useMemo(
    () => EXAM_FAMILY_ORDER.filter((f) => (byFamily.get(f)?.length ?? 0) > 0),
    [byFamily],
  );

  const ids = useMemo(
    () => familiesWithEntries.map(panelIdFor),
    [familiesWithEntries],
  );
  const spyActive = useScrollSpy({ ids });

  const defaultFamily: ExamFamily =
    familiesWithEntries.find((f) => f === 'nclex') ??
    familiesWithEntries[0] ??
    'nclex';

  const active: ExamFamily =
    spyActive !== null && isPanelId(spyActive)
      ? familyFromPanelId(spyActive)
      : defaultFamily;

  const handleValueChange = useCallback((value: string) => {
    if (!isExamFamily(value)) return;
    const el = document.getElementById(panelIdFor(value));
    if (el === null) return;
    // Native smooth-scroll; the scroll-spy hook will catch up and update
    // the active state once the panel enters the spy band.
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  if (familiesWithEntries.length === 0) {
    return null;
  }

  return (
    <section id="pricing-catalog" className="section scroll-mt-24">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Pick your exam · See plans</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            One catalog.{' '}
            <span className="display-accent">Every plan, side-by-side.</span>
          </h2>
          <p className="lead mx-auto text-center">
            Scroll through every family — the sidebar follows along. No upsells in the funnel,
            no hidden tiers — one Bundle per exam, priced by how long you need it.
          </p>
        </header>

        <BaseTabs.Root
          value={active}
          onValueChange={handleValueChange}
          className="grid gap-6 lg:grid-cols-[260px_1fr] lg:gap-10"
        >
          <TabNav byFamily={byFamily} familiesWithEntries={familiesWithEntries} />

          {/* Stacked panels — NOT BaseTabs.Panel, since we want them all
              visible at once for scroll-spy to read. Each panel anchors to
              `panelIdFor(family)` for click-to-scroll + spy observation. */}
          <div className="space-y-16">
            {familiesWithEntries.map((family) => (
              <div
                key={family}
                id={panelIdFor(family)}
                className="scroll-mt-24 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
              >
                <FamilyPanel family={family} entries={byFamily.get(family) ?? []} />
              </div>
            ))}
          </div>
        </BaseTabs.Root>
      </div>
    </section>
  );
}

interface TabNavProps {
  readonly byFamily: Map<ExamFamily, PricingCatalogEntry[]>;
  readonly familiesWithEntries: readonly ExamFamily[];
}

function TabNav({ byFamily, familiesWithEntries }: TabNavProps) {
  return (
    <BaseTabs.List
      className={cn(
        // Mobile: horizontal scroll-chip rail with fade-edge affordance.
        '-mx-4 flex gap-2 overflow-x-auto px-4 py-2 scroll-fade-x',
        // Desktop: sticky vertical sidebar (drop fade-mask when vertical).
        'lg:sticky lg:top-24 lg:m-0 lg:flex-col lg:gap-1 lg:self-start lg:overflow-visible lg:px-0 lg:[mask-image:none]',
      )}
    >
      {familiesWithEntries.map((family, idx) => {
        const entries = byFamily.get(family) ?? [];

        return (
          <BaseTabs.Tab
            key={family}
            value={family}
            className={cn(
              // Base — mobile chip
              'group relative shrink-0 rounded-full border border-border bg-card px-5 py-2.5 text-left transition-all',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              // ACTIVE — subtle cyan tint + cyan border (matches the site's
              // eyebrow-pill aesthetic, not a custom new color block). Text
              // stays at full foreground contrast so it always reads.
              'data-[active]:border-accent data-[active]:bg-accent/15',
              // Desktop — vertical sidebar row layout
              'lg:flex lg:w-full lg:items-center lg:justify-between lg:gap-4 lg:rounded-2xl lg:border lg:border-transparent lg:bg-transparent lg:px-5 lg:py-4',
              'lg:hover:bg-bg-tint/60 lg:hover:border-border',
              // Desktop active — drop border (rail strip carries the indicator)
              'lg:data-[active]:border-transparent lg:data-[active]:bg-accent/10',
            )}
          >
            {/* Active rail — vertical cyan bar on the left edge, desktop only */}
            <span
              aria-hidden="true"
              className="hidden lg:absolute lg:left-0 lg:top-2 lg:bottom-2 lg:w-1 lg:rounded-r-full lg:bg-accent lg:opacity-0 lg:transition-opacity group-data-[active]:lg:opacity-100"
            />

            <span className="flex items-center gap-3 whitespace-nowrap lg:gap-4">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground tabular-nums transition-colors group-data-[active]:text-accent lg:w-7">
                {`0${idx + 1}`.slice(-2)}
              </span>
              <span className="font-display text-base font-medium tracking-tight text-foreground lg:text-lg">
                {EXAM_FAMILY_LABEL[family]}
              </span>
            </span>

            <span className="ml-2 hidden font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors group-data-[active]:text-accent lg:flex lg:items-center">
              {entries.length}
            </span>
          </BaseTabs.Tab>
        );
      })}
    </BaseTabs.List>
  );
}

interface FamilyPanelProps {
  readonly family: ExamFamily;
  readonly entries: readonly PricingCatalogEntry[];
}

function FamilyPanel({ family, entries }: FamilyPanelProps) {
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-border/60 pb-3">
        <h3 className="font-display text-2xl tracking-tight md:text-3xl">
          {EXAM_FAMILY_LABEL[family]}
        </h3>
        <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
          {entries.length} {entries.length === 1 ? 'course' : 'courses'} · From $
          {Math.min(...entries.map((e) => e.fromPrice))}
        </span>
      </header>

      <ul className="space-y-3 md:space-y-4">
        {entries.map((entry) => (
          <CatalogStrip key={entry.slug} entry={entry} />
        ))}
      </ul>
    </div>
  );
}

/** Prefix used so panel ids don't collide with other anchored sections. */
const PANEL_ID_PREFIX = 'pricing-family-';

function panelIdFor(family: ExamFamily): string {
  return `${PANEL_ID_PREFIX}${family}`;
}

function isPanelId(value: string): boolean {
  return value.startsWith(PANEL_ID_PREFIX);
}

function familyFromPanelId(id: string): ExamFamily {
  const family = id.slice(PANEL_ID_PREFIX.length);
  return isExamFamily(family) ? family : 'nclex';
}

function groupByFamily(
  catalog: readonly PricingCatalogEntry[],
): Map<ExamFamily, PricingCatalogEntry[]> {
  const map = new Map<ExamFamily, PricingCatalogEntry[]>();
  for (const f of EXAM_FAMILY_ORDER) map.set(f, []);
  for (const e of catalog) map.get(e.family)?.push(e);
  return map;
}

function isExamFamily(value: string): value is ExamFamily {
  return (EXAM_FAMILY_ORDER as readonly string[]).includes(value);
}
