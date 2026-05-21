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
            Not another wall of content. Every tool earns its place by saving you time or lifting
            your score.
          </p>
        </header>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = ICON_MAP[f.icon] ?? Sparkles;
            return (
              <li
                key={f.id}
                className="group rounded-3xl border border-border bg-card p-7 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-accent-soft-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <Icon size={20} />
                </span>
                <h3 className="mt-5 font-display text-xl leading-tight tracking-tight">
                  {f.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-ink-soft md:text-md">{f.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
