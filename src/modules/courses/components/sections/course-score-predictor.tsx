'use client';

import { ArrowRight, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { cn } from '@/modules/core/lib/cn';
import type {
  CoursePricingTier,
  CourseScorePredictorConfig,
} from '@/modules/courses/types';

interface CourseScorePredictorProps {
  config: CourseScorePredictorConfig;
  tiers: readonly CoursePricingTier[];
}

export function CourseScorePredictor({ config, tiers }: CourseScorePredictorProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const completed = step >= config.questions.length;

  const recommendedTierId = useMemo(() => {
    const recs: string[] = [];
    for (const q of config.questions) {
      const v = answers[q.id];
      if (!v) continue;
      const opt = q.options.find((o) => o.value === v);
      if (opt?.recommendedTierId) recs.push(opt.recommendedTierId);
    }
    if (recs.length === 0) return config.defaultRecommendation;
    // Most-frequent recommendation across answered questions.
    const tally = new Map<string, number>();
    for (const r of recs) tally.set(r, (tally.get(r) ?? 0) + 1);
    let best = config.defaultRecommendation;
    let bestCount = -1;
    for (const [k, v] of tally) {
      if (v > bestCount) {
        best = k;
        bestCount = v;
      }
    }
    return best;
  }, [answers, config]);

  const recommendedTier = tiers.find((t) => t.id === recommendedTierId);

  const reset = () => {
    setStep(0);
    setAnswers({});
  };

  const currentQuestion = config.questions[step];

  return (
    <section className="section">
      <div className="container max-w-3xl">
        <div className="overflow-hidden rounded-3xl border border-accent/30 bg-card p-7 shadow-xl md:p-10">
          <header className="mb-6 space-y-2 text-center">
            <span className="eyebrow">Plan recommender</span>
            <h2 className="display-h2">{config.headline}</h2>
            <p className="lead mx-auto text-center">{config.subline}</p>
          </header>

          {!completed && currentQuestion ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Question {step + 1} of {config.questions.length}
                </p>
                <div className="flex gap-1">
                  {config.questions.map((_q, i) => (
                    <span
                      key={i}
                      className={cn(
                        'h-1.5 w-6 rounded-full transition-colors',
                        i <= step ? 'bg-accent' : 'bg-border',
                      )}
                    />
                  ))}
                </div>
              </div>
              <p className="font-display text-xl leading-snug tracking-tight">
                {currentQuestion.prompt}
              </p>
              <ul className="grid gap-2.5">
                {currentQuestion.options.map((opt) => (
                  <li key={opt.value}>
                    <button
                      type="button"
                      onClick={() => {
                        setAnswers((prev) => ({ ...prev, [currentQuestion.id]: opt.value }));
                        setStep((s) => s + 1);
                      }}
                      className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-border bg-card-foreground/[0.02] px-4 py-3.5 text-left text-sm transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md"
                    >
                      <span>{opt.label}</span>
                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className="text-muted-foreground transition-colors group-hover:text-accent"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-accent text-accent-foreground">
                  <Sparkles size={18} aria-hidden="true" />
                </span>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Your match
                </p>
              </div>
              <h3 className="font-display text-3xl leading-tight tracking-tight">
                {recommendedTier?.name ?? 'Sure PASS'}
              </h3>
              <p className="text-base text-ink-soft">
                {recommendedTier?.description ??
                  'The full program with our highest pass rate.'}
              </p>
              {recommendedTier?.recommendedFor ? (
                <p className="rounded-2xl border border-accent/30 bg-accent-soft/40 px-4 py-3 text-sm text-foreground">
                  <span className="font-mono text-[0.65rem] uppercase tracking-widest text-accent">
                    Why:
                  </span>{' '}
                  {recommendedTier.recommendedFor}
                </p>
              ) : null}
              <div className="flex flex-wrap gap-3 pt-2">
                {recommendedTier?.cta.action === 'signup-modal' ? (
                  <SignupTrigger size="lg" variant="accent">
                    {recommendedTier.cta.label}
                    <ArrowRight size={18} aria-hidden="true" />
                  </SignupTrigger>
                ) : (
                  <Button asChild size="lg" variant="accent">
                    <a href={recommendedTier?.cta.href ?? '#pricing'}>
                      See plan
                      <ArrowRight size={18} aria-hidden="true" />
                    </a>
                  </Button>
                )}
                <Button variant="ghost" size="lg" onClick={reset}>
                  Start over
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
