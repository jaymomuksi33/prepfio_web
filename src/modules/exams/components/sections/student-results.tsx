import Image from 'next/image';
import { Quote } from 'lucide-react';
import type { CourseCaseStudy } from '@/modules/courses/types';

interface StudentResultsProps {
  readonly headline: string;
  readonly subline?: string;
  readonly outcomeLabel: string;
  readonly students: readonly CourseCaseStudy[];
}

/**
 * Photo-led grid of real (placeholder for now) student outcomes. Each card:
 * student photo on top, outcome badge, name, time-to-pass, quote.
 *
 * Per blueprint §6 — every named student must be a real, consenting subject
 * before this section ships to production. Currently using `CourseCaseStudy`
 * mock data which the CMS will replace.
 */
export function StudentResults({
  headline,
  subline,
  outcomeLabel,
  students,
}: StudentResultsProps) {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Real wins</span>
          <h2 className="display-h2 mx-auto max-w-3xl">{headline}</h2>
          {subline ? <p className="lead mx-auto text-center max-w-2xl">{subline}</p> : null}
        </header>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {students.map((s) => {
            const initials = s.studentName
              .split(' ')
              .map((p) => p[0])
              .slice(0, 2)
              .join('')
              .toUpperCase();
            return (
              <li
                key={s.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg-tint">
                  {s.photoSrc ? (
                    <Image
                      src={s.photoSrc}
                      alt={`${s.studentName} after passing the exam`}
                      fill
                      sizes="(min-width: 1280px) 240px, (min-width: 640px) 33vw, 90vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div
                      aria-hidden
                      className="grid h-full w-full place-items-center"
                      style={{
                        background:
                          'radial-gradient(80% 80% at 30% 20%, color-mix(in oklch, var(--accent-soft) 80%, transparent), transparent), var(--bg-tint)',
                      }}
                    >
                      <span className="font-display text-5xl text-accent">{initials}</span>
                    </div>
                  )}
                  <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-foreground/90 px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-background backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" />
                    {outcomeLabel}
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div>
                    <p className="font-display text-base tracking-tight">{s.studentName}</p>
                    <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                      {s.beforeScore} → {s.afterScore} · {s.weeks} weeks
                    </p>
                  </div>
                  <blockquote className="flex-1 text-sm italic leading-snug text-ink-soft">
                    <Quote
                      size={14}
                      className="mr-1 inline-block -translate-y-0.5 text-accent"
                      aria-hidden="true"
                    />
                    {s.quote}
                  </blockquote>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
