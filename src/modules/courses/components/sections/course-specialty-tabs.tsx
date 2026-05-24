'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/modules/core/lib/cn';
import { Button } from '@/modules/core/components/ui/button';
import type { CourseSpecialtyTab } from '@/modules/courses/types';

interface CourseSpecialtyTabsProps {
  tabs: readonly CourseSpecialtyTab[];
}

export function CourseSpecialtyTabs({ tabs }: CourseSpecialtyTabsProps) {
  const [activeId, setActiveId] = useState(tabs[0]?.id);
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];
  if (!active) return null;
  return (
    <section id="specialty" className="section section-tint">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Pick your specialty</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            FNP, AGNP, PMHNP. <span className="display-accent">Each their own program.</span>
          </h2>
          <p className="lead mx-auto text-center">
            Specialty-specific content with AANP / ANCC tagging. Tap a tab to see what&apos;s included.
          </p>
        </header>

        <div role="tablist" aria-label="NP specialties" className="flex flex-wrap justify-center gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={t.id === activeId}
              onClick={() => setActiveId(t.id)}
              className={cn(
                'rounded-full px-5 py-2.5 text-sm font-semibold transition-colors',
                t.id === activeId
                  ? 'bg-foreground text-background shadow-sm'
                  : 'border border-border bg-card text-muted-foreground hover:text-foreground',
              )}
            >
              {t.label}
              <span className="ml-2 font-mono text-[0.75rem] uppercase tracking-widest text-accent">
                {t.board}
              </span>
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          aria-labelledby={`specialty-${active.id}`}
          className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-7 md:p-10"
        >
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div className="space-y-5">
              <h3 className="font-display text-2xl leading-tight tracking-tight md:text-3xl">
                {active.label} —{' '}
                <span className="text-accent">{active.board}</span>
              </h3>
              <p className="text-base text-ink-soft">{active.description}</p>

              <ul className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
                {active.stats.map((s) => (
                  <li
                    key={s.label}
                    className="rounded-2xl border border-border bg-bg-deep px-3.5 py-3"
                  >
                    <div
                      className={
                        s.emphasis
                          ? 'font-display text-xl leading-none tracking-tight text-accent'
                          : 'font-display text-xl leading-none tracking-tight text-foreground'
                      }
                    >
                      {s.value}
                    </div>
                    <div className="mt-1 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                      {s.label}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button asChild variant="primary" size="lg">
                  <Link href={active.href}>
                    Open {active.label} prep
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </Button>
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  From ${active.priceFrom}
                </span>
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-border bg-bg-deep p-5">
              <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                What&apos;s in the program
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-baseline gap-2">
                  <span className="text-accent">·</span>
                  <span>
                    {active.questionsCount.toLocaleString()} {active.label}-tagged questions
                  </span>
                </li>
                <li className="flex items-baseline gap-2">
                  <span className="text-accent">·</span>
                  <span>Specialty-specific video library</span>
                </li>
                <li className="flex items-baseline gap-2">
                  <span className="text-accent">·</span>
                  <span>Two full-length board mocks</span>
                </li>
                <li className="flex items-baseline gap-2">
                  <span className="text-accent">·</span>
                  <span>AANP-vs-ANCC strategy session in Sure PASS</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Always-rendered links to every specialty page — keeps inactive tabs crawlable for SEO. */}
        <nav
          aria-label="All NP specialty programs"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-2 text-sm text-muted-foreground"
        >
          <span className="font-mono text-[0.75rem] uppercase tracking-widest">
            Open directly:
          </span>
          {tabs.map((t) => (
            <Link
              key={t.id}
              href={t.href}
              className="text-foreground transition-colors hover:text-accent hover:underline"
            >
              {t.label} ({t.board})
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
