import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import type { CourseSubProductCard } from '@/modules/courses/types';

interface CourseSubProductCardsProps {
  cards: readonly CourseSubProductCard[];
  headline?: string;
  subline?: string;
}

export function CourseSubProductCards({
  cards,
  headline = 'Which test does your school require?',
  subline = "Side-by-side. Pick one and start in under a minute.",
}: CourseSubProductCardsProps) {
  if (cards.length === 0) return null;
  return (
    <section id="sub-products" className="section">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Choose your exam</span>
          <h2 className="display-h2 mx-auto max-w-3xl">{headline}</h2>
          <p className="lead mx-auto text-center">{subline}</p>
        </header>
        <ul className="grid gap-5 md:grid-cols-2">
          {cards.map((c) => (
            <li
              key={c.id}
              className="group relative flex flex-col gap-5 rounded-3xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md"
            >
              {c.highlight ? (
                <span className="absolute -top-3 left-7 rounded-full bg-accent px-2.5 py-1 font-mono text-[0.75rem] font-semibold uppercase tracking-widest text-accent-foreground shadow-sm">
                  {c.highlight}
                </span>
              ) : null}
              <div>
                <h3 className="font-display text-2xl tracking-tight">{c.title}</h3>
                <p className="mt-2 text-base text-ink-soft md:text-md">{c.description}</p>
              </div>
              <ul className="space-y-2 text-sm">
                {c.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check size={14} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-border/60 pt-5">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  From <span className="font-display text-xl text-foreground">${c.priceFrom}</span>
                </span>
                <Link
                  href={c.href}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition-colors hover:underline"
                >
                  Open {c.title} prep
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
