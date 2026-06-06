import { CalendarX2, Smartphone, RotateCcw, History } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type {
  CourseSelfPacedSection,
  CourseSelfPacedIcon,
} from '@/modules/courses/types';

const ICONS: Record<CourseSelfPacedIcon, LucideIcon> = {
  'calendar-x': CalendarX2,
  smartphone: Smartphone,
  rotate: RotateCcw,
  replay: History,
};

/**
 * Fallback copy used when a course has not yet migrated its self-paced
 * content into the CMS. Preserves the original hardcoded block so pages that
 * predate the CMS-driven version (HESI A2, TEAS 7, NCLEX-PN) render
 * unchanged. Remove a page's reliance on this by populating the Self-Paced
 * Advantage fields on its course entry.
 */
const DEFAULT_SECTION: CourseSelfPacedSection = {
  eyebrow: 'Self-paced advantage',
  headline: 'Why self-paced?',
  subline:
    "Most prep providers gate their flagship review behind a 3-day live webinar you have to attend on their calendar. We don't. Every Testavia review, case study, and 1-on-1 is bookable on demand — because exam dates don't wait for the next cohort.",
  items: [
    {
      id: 'sp-default-0',
      icon: 'calendar-x',
      title: 'No 3-day attendance window',
      description:
        "Miss a live session and you've missed the review. Our reviews and case studies are recorded, indexed, and rewatchable as many times as it takes.",
    },
    {
      id: 'sp-default-1',
      icon: 'smartphone',
      title: 'Drill in 5-minute pockets',
      description:
        "Between clinicals, before bed, during a commute. Mobile-first means you don't need to block a desk-and-laptop hour to make progress.",
    },
    {
      id: 'sp-default-2',
      icon: 'rotate',
      title: 'Reset and re-pace anytime',
      description:
        'Exam pushed back? Pause your plan. Pulled forward? Re-pace it. The adaptive planner reshapes around your real test date — without re-enrolling in another cohort.',
    },
  ],
};

interface CourseSelfPacedAdvantageProps {
  /**
   * Self-paced content from the course entry. When omitted, the original
   * hardcoded {@link DEFAULT_SECTION} renders so un-migrated pages are
   * unaffected.
   */
  section?: CourseSelfPacedSection;
}

/**
 * Reframes "no live cohort" as a product positive. Most prep providers gate
 * their flagship review behind a calendar lock-in — a real friction point for
 * working students, retakers, and anyone whose exam date doesn't align with
 * the cohort schedule. We don't compete on that lane; we explain why on-demand
 * wins for the candidate.
 *
 * Copy is CMS-driven (was previously hardcoded) so each exam can phrase the
 * three advantages in its own voice. Blueprint rule §6: no competitors named —
 * refer to "most providers" / "the other approach" only.
 *
 * Server component: pure content, no interactivity.
 */
export function CourseSelfPacedAdvantage({
  section = DEFAULT_SECTION,
}: CourseSelfPacedAdvantageProps) {
  return (
    <section className="section section-tint">
      <div className="container max-w-5xl space-y-10">
        <header className="space-y-3 text-center">
          {section.eyebrow ? <span className="eyebrow">{section.eyebrow}</span> : null}
          <h2 className="display-h2 mx-auto max-w-3xl">
            {section.headline}
            {section.headlineAccent ? (
              <>
                {' '}
                <span className="display-accent">{section.headlineAccent}</span>
              </>
            ) : null}
            {section.headlineSuffix ? ` ${section.headlineSuffix}` : null}
          </h2>
          {section.subline ? (
            <p className="lead mx-auto text-center max-w-2xl">{section.subline}</p>
          ) : null}
        </header>

        <ul className="grid gap-5 md:grid-cols-3">
          {section.items.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <li
                key={item.id}
                className="space-y-3 rounded-3xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon size={20} strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg tracking-tight">{item.title}</h3>
                <p className="text-base leading-relaxed text-ink-soft md:text-md">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
