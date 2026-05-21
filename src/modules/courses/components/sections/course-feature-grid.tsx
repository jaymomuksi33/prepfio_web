import {
  Layers,
  Activity,
  Gauge,
  Video,
  BarChart3,
  ShieldCheck,
  Users,
  MessageSquare,
  Sparkles,
  Smartphone,
  CalendarClock,
  FileCheck2,
  Library,
  NotebookPen,
  ScanEye,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type {
  CourseFeatureGrid as CourseFeatureGridData,
  CourseFeatureIcon,
} from '@/modules/courses/types';

const ICONS: Record<CourseFeatureIcon, LucideIcon> = {
  qbank: Layers,
  simulator: Activity,
  assessment: Gauge,
  video: Video,
  dashboard: BarChart3,
  guarantee: ShieldCheck,
  coaching: Users,
  community: MessageSquare,
  predictor: Sparkles,
  mobile: Smartphone,
  'study-plan': CalendarClock,
  'exit-exam': FileCheck2,
  flashcards: Library,
  notebook: NotebookPen,
  rationales: ScanEye,
};

interface CourseFeatureGridProps {
  readonly featureGrid: CourseFeatureGridData;
}

/**
 * Platform-level "what's included" inventory — not the pricing-tier
 * comparison. Renders a 3-up icon grid of every meaningful capability the
 * program offers, regardless of tier. Buyers reading top-down see "yes, this
 * has everything I expect" before they scroll into pricing trade-offs.
 */
export function CourseFeatureGrid({ featureGrid }: CourseFeatureGridProps) {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">{featureGrid.eyebrow}</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            {featureGrid.headline}
            {featureGrid.headlineAccent ? (
              <>
                {' '}
                <span className="display-accent">{featureGrid.headlineAccent}</span>
              </>
            ) : null}
          </h2>
          {featureGrid.subline ? (
            <p className="lead mx-auto text-center max-w-2xl">{featureGrid.subline}</p>
          ) : null}
        </header>

        <ul className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featureGrid.features.map((f) => {
            const Icon = ICONS[f.icon];
            return (
              <li
                key={f.id}
                className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-accent/30"
              >
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent"
                >
                  <Icon size={20} strokeWidth={2} />
                </span>
                <h3 className="font-display text-lg leading-tight tracking-tight">
                  {f.headline}
                </h3>
                <p className="text-base leading-relaxed text-ink-soft md:text-md">{f.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
