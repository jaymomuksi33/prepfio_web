import { CalendarX2, Smartphone, RotateCcw } from 'lucide-react';

/**
 * Reframes "no live cohort" as a product positive. Most prep providers gate
 * their flagship review behind a 3-day calendar lock-in — a real friction
 * point for working students, retakers, and anyone whose exam date doesn't
 * align with the cohort schedule. We don't compete on that lane; we explain
 * why on-demand wins for the candidate.
 *
 * Blueprint rule §6: no competitors named. Refer to "most providers" / "the
 * other approach" only.
 */
export function CourseSelfPacedAdvantage() {
  return (
    <section className="section section-tint">
      <div className="container max-w-5xl space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Self-paced advantage</span>
          <h2 className="display-h2 mx-auto max-w-3xl">Why self-paced?</h2>
          <p className="lead mx-auto text-center max-w-2xl">
            Most prep providers gate their flagship review behind a 3-day live
            webinar you have to attend on their calendar. We don&rsquo;t. Every Testavia
            review, case study, and 1-on-1 is bookable on demand — because exam
            dates don&rsquo;t wait for the next cohort.
          </p>
        </header>

        <ul className="grid gap-5 md:grid-cols-3">
          <li className="space-y-3 rounded-3xl border border-border bg-card p-6 shadow-sm">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
              <CalendarX2 size={20} strokeWidth={2} aria-hidden="true" />
            </span>
            <h3 className="font-display text-lg tracking-tight">No 3-day attendance window</h3>
            <p className="text-base leading-relaxed text-ink-soft md:text-md">
              Miss a live session and you&rsquo;ve missed the review. Our reviews and case
              studies are recorded, indexed, and rewatchable as many times as it takes.
            </p>
          </li>
          <li className="space-y-3 rounded-3xl border border-border bg-card p-6 shadow-sm">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
              <Smartphone size={20} strokeWidth={2} aria-hidden="true" />
            </span>
            <h3 className="font-display text-lg tracking-tight">Drill in 5-minute pockets</h3>
            <p className="text-base leading-relaxed text-ink-soft md:text-md">
              Between clinicals, before bed, during a commute. Mobile-first means you
              don&rsquo;t need to block a desk-and-laptop hour to make progress.
            </p>
          </li>
          <li className="space-y-3 rounded-3xl border border-border bg-card p-6 shadow-sm">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
              <RotateCcw size={20} strokeWidth={2} aria-hidden="true" />
            </span>
            <h3 className="font-display text-lg tracking-tight">Reset and re-pace anytime</h3>
            <p className="text-base leading-relaxed text-ink-soft md:text-md">
              Exam pushed back? Pause your plan. Pulled forward? Re-pace it. The
              adaptive planner reshapes around your real test date — without
              re-enrolling in another cohort.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
