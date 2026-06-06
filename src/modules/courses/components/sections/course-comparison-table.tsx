import { Check } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';
import { CourseBadge, badgeVariantFor } from '@/modules/courses/components/ui/course-badge';
import type {
  CourseComparisonColumn,
  CourseComparisonRow,
  CoursePricingTier,
} from '@/modules/courses/types';

interface CourseComparisonTableProps {
  tiers: readonly CoursePricingTier[];
  rows: readonly CourseComparisonRow[];
  /**
   * Optional explicit columns. When omitted, the table mirrors the purchasable
   * pricing tiers (the common case). Pass this to include a column that isn't
   * for sale — e.g. an aspirational "+ Tutor" column flagged "Coming soon" —
   * without it polluting the pricing cards.
   */
  columns?: readonly CourseComparisonColumn[];
}

/** Projects a pricing tier onto the comparison-column shape used for headers. */
function tierToColumn(tier: CoursePricingTier): CourseComparisonColumn {
  return {
    id: tier.id,
    name: tier.name,
    description: tier.description,
    ...(tier.badge ? { badge: tier.badge } : {}),
  };
}

export function CourseComparisonTable({ tiers, rows, columns }: CourseComparisonTableProps) {
  const cols = columns && columns.length > 0 ? columns : tiers.map(tierToColumn);
  if (cols.length === 0 || rows.length === 0) return null;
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
                {cols.map((col) => (
                  <th
                    key={col.id}
                    scope="col"
                    className="px-5 py-4 text-left align-top"
                  >
                    <div className="flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-base font-semibold tracking-tight text-foreground">
                          {col.name}
                        </span>
                        {col.badge ? (
                          <CourseBadge size="sm" variant={badgeVariantFor(col.badge)}>
                            {col.badge}
                          </CourseBadge>
                        ) : null}
                        {col.note ? (
                          <span className="rounded-full border border-border bg-bg-deep px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
                            {col.note}
                          </span>
                        ) : null}
                      </div>
                      <span className="text-xs font-normal text-muted-foreground">
                        {col.description}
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
                  {cols.map((col) => {
                    const cell = row.cells.find((c) => c.tierId === col.id);
                    const isDash = !cell || cell.value === '—';
                    return (
                      <td
                        key={col.id}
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
          {cols.map((col) => (
            <li
              key={col.id}
              className="rounded-3xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="font-display text-lg tracking-tight">{col.name}</span>
                {col.badge ? (
                  <CourseBadge size="sm" variant={badgeVariantFor(col.badge)}>
                    {col.badge}
                  </CourseBadge>
                ) : null}
                {col.note ? (
                  <span className="rounded-full border border-border bg-bg-deep px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
                    {col.note}
                  </span>
                ) : null}
              </div>
              <p className="mb-4 text-xs text-muted-foreground">{col.description}</p>
              <dl className="space-y-2.5">
                {rows.map((r) => {
                  const cell = r.cells.find((c) => c.tierId === col.id);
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
