'use client';

import { useState } from 'react';
import { Check, X, Eye, EyeOff } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';

interface SampleQuestionOption {
  readonly text: string;
  readonly correct: boolean;
}

interface SampleQuestionProps {
  readonly examCode: string;
  readonly category: string;
  readonly itemType: string;
  readonly stem: string;
  readonly options: readonly SampleQuestionOption[];
  readonly rationale: string;
  readonly headline: string;
  readonly subline?: string;
}

/**
 * Interactive sample question with reveal-answer toggle. Used on exam-info
 * pages to demonstrate question quality + style without asking for signup.
 * Render content must be reviewed for accuracy — these are PLACEHOLDER items
 * sourced from public NCSBN test-plan style; replace with verified items
 * before launch.
 */
export function SampleQuestion({
  examCode,
  category,
  itemType,
  stem,
  options,
  rationale,
  headline,
  subline,
}: SampleQuestionProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Try one</span>
          <h2 className="display-h2 mx-auto max-w-3xl">{headline}</h2>
          {subline ? <p className="lead mx-auto text-center max-w-2xl">{subline}</p> : null}
        </header>

        <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="flex items-center justify-between border-b border-border/60 bg-bg-tint/50 px-6 py-3">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-foreground px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-background">
                {examCode}
              </span>
              <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                {category} · {itemType}
              </span>
            </div>
            <span className="hidden font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground sm:inline">
              Sample item
            </span>
          </div>

          <div className="space-y-5 p-6 md:p-8">
            <p className="text-base leading-relaxed text-foreground md:text-lg">{stem}</p>

            <ul className="space-y-2">
              {options.map((opt, i) => {
                const showCorrect = revealed && opt.correct;
                const showIncorrect = revealed && !opt.correct;
                return (
                  <li
                    key={i}
                    className={cn(
                      'flex items-start gap-3 rounded-xl border px-4 py-3 text-sm transition-colors',
                      showCorrect &&
                        'border-success/40 bg-success/10 text-success',
                      showIncorrect && 'border-border text-muted-foreground',
                      !revealed && 'border-border text-foreground hover:bg-bg-tint/30',
                    )}
                  >
                    <span
                      className={cn(
                        'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border',
                        showCorrect && 'border-success bg-success text-background',
                        showIncorrect && 'border-border',
                        !revealed && 'border-border',
                      )}
                    >
                      {showCorrect ? (
                        <Check size={12} strokeWidth={3} />
                      ) : showIncorrect ? (
                        <X size={12} strokeWidth={3} className="text-muted-foreground" />
                      ) : null}
                    </span>
                    <span>{opt.text}</span>
                  </li>
                );
              })}
            </ul>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setRevealed((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-bg-tint/40"
              >
                {revealed ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}
                {revealed ? 'Hide answer' : 'Reveal answer'}
              </button>
            </div>

            {revealed ? (
              <div className="rounded-2xl border border-accent/30 bg-accent-soft/30 p-5 text-sm leading-relaxed text-foreground animate-in-up">
                <p className="font-mono text-[0.6rem] uppercase tracking-widest text-accent">
                  Rationale
                </p>
                <p className="mt-2">{rationale}</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
