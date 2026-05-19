import type { LucideIcon } from 'lucide-react';

interface TestDayItem {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly detail: string;
}

interface TestDayInfoProps {
  readonly headline: string;
  readonly subline?: string;
  readonly items: readonly TestDayItem[];
}

/**
 * Practical test-day logistics grid. Pure exam-info content — what to bring,
 * timing, breaks, what's not allowed. Reduces visitor anxiety and ranks
 * for long-tail queries like "what to bring to NCLEX test day."
 */
export function TestDayInfo({ headline, subline, items }: TestDayInfoProps) {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Test day</span>
          <h2 className="display-h2 mx-auto max-w-3xl">{headline}</h2>
          {subline ? <p className="lead mx-auto text-center max-w-2xl">{subline}</p> : null}
        </header>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.title}
                className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-soft-foreground">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <h3 className="font-display text-base leading-tight tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-snug text-ink-soft">{item.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
