import { Check } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';
import { CourseBadge, badgeVariantFor } from '@/modules/courses/components/ui/course-badge';
import type {
  CourseComparisonRow,
  CoursePricingTier,
} from '@/modules/courses/types';

interface CourseComparisonTableProps {
  tiers: readonly CoursePricingTier[];
  rows: readonly CourseComparisonRow[];
}

export function CourseComparisonTable({ tiers, rows }: CourseComparisonTableProps) {
  if (tiers.length === 0 || rows.length === 0) return null;
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Compare every plan</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            All the details. <span className="display-accent">No clicking around.</span>
          </h2>
        </header>

        {/* Desktop / tablet — proper table with sticky header */}
        <div className="hidden overflow-hidden rounded-3xl border border-border md:block">
          <table className="w-full text-sm">
            <thead className="bg-bg-deep">
              <tr>
                <th
                  scope="col"
                  className="w-1/4 px-5 py-4 text-left font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground"
                >
                  Feature
                </th>
                {tiers.map((t) => (
                  <th
                    key={t.id}
                    scope="col"
                    className="px-5 py-4 text-left align-top"
                  >
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-base font-semibold tracking-tight text-foreground">
                          {t.name}
                        </span>
                        {t.badge ? (
                          <CourseBadge size="sm" variant={badgeVariantFor(t.badge)}>
                            {t.badge}
                          </CourseBadge>
                        ) : null}
                      </div>
                      <span className="text-xs font-normal text-muted-foreground">
                        {t.description}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIdx) => (
                <tr
                  key={row.id}
                  className={cn(
                    'border-t border-border transition-colors',
                    rowIdx % 2 === 0 ? 'bg-card' : 'bg-card/50',
                    'hover:bg-accent-soft/30',
                  )}
                >
                  <th
                    scope="row"
                    className="px-5 py-4 text-left text-sm font-medium text-foreground"
                  >
                    {row.label}
                  </th>
                  {tiers.map((t) => {
                    const cell = row.cells.find((c) => c.tierId === t.id);
                    const isDash = !cell || cell.value === '—';
                    return (
                      <td
                        key={t.id}
                        className={cn(
                          'px-5 py-4 text-sm',
                          isDash ? 'text-muted-foreground' : 'text-foreground',
                        )}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          {!isDash && row.id.includes('guarantee') ? (
                            <Check
                              size={14}
                              strokeWidth={2.5}
                              className="text-accent"
                              aria-hidden="true"
                            />
                          ) : null}
                          {cell?.value ?? '—'}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile — one card per tier with all rows beneath */}
        <ul className="grid gap-4 md:hidden">
          {tiers.map((t) => (
            <li
              key={t.id}
              className="rounded-3xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="mb-4 flex items-center gap-2">
                <span className="font-display text-lg tracking-tight">{t.name}</span>
                {t.badge ? (
                  <CourseBadge size="sm" variant={badgeVariantFor(t.badge)}>
                    {t.badge}
                  </CourseBadge>
                ) : null}
              </div>
              <p className="mb-4 text-xs text-muted-foreground">{t.description}</p>
              <dl className="space-y-2.5">
                {rows.map((r) => {
                  const cell = r.cells.find((c) => c.tierId === t.id);
                  return (
                    <div
                      key={r.id}
                      className="flex items-baseline justify-between gap-3 border-t border-border/60 pt-2.5 first:border-0 first:pt-0"
                    >
                      <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                        {r.label}
                      </dt>
                      <dd className="text-right text-sm font-medium">
                        {cell?.value ?? '—'}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
