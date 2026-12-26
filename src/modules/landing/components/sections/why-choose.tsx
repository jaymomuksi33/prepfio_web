import { Check } from 'lucide-react';
import { fetchWhyChooseSection } from '@/modules/sections/lib/api-client';
import type { WhyOthers } from '@/modules/sections/types';

/**
 * WhyChoose — competitor comparison table. Copy + rows sourced from the
 * `sections/why-choose` CMS singleton (reused on home, course pages, about);
 * the table/card layout stays in code. The PrepFio column is always a check.
 */
function Cell({ value }: { value: true | WhyOthers }) {
  if (value === true) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-success/15 text-success-text">
        <Check size={15} strokeWidth={2.5} />
      </span>
    );
  }
  if (value === 'No') {
    return <span className="font-mono text-sm text-muted-foreground">—</span>;
  }
  return (
    <span className="inline-block rounded-full bg-warning/15 px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-wide text-warning-text">
      {value}
    </span>
  );
}

export async function WhyChoose() {
  const content = await fetchWhyChooseSection();

  return (
    <section className="section section-tint" id="why">
      <div className="container space-y-10">
        <div className="space-y-3 text-center">
          <span className="eyebrow">{content.eyebrow}</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            {content.headline}{' '}
            <span className="display-accent">{content.headlineAccent}</span>
          </h2>
          <p className="lead mx-auto text-center">{content.lead}</p>
        </div>

        {/* Desktop: comparison table. Mobile: stacked card list (below). */}
        <div className="hidden overflow-hidden rounded-3xl border border-border bg-card shadow-sm md:block">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-secondary/40">
                <th className="px-6 py-5 font-mono text-[0.75rem] font-medium uppercase tracking-widest text-muted-foreground">
                  Feature
                </th>
                <th className="px-6 py-5 text-center font-display text-lg tracking-tight text-foreground">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    PrepFio
                  </span>
                </th>
                <th className="px-6 py-5 text-center font-display text-lg tracking-tight text-muted-foreground">
                  Others
                </th>
              </tr>
            </thead>
            <tbody>
              {content.rows.map((r, i) => (
                <tr key={r.label} className={i % 2 === 0 ? 'bg-card' : 'bg-secondary/20'}>
                  <td className="px-6 py-4 text-sm text-foreground">{r.label}</td>
                  <td className="px-6 py-4 text-center">
                    <Cell value={true} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Cell value={r.others} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile fallback. */}
        <ul className="space-y-3 md:hidden">
          {content.rows.map((r) => (
            <li
              key={`${r.label}-card`}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
            >
              <p className="px-4 py-3 text-sm font-medium text-foreground">{r.label}</p>
              <dl className="grid grid-cols-2 gap-px border-t border-border bg-border">
                <div className="flex items-center gap-3 bg-card px-4 py-3">
                  <dt className="font-mono text-[0.65rem] uppercase tracking-widest text-accent">
                    PrepFio
                  </dt>
                  <dd className="ml-auto">
                    <Cell value={true} />
                  </dd>
                </div>
                <div className="flex items-center gap-3 bg-secondary/40 px-4 py-3">
                  <dt className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                    Others
                  </dt>
                  <dd className="ml-auto">
                    <Cell value={r.others} />
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>

        <p className="text-center text-xs text-muted-foreground">{content.footnote}</p>
      </div>
    </section>
  );
}
