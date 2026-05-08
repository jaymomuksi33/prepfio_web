import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { cn } from '@/modules/core/lib/cn';
import type { Exam } from '@/modules/exams/types';
import { ExamMockup } from './exam-mockup';

const ACCENT_BG: Record<Exam['color'], string> = {
  cyan: 'bg-[oklch(0.95_0.04_200)] dark:bg-[oklch(0.32_0.06_200)]',
  violet: 'bg-[oklch(0.94_0.04_310)] dark:bg-[oklch(0.32_0.06_310)]',
  emerald: 'bg-[oklch(0.94_0.04_160)] dark:bg-[oklch(0.32_0.06_160)]',
  amber: 'bg-[oklch(0.95_0.05_75)] dark:bg-[oklch(0.34_0.06_75)]',
  rose: 'bg-[oklch(0.95_0.04_15)] dark:bg-[oklch(0.32_0.06_15)]',
  sky: 'bg-[oklch(0.95_0.03_220)] dark:bg-[oklch(0.32_0.06_220)]',
};

interface ExamsSectionProps {
  exams: readonly Exam[];
}

export function ExamsSection({ exams }: ExamsSectionProps) {
  return (
    <section id="exams" className="section">
      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow">One platform · Every nursing exam</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            Pick your exam. <span className="display-accent">See what you&apos;ll practice.</span>
          </h2>
          <p className="lead mx-auto text-center">
            Every question is written and reviewed by practicing US RNs and NPs — so when you sit
            down on test day, it feels familiar.
          </p>
        </header>

        <div className="space-y-16">
          {exams.map((ex, i) => {
            const reverse = i % 2 === 1;
            return (
              <article
                key={ex.id}
                className={cn(
                  'grid items-center gap-10 md:grid-cols-2 md:gap-14',
                )}
              >
                <div className={cn('space-y-5', reverse && 'md:order-2')}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-foreground px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-background">
                      {ex.code}
                    </span>
                    <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                      {ex.meta}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl leading-tight tracking-tight md:text-4xl">
                    {ex.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {ex.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm">
                        <span className="grid h-6 w-6 place-items-center rounded-full bg-accent/15 text-accent">
                          <Check size={12} strokeWidth={2.5} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <SignupTrigger size="sm" variant="primary">
                      Start free test
                      <ArrowRight size={14} />
                    </SignupTrigger>
                    <Button size="sm" variant="link" asChild>
                      <span>See sample questions →</span>
                    </Button>
                  </div>
                </div>
                <div
                  className={cn(
                    'rounded-3xl p-6 md:p-8',
                    ACCENT_BG[ex.color],
                    reverse && 'md:order-1',
                  )}
                >
                  <ExamMockup variant={ex.mockup} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
