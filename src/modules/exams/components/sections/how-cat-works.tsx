import { TrendingUp, TrendingDown, CheckCircle2 } from 'lucide-react';

interface HowCatWorksProps {
  readonly examName: string;
  readonly minItems: number;
  readonly maxItems: number;
  readonly maxHours: number;
}

/**
 * Three-step explainer of computer-adaptive testing — how NCLEX scoring
 * actually works. Pure exam-info content. Visual: numbered cards.
 */
export function HowCatWorks({ examName, minItems, maxItems, maxHours }: HowCatWorksProps) {
  const steps = [
    {
      n: '01',
      icon: TrendingUp,
      title: 'Answer right — questions get harder',
      body: `Each correct answer raises the algorithm's estimate of your ability. The next question is calibrated to be just at the edge of that estimate.`,
    },
    {
      n: '02',
      icon: TrendingDown,
      title: 'Miss one — questions get easier',
      body: `Wrong answers lower the estimate. You see easier items until the algorithm is confident again about where you sit.`,
    },
    {
      n: '03',
      icon: CheckCircle2,
      title: 'Test ends when ~95% confident',
      body: `The test stops the moment the algorithm is 95% confident you're above (pass) or below (fail) the passing standard — anywhere from ${minItems} to ${maxItems} items, up to ${maxHours} hours.`,
    },
  ];

  return (
    <section className="section section-deep">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">How scoring works</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            The {examName} is <span className="display-accent">computer-adaptive.</span>
          </h2>
          <p className="lead mx-auto text-center max-w-2xl">
            It&apos;s not a fixed-length exam. The number of questions you see is decided by how
            you answer.
          </p>
        </header>

        <ol className="grid gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <li
                key={s.n}
                className="group relative rounded-3xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div
                    aria-hidden
                    className="font-display text-6xl leading-none text-accent/30 transition-colors group-hover:text-accent/55"
                  >
                    {s.n}
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent-soft-foreground">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl leading-tight tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-soft md:text-md">{s.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
