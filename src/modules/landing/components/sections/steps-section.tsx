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
    body: 'Adaptive CAT questions mirror the actual NCLEX algorithm. No fluff, no outdated content.',
  },
  {
    n: '03',
    title: 'Walk in confident',
    body: "Our pass prediction tells you when you're ready — so you don't guess on the biggest test of your life.",
  },
] as const;

export function StepsSection() {
  return (
    <section className="section section-deep">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">How it works</span>
          <h2 className="display-h2 mx-auto max-w-2xl">
            Three steps to <span className="display-accent">exam-ready.</span>
          </h2>
        </header>

        <ol className="grid gap-6 md:grid-cols-3 md:gap-8">
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className="group relative rounded-3xl border border-border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <div
                aria-hidden
                className="font-display text-7xl leading-none text-accent/30 transition-colors group-hover:text-accent/55"
              >
                {s.n}
              </div>
              <h3 className="mt-3 font-display text-2xl leading-tight tracking-tight">
                {s.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">{s.body}</p>
              {i < STEPS.length - 1 ? (
                <span
                  aria-hidden
                  className="hidden md:absolute md:right-0 md:top-1/2 md:translate-x-1/2 md:-translate-y-1/2 md:block"
                >
                  <span className="block h-px w-10 bg-border" />
                </span>
              ) : null}
            </li>
          ))}
        </ol>

        <div className="flex flex-col items-center gap-2 pt-2">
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
