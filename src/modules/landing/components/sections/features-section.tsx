import {
  Brain,
  Book,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Video,
  Award,
  Clock,
  Shield,
  type LucideIcon,
} from 'lucide-react';
import type { Feature, FeatureIcon } from '@/modules/features/types';

const ICON_MAP: Record<FeatureIcon, LucideIcon> = {
  target: Target,
  brain: Brain,
  video: Video,
  trend: TrendingUp,
  book: Book,
  mobile: Smartphone,
  shield: Shield,
  clock: Clock,
  sparkle: Sparkles,
  users: Users,
  award: Award,
};

interface FeaturesSectionProps {
  features: readonly Feature[];
}

/**
 * FeaturesSection — 3-col grid of editorial feature cards.
 *
 * Each card has a huge cyan icon medallion in the top-left, a ghosted serif
 * index numeral in the top-right, the feature title + body, and an underlined
 * footer hint. The card chrome (gradient halo, hover lift) gives every tile
 * its own atmosphere without sliding into a card-soup look.
 */
export function FeaturesSection({ features }: FeaturesSectionProps) {
  return (
    <section id="features" className="section">
      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow">What&apos;s inside</span>
          <h2 className="display-h2 mx-auto max-w-2xl">
            Built for <span className="display-accent">how you actually study.</span>
          </h2>
          <p className="lead mx-auto text-center">
            Not another wall of content. Every tool earns its place by saving you time or
            lifting your score.
          </p>
        </header>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = ICON_MAP[f.icon] ?? Sparkles;
            return (
              <li
                key={f.id}
                className="group relative isolate flex flex-col overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl"
              >
                {/* gradient halo */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -z-10"
                  style={{
                    background:
                      'radial-gradient(60% 60% at 30% 0%, color-mix(in oklch, var(--accent) 16%, transparent), transparent 70%)',
                  }}
                />

                <div className="flex items-start justify-between gap-3">
                  {/* huge icon medallion */}
                  <span className="grid h-16 w-16 place-items-center rounded-3xl bg-accent text-accent-foreground shadow-md transition-transform duration-300 group-hover:-rotate-6">
                    <Icon size={28} aria-hidden />
                  </span>
                  {/* large ghosted index numeral */}
                  <span
                    aria-hidden
                    className="font-serif font-semibold leading-none tracking-tighter tabular-nums text-foreground/10"
                    style={{ fontSize: '4rem' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-8 font-display text-2xl leading-tight tracking-tight">
                  {f.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-soft">{f.body}</p>

                {/* footer hint */}
                <span className="mt-auto inline-flex items-center gap-2 pt-6 font-mono text-[0.7rem] uppercase tracking-widest text-accent">
                  <span aria-hidden className="inline-block h-1 w-6 bg-accent" />
                  Feature {String(i + 1).padStart(2, '0')}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
