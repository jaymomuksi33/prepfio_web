import Image from 'next/image';
import { TrendingUp } from 'lucide-react';
import type { Testimonial } from '@/modules/testimonials/types';

interface TestimonialsSectionProps {
  testimonials: readonly Testimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section id="testimonials" className="section section-deep">
      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Real students · Real scores</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            You won&apos;t be the first to <span className="display-accent">pass with us.</span>{' '}
            You won&apos;t be the last.
          </h2>
        </header>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <li
              key={t.id}
              className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-7 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-success">
                <TrendingUp size={12} />
                {t.score}
              </span>
              <blockquote className="font-display text-xl leading-snug tracking-tight text-foreground">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
                <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-secondary text-sm font-medium text-ink-soft">
                  {t.photo ? (
                    <Image
                      src={t.photo}
                      alt={t.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  ) : (
                    t.initial
                  )}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{t.name}</p>
                  {t.role ? (
                    <p className="truncate text-xs text-ink-soft">{t.role}</p>
                  ) : null}
                  <p className="truncate font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                    {t.exam}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
