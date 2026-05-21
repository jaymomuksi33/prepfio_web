'use client';

import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { useMemo, useState } from 'react';
import { cn } from '@/modules/core/lib/cn';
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
 * Vertical-tab catalog browser.
 *
 * Desktop: sticky vertical sidebar on the left, dense horizontal strips on
 * the right. Each strip links to its course's own `#pricing` section.
 * Mobile: tabs collapse into a horizontal scroll-chip rail above the strips.
 *
 * Default tab is `nclex` when present — it's the headline product. Local
 * state only; URL-hash deep-linking is a deliberate follow-up (would need
 * `useSyncExternalStore` to satisfy the React Compiler rule, plus a
 * manual `hashchange` dispatch on `history.replaceState` to avoid scroll).
 */
export function CatalogTabs({ catalog }: CatalogTabsProps) {
  const byFamily = useMemo(() => groupByFamily(catalog), [catalog]);
  const familiesWithEntries = useMemo(
    () => EXAM_FAMILY_ORDER.filter((f) => (byFamily.get(f)?.length ?? 0) > 0),
    [byFamily],
  );

  const defaultFamily: ExamFamily =
    familiesWithEntries.find((f) => f === 'nclex') ??
    familiesWithEntries[0] ??
    'nclex';

  const [active, setActive] = useState<ExamFamily>(defaultFamily);

  const handleValueChange = (value: string) => {
    if (isExamFamily(value)) setActive(value);
  };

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
            Tap an exam family on the left — open the course&apos;s full pricing on the
            right. Same prices everywhere. No upsells in the funnel.
          </p>
        </header>

        <BaseTabs.Root
          value={active}
          onValueChange={handleValueChange}
          className="grid gap-6 lg:grid-cols-[260px_1fr] lg:gap-10"
        >
          <TabNav byFamily={byFamily} familiesWithEntries={familiesWithEntries} />

          <div>
            {familiesWithEntries.map((family) => (
              <BaseTabs.Panel
                key={family}
                value={family}
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
              >
                <FamilyPanel family={family} entries={byFamily.get(family) ?? []} />
              </BaseTabs.Panel>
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
        const fromPrice = Math.min(...entries.map((e) => e.fromPrice));

        return (
          <BaseTabs.Tab
            key={family}
            value={family}
            className={cn(
              // Mobile chip
              'group relative shrink-0 rounded-full border border-border bg-card px-4 py-2 text-left transition-all',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              'data-[selected]:border-accent data-[selected]:bg-accent data-[selected]:text-accent-foreground data-[selected]:shadow-glow',
              // Desktop sidebar row
              'lg:flex lg:w-full lg:items-center lg:justify-between lg:gap-3 lg:rounded-2xl lg:border-0 lg:bg-transparent lg:px-4 lg:py-3 lg:shadow-none',
              'lg:hover:bg-bg-tint/60 lg:data-[selected]:bg-bg-tint lg:data-[selected]:shadow-sm',
            )}
          >
            {/* Active rail — desktop only, painted via a pseudo via data attr */}
            <span
              aria-hidden="true"
              className="hidden lg:absolute lg:left-0 lg:top-2 lg:bottom-2 lg:w-1 lg:rounded-r-full lg:bg-accent lg:opacity-0 lg:transition-opacity group-data-[selected]:lg:opacity-100"
            />

            <span className="flex items-center gap-2 whitespace-nowrap text-sm font-medium lg:gap-3">
              <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground group-data-[selected]:text-current lg:w-6">
                {`0${idx + 1}`.slice(-2)}
              </span>
              <span className="font-display tracking-tight">{EXAM_FAMILY_LABEL[family]}</span>
            </span>

            <span className="ml-2 hidden font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground group-data-[selected]:text-current lg:flex lg:flex-col lg:items-end lg:leading-tight">
              <span>{entries.length}</span>
              <span>from ${fromPrice}</span>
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
