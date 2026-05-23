import { ArrowRight } from 'lucide-react';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';

const STEPS = [
  {
    n: '01',
    title: 'Tell us your exam & date',
    body: 'We build a study plan around the time you actually have — not a generic curriculum.',
  },
  {
    n: '02',
    title: 'Practice the real thing',
    body: 'Adaptive practice mirrors how your exam actually scores — NCLEX CAT, TEAS scaled scoring, NP board adaptive. No fluff, no outdated content.',
  },
  {
    n: '03',
    title: 'Walk in confident',
    body: "Our pass prediction tells you when you're ready — so you don't guess on the biggest test of your life.",
  },
] as const;

/**
 * StepsSection — three-step flowchart, no card frames.
 *
 * Replaces the prior 3-col card grid. Each step is a vertical column with
 * a large numbered medallion at the top; a dashed SVG path connects the
 * medallions across the desktop layout, and a thin vertical line connects
 * them when the column stacks on mobile. The visual reads as a SEQUENCE,
 * not three independent things.
 */
export function StepsSection() {
  return (
    <section className="section section-deep">
      <div className="container space-y-12">
        <header className="space-y-3 text-center">
          <span className="eyebrow">How it works</span>
          <h2 className="display-h2 mx-auto max-w-2xl">
            Three steps to <span className="display-accent">exam-ready.</span>
          </h2>
        </header>

        <div className="relative">
          {/* desktop dashed connector — spans the full row behind the medallions */}
          <svg
            aria-hidden
            preserveAspectRatio="none"
            viewBox="0 0 1000 12"
            className="absolute left-0 right-0 top-[2.5rem] z-0 hidden h-3 w-full md:block"
            fill="none"
          >
            <path
              d="M80 6 H 920"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="6 8"
              className="text-accent/50"
            />
          </svg>

          <ol className="relative grid gap-12 md:grid-cols-3 md:gap-10">
            {STEPS.map((s, i) => (
              <li key={s.n} className="relative flex flex-col items-center text-center">
                {/* mobile vertical connector — visible only between items on small screens */}
                {i < STEPS.length - 1 ? (
                  <span
                    aria-hidden
                    className="absolute left-1/2 top-[5.5rem] h-12 w-px -translate-x-1/2 bg-accent/30 md:hidden"
                    style={{
                      backgroundImage:
                        'linear-gradient(to bottom, transparent 0, var(--accent) 0, var(--accent) 6px, transparent 6px, transparent 12px)',
                      backgroundSize: '1px 12px',
                    }}
                  />
                ) : null}

                {/* numbered medallion */}
                <span
                  aria-hidden
                  className="relative z-10 grid h-20 w-20 place-items-center rounded-full border border-accent/40 bg-card text-accent shadow-glow"
                >
                  <span
                    className="font-display font-semibold tabular-nums"
                    style={{ fontSize: '1.75rem', lineHeight: 1 }}
                  >
                    {s.n}
                  </span>
                </span>

                {/* content */}
                <h3 className="mt-6 font-display text-2xl leading-tight tracking-tight md:text-3xl">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-xs text-base leading-relaxed text-ink-soft md:text-md">
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col items-center gap-2 pt-4">
          <SignupTrigger size="lg" variant="primary">
            Start free practice test
            <ArrowRight size={18} />
          </SignupTrigger>
          <p className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
            Free · No credit card · 60 seconds
          </p>
        </div>
      </div>
    </section>
  );
}
