import { Briefcase, CircleDollarSign, ShieldCheck, Timer } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/**
 * Block 6 (per landing-page-blueprint.md) — Outcome-led benefits.
 *
 * Each card answers "what changes for me BECAUSE I used Testavia?" — the
 * platform is the cause, the four cards are the effects. Material, time,
 * emotional, and credential — the four dimensions of the prep payoff.
 *
 * 2×2 card grid (no photos). Big serif pull-stat is the visual anchor.
 */
const OUTCOMES: ReadonlyArray<{
  Icon: LucideIcon;
  stat: string;
  statLabel: string;
  headline: string;
  body: string;
}> = [
  {
    Icon: CircleDollarSign,
    stat: '$200',
    statLabel: 'saved + 45 days you keep',
    headline: 'Skip the retake spiral',
    body:
      'No second-attempt fee. No 45-day waiting period. No nursing-job offer rescinded while you wait for a result you should have gotten the first time.',
  },
  {
    Icon: Timer,
    stat: '6 wks',
    statLabel: 'avg. panicked → ready',
    headline: 'Finish in weeks, not months',
    body:
      'Adaptive practice puts you on your weak spots, not the topics you already own. Most students go from panicked to ready in six weeks — and walk into the test center calm.',
  },
  {
    Icon: ShieldCheck,
    stat: '94%',
    statLabel: 'first-try pass · 2024–25 cohort',
    headline: 'Walk in already knowing',
    body:
      'Live pass-probability with a confidence band. You stop guessing whether you’re ready — the model tells you, and 94 out of 100 of our students are right.',
  },
  {
    Icon: Briefcase,
    stat: '$80k+',
    statLabel: 'median first-year RN salary · US',
    headline: 'Start the career you came for',
    body:
      'The day your license posts, the floor is yours. Hospitals are short hundreds of thousands of nurses — the offer letter is waiting for the person who passed.',
  },
];

export function OutcomeBenefits() {
  return (
    <section className="section" aria-labelledby="outcome-benefits-title">
      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Then this happens</span>
          <h2 id="outcome-benefits-title" className="display-h2 mx-auto max-w-3xl">
            Four things that change{' '}
            <span className="display-accent">after you prep with Testavia.</span>
          </h2>
          <p className="lead mx-auto text-center">
            Real outcomes from real prep — money, time, confidence, and the credential you
            came for. Same four things every Testavia student walks away with. No asterisks.
          </p>
        </header>

        <ul className="grid gap-5 md:grid-cols-2">
          {OUTCOMES.map(({ Icon, stat, statLabel, headline, body }, i) => (
            <li
              key={headline}
              className="group relative isolate flex flex-col gap-5 overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl md:p-9"
            >
              {/* gradient halo */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                  background:
                    'radial-gradient(60% 60% at 80% 0%, color-mix(in oklch, var(--accent) 14%, transparent), transparent 70%)',
                }}
              />

              <div className="flex items-start justify-between gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-accent-soft-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <Icon size={20} aria-hidden />
                </span>
                <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                  Outcome {String(i + 1).padStart(2, '0')} / 04
                </span>
              </div>

              {/* big pull-stat — the visual anchor */}
              <div>
                <p
                  className="font-serif font-semibold leading-none tracking-tighter tabular-nums text-accent"
                  style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)' }}
                >
                  {stat}
                </p>
                <p className="mt-2 font-mono text-[0.7rem] uppercase tracking-widest text-ink-soft">
                  {statLabel}
                </p>
              </div>

              <div className="space-y-2 border-t border-border/60 pt-5">
                <h3 className="font-display text-2xl leading-tight tracking-tight">{headline}</h3>
                <p className="text-base leading-relaxed text-ink-soft">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
