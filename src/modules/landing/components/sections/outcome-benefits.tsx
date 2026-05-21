import { Compass, GraduationCap, Stethoscope, Timer } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/**
 * Block 4 (per landing-page-blueprint.md) — Outcome-led benefits.
 *
 * Rule: outcome headline first, supporting sentence second. Never feature-led.
 * Each card answers "what does my life look like after?"
 */
const BENEFITS: ReadonlyArray<{
  Icon: LucideIcon;
  headline: string;
  body: string;
}> = [
  {
    Icon: GraduationCap,
    headline: 'Pass on the first try',
    body: "No $200 retake fee. No 45-day waiting period. No nursing-job offer rescinded while you wait for a second result.",
  },
  {
    Icon: Compass,
    headline: 'Know when you’re ready',
    body: 'Live pass-probability with a confidence band — based on 412,000 question attempts and 28,000 verified exam outcomes. Stop guessing.',
  },
  {
    Icon: Timer,
    headline: 'Cut prep time in half',
    body: 'Adaptive practice puts you on your weak spots, not the topics you already own. Most students go from panicked to ready in six weeks.',
  },
  {
    Icon: Stethoscope,
    headline: 'Learn from nurses who passed',
    body: 'Every question is written and reviewed by practicing US RNs and NPs. No edtech filler, no outdated content patched onto a 2018 question bank.',
  },
];

export function OutcomeBenefits() {
  return (
    <section className="section" aria-labelledby="outcome-benefits-title">
      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow">What you walk away with</span>
          <h2 id="outcome-benefits-title" className="display-h2 mx-auto max-w-3xl">
            Four outcomes.{' '}
            <span className="display-accent">Every single student who pays for Testavia.</span>
          </h2>
        </header>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ Icon, headline, body }) => (
            <li
              key={headline}
              className="group flex flex-col gap-4 rounded-3xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-accent-soft-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <Icon size={20} />
              </span>
              <h3 className="font-display text-xl leading-tight tracking-tight">{headline}</h3>
              <p className="text-base leading-relaxed text-ink-soft md:text-md">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
