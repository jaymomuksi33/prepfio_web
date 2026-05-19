import {
  GraduationCap,
  Repeat,
  Globe2,
  Clock,
  Briefcase,
  Heart,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';
import type { CourseWhoFor, CourseWhoForIcon } from '@/modules/courses/types';

const ICONS: Record<CourseWhoForIcon, LucideIcon> = {
  graduate: GraduationCap,
  repeat: Repeat,
  globe: Globe2,
  clock: Clock,
  briefcase: Briefcase,
  heart: Heart,
  shield: ShieldCheck,
  sparkles: Sparkles,
};

interface CourseWhoForProps {
  readonly whoFor: CourseWhoFor;
}

/**
 * Who-is-this-for persona grid. 4 personas in a 2x2 / 4-up grid, each with an
 * icon, headline, one-sentence description, and a "best tier for you" chip.
 * Lives between social-proof + score predictor on landing pages — answers
 * "yes, this is for me" before the pricing reveal.
 */
export function CourseWhoFor({ whoFor }: CourseWhoForProps) {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">{whoFor.eyebrow}</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            {whoFor.headline}
            {whoFor.headlineAccent ? (
              <>
                {' '}
                <span className="display-accent">{whoFor.headlineAccent}</span>
              </>
            ) : null}
          </h2>
          {whoFor.subline ? (
            <p className="lead mx-auto text-center max-w-2xl">{whoFor.subline}</p>
          ) : null}
        </header>

        <ul className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whoFor.personas.map((p) => {
            const Icon = ICONS[p.icon];
            return (
              <li
                key={p.id}
                className={cn(
                  'flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm',
                  'transition-colors hover:border-accent/40 hover:bg-bg-tint/30',
                )}
              >
                <span
                  className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent"
                  aria-hidden="true"
                >
                  <Icon size={20} strokeWidth={2} />
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg tracking-tight">{p.headline}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{p.description}</p>
                </div>
                <a
                  href={`#${p.recommendedTierId}`}
                  className="mt-auto inline-flex items-center gap-1.5 self-start rounded-full border border-border bg-card px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-widest text-foreground transition-colors hover:border-accent/40 hover:bg-bg-tint/40"
                >
                  {p.recommendedLabel}
                  <ArrowRight size={12} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
