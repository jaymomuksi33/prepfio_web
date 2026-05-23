import { Check } from 'lucide-react';

interface ComparisonRow {
  label: string;
  us: true;
  others: true | 'No' | 'Partial' | 'Mixed' | 'Some' | 'Limited' | 'Unknown' | 'Text only';
}

const ROWS: readonly ComparisonRow[] = [
  { label: 'Covers TEAS, HESI, NCLEX, NP boards & CCRN', us: true, others: 'Partial' },
  { label: 'NGN item types for NCLEX (bowtie, matrix, trend)', us: true, others: 'Partial' },
  { label: 'Adaptive practice modeled on each exam', us: true, others: 'Mixed' },
  { label: 'Pass prediction with confidence band', us: true, others: 'No' },
  { label: 'Written by practicing US RNs/NPs', us: true, others: 'Mixed' },
  { label: 'Video rationales for every question', us: true, others: 'Limited' },
  { label: 'Pass-or-money-back guarantee', us: true, others: 'No' },
  { label: 'Free practice test before you pay', us: true, others: 'Limited' },
  { label: 'Works on phone, tablet & desktop', us: true, others: true },
];

function Cell({ value }: { value: ComparisonRow['us'] | ComparisonRow['others'] }) {
  if (value === true) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-success/15 text-success">
        <Check size={15} strokeWidth={2.5} />
      </span>
    );
  }
  if (value === 'No') {
    return <span className="font-mono text-sm text-muted-foreground">—</span>;
  }
  return (
    <span className="inline-block rounded-full bg-warning/15 px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-wide text-warning">
      {value}
    </span>
  );
}

export function WhyChoose() {
  return (
    <section className="section section-tint" id="why">
      <div className="container space-y-10">
        <div className="space-y-3 text-center">
          <span className="eyebrow">Why Testavia</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            Built by US RNs,{' '}
            <span className="display-accent">for every nursing exam.</span>
          </h2>
          <p className="lead mx-auto text-center">
            We rebuilt from scratch when NCSBN released the NGN, when TEAS rolled out v7, and when
            NP boards last refreshed. Most prep providers are still patching 10-year-old content
            on one exam, let alone all of them.
          </p>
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
                    Testavia
                  </span>
                </th>
                <th className="px-6 py-5 text-center font-display text-lg tracking-tight text-muted-foreground">
                  Others
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r, i) => (
                <tr key={r.label} className={i % 2 === 0 ? 'bg-card' : 'bg-secondary/20'}>
                  <td className="px-6 py-4 text-sm text-foreground">{r.label}</td>
                  <td className="px-6 py-4 text-center">
                    <Cell value={r.us} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Cell value={r.others} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/*
          Mobile fallback. Each feature becomes a row with two side-by-side
          columns (Testavia vs. Others) — preserves the comparison without
          forcing a horizontal scroll. Hidden at md+ where the table renders.
        */}
        <ul className="space-y-3 md:hidden">
          {ROWS.map((r) => (
            <li
              key={`${r.label}-card`}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
            >
              <p className="px-4 py-3 text-sm font-medium text-foreground">{r.label}</p>
              <dl className="grid grid-cols-2 gap-px border-t border-border bg-border">
                <div className="flex items-center gap-3 bg-card px-4 py-3">
                  <dt className="font-mono text-[0.65rem] uppercase tracking-widest text-accent">
                    Testavia
                  </dt>
                  <dd className="ml-auto">
                    <Cell value={r.us} />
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

        <p className="text-center text-xs text-muted-foreground">
          Based on publicly-available feature pages of leading nursing-exam prep providers
          (NCLEX, TEAS, HESI, NP, CCRN) as of 2025.
        </p>
      </div>
    </section>
  );
}
