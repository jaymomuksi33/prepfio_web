import { ChevronDown, ChevronRight } from 'lucide-react';
import {
  EXAM_FAMILY_LABEL,
  EXAM_FAMILY_ORDER,
  type ExamFamily,
  type PricingCatalogEntry,
} from '@/modules/pricing/types';

interface FamilySummary {
  readonly family: ExamFamily;
  readonly courseCount: number;
  readonly fromPrice: number;
  readonly maxPrice: number;
  readonly tiersRange: string;
  readonly durations: string;
}

interface PricingComparisonDrawerProps {
  readonly catalog: readonly PricingCatalogEntry[];
}

/**
 * A native `<details>` drawer for the "see the whole catalog at a glance"
 * use case. Aggregates the catalog into one row per exam family — that's the
 * level of comparison most buyers actually want before they commit to a path.
 * No JS state needed; browsers handle keyboard, focus, and toggle.
 */
export function PricingComparisonDrawer({ catalog }: PricingComparisonDrawerProps) {
  const summaries = buildSummaries(catalog);

  return (
    <section className="section section-tint">
      <div className="container max-w-5xl">
        <details className="group rounded-3xl border border-border bg-card shadow-sm">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl px-6 py-5 transition-colors hover:bg-bg-tint/60 md:px-8 [&::-webkit-details-marker]:hidden">
            <div>
              <span className="font-mono text-[0.7rem] uppercase tracking-widest text-accent">
                At a glance
              </span>
              <p className="mt-1 font-display text-xl tracking-tight md:text-2xl">
                Compare every exam family
              </p>
            </div>
            <ChevronDown
              size={20}
              strokeWidth={2.5}
              className="shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>

          <div className="border-t border-border px-2 py-4 md:px-4 md:py-6">
            {/* Desktop table */}
            <table className="hidden w-full text-sm md:table">
              <thead>
                <tr className="text-left font-mono text-[0.68rem] uppercase tracking-widest text-muted-foreground">
                  <th className="px-4 py-2">Exam family</th>
                  <th className="px-4 py-2 text-right">Courses</th>
                  <th className="px-4 py-2 text-right">Starts at</th>
                  <th className="px-4 py-2 text-right">Top of range</th>
                  <th className="px-4 py-2">Tiers</th>
                  <th className="px-4 py-2">Access windows</th>
                </tr>
              </thead>
              <tbody>
                {summaries.map((s) => (
                  <tr
                    key={s.family}
                    className="border-t border-border/60 transition-colors hover:bg-bg-tint/50"
                  >
                    <td className="px-4 py-3">
                      <a
                        href="#pricing-catalog"
                        className="inline-flex items-center gap-1.5 font-display text-base tracking-tight hover:text-accent"
                      >
                        {EXAM_FAMILY_LABEL[s.family]}
                        <ChevronRight size={14} strokeWidth={2.5} aria-hidden="true" />
                      </a>
                    </td>
                    <td className="px-4 py-3 text-right text-ink-soft tabular-nums">
                      {s.courseCount}
                    </td>
                    <td className="px-4 py-3 text-right font-display text-base tabular-nums">
                      ${s.fromPrice}
                    </td>
                    <td className="px-4 py-3 text-right text-ink-soft tabular-nums">
                      ${s.maxPrice}
                    </td>
                    <td className="px-4 py-3 text-ink-soft">{s.tiersRange}</td>
                    <td className="px-4 py-3 text-ink-soft">{s.durations}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile stacked cards */}
            <ul className="space-y-3 px-2 md:hidden">
              {summaries.map((s) => (
                <li
                  key={s.family}
                  className="rounded-2xl border border-border/60 bg-bg-tint/40 p-4"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-display text-base tracking-tight">
                      {EXAM_FAMILY_LABEL[s.family]}
                    </p>
                    <p className="font-display text-lg tabular-nums">
                      from ${s.fromPrice}
                    </p>
                  </div>
                  <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                    <dt className="text-muted-foreground">Courses</dt>
                    <dd className="text-right text-ink-soft tabular-nums">
                      {s.courseCount}
                    </dd>
                    <dt className="text-muted-foreground">Top of range</dt>
                    <dd className="text-right text-ink-soft tabular-nums">
                      ${s.maxPrice}
                    </dd>
                    <dt className="text-muted-foreground">Tiers</dt>
                    <dd className="text-right text-ink-soft">{s.tiersRange}</dd>
                    <dt className="text-muted-foreground">Access windows</dt>
                    <dd className="text-right text-ink-soft">{s.durations}</dd>
                  </dl>
                </li>
              ))}
            </ul>
          </div>
        </details>
      </div>
    </section>
  );
}

function buildSummaries(
  catalog: readonly PricingCatalogEntry[],
): readonly FamilySummary[] {
  return EXAM_FAMILY_ORDER.map((family) => {
    const entries = catalog.filter((e) => e.family === family);
    if (entries.length === 0) return null;

    const fromPrice = Math.min(...entries.map((e) => e.fromPrice));
    // "Top of range" is the highest fromPrice among courses in this family —
    // a rough proxy for the premium product without claiming a top-tier price
    // we'd have to track separately.
    const maxPrice = Math.max(...entries.map((e) => e.fromPrice));

    const tierMin = Math.min(...entries.map((e) => e.tierCount));
    const tierMax = Math.max(...entries.map((e) => e.tierCount));
    const tiersRange = tierMin === tierMax ? `${tierMin}` : `${tierMin}–${tierMax}`;

    const allDurations = new Set<string>();
    for (const e of entries) for (const d of e.durations) allDurations.add(d);
    const durationsSorted = Array.from(allDurations).sort(
      (a, b) => Number(a) - Number(b),
    );
    const durations = durationsSorted.map((d) => `${d}d`).join(' · ');

    return {
      family,
      courseCount: entries.length,
      fromPrice,
      maxPrice,
      tiersRange,
      durations,
    } satisfies FamilySummary;
  }).filter((s): s is FamilySummary => s !== null);
}
