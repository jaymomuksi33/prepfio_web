import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface SubExamCard {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
  readonly bullets?: readonly string[];
}

interface SubExamGridProps {
  readonly headline: string;
  readonly subline?: string;
  readonly cards: readonly SubExamCard[];
}

export function SubExamGrid({ headline, subline, cards }: SubExamGridProps) {
  return (
    <section className="section section-deep">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <h2 className="display-h2 mx-auto max-w-2xl">{headline}</h2>
          {subline ? (
            <p className="lead mx-auto max-w-2xl text-center">{subline}</p>
          ) : null}
        </header>
        <ul className="grid gap-5 md:grid-cols-2">
          {cards.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                className="group flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md"
              >
                <span className="font-mono text-[0.6rem] uppercase tracking-widest text-accent">
                  {c.eyebrow}
                </span>
                <h3 className="font-display text-2xl tracking-tight">{c.title}</h3>
                <p className="text-sm text-ink-soft">{c.description}</p>
                {c.bullets ? (
                  <ul className="space-y-1.5 text-sm">
                    {c.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-ink-soft">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {b}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-accent">
                  Open
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
