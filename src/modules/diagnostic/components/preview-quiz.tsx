'use client';

import { useState, useSyncExternalStore } from 'react';
import { ArrowRight } from 'lucide-react';
import { trackEvent } from '@/modules/core/lib/analytics';
import { Button } from '@/modules/core/components/ui/button';
import { cn } from '@/modules/core/lib/cn';
import { handoffUrl, toggleAnswer } from '../lib/preview';
import { readProgress, saveProgress, START, type PreviewState } from '../lib/progress';
import type { DiagnosticPreview } from '../types';

const LABEL = 'font-mono text-[0.75rem] uppercase tracking-[0.18em] text-muted-foreground';

const subscribeNever = () => () => {};

/**
 * The server and the first client render show the start; once mounted, the quiz reopens where this browser left off.
 */
export function PreviewQuiz({ previews }: { readonly previews: readonly DiagnosticPreview[] }) {
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);

  return <Quiz key={mounted ? 'resumed' : 'start'} previews={previews} initial={mounted ? readProgress(window.localStorage, previews) : START} />;
}

/**
 * The first questions of a program's diagnostic, one at a time. No answer is marked right or wrong here: asking for the
 * next question after the last one takes the visitor to the app, where they continue and see their results.
 */
function Quiz({ previews, initial }: { readonly previews: readonly DiagnosticPreview[]; readonly initial: PreviewState }) {
  const [state, setState] = useState(initial);
  const { program, index, answers } = state;
  const preview = previews[program];
  const question = preview?.questions[index];

  if (!preview || !question) {
    return null;
  }

  const chosen = answers[question.id] ?? [];
  const isLast = index === preview.questions.length - 1;

  function update(next: PreviewState) {
    setState(next);
    const slug = previews[next.program]?.program.slug;
    if (slug) {
      saveProgress(window.localStorage, { program: slug, index: next.index, answers: next.answers });
    }
  }

  function next() {
    if (!preview || !isLast) {
      update({ program, index: index + 1, answers });
      return;
    }

    trackEvent('diagnostic_preview_completed', { program: preview.program.slug });
    window.location.assign(handoffUrl(preview.start_url, preview.program.slug, answers));
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {previews.length > 1 ? (
        <div role="group" aria-label="Exam" className="flex flex-wrap justify-center gap-2">
          {previews.map((option, position) => (
            <Button
              key={option.program.slug}
              type="button"
              size="sm"
              variant={position === program ? 'primary' : 'ghost'}
              aria-pressed={position === program}
              onClick={() => update({ program: position, index: 0, answers: {} })}
            >
              {option.program.name}
            </Button>
          ))}
        </div>
      ) : null}

      <div className="space-y-5 rounded-2xl border border-border/70 bg-card p-5 sm:p-8">
        <div className="space-y-3">
          <p className={LABEL} aria-live="polite">
            {`Question ${index + 1} of ${preview.questions.length}`} · {question.subject}
          </p>
          <div aria-hidden className="h-1.5 overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${((index + 1) / preview.questions.length) * 100}%` }} />
          </div>
        </div>

        <fieldset className="space-y-3">
          <legend className="mb-4 w-full text-lg font-semibold text-foreground sm:text-xl">
            {/* Sanitized by the app before it was stored and again when it was sent. */}
            <span className="block [&_p+p]:mt-2" dangerouslySetInnerHTML={{ __html: question.question }} />
            {question.type === 'MMA' ? <span className="mt-1 block text-sm font-normal text-muted-foreground">Select all that apply.</span> : null}
          </legend>
          {question.options.map((option) => (
            <label
              key={`${question.id}-${option.label}`}
              className={cn(
                'flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-foreground transition-colors focus-within:ring-2 focus-within:ring-ring',
                chosen.includes(option.label) ? 'border-primary bg-primary/10' : 'border-border hover:bg-secondary',
              )}
            >
              <input
                type={question.type === 'MMA' ? 'checkbox' : 'radio'}
                name={question.id}
                value={option.label}
                checked={chosen.includes(option.label)}
                onChange={() => update({ program, index, answers: toggleAnswer(answers, question, option.label) })}
                className="size-4 shrink-0 accent-primary"
              />
              <span dangerouslySetInnerHTML={{ __html: option.text }} />
            </label>
          ))}
        </fieldset>

        <div className="flex flex-wrap items-center justify-between gap-3">
          {index > 0 ? (
            <Button type="button" variant="ghost" onClick={() => update({ program, index: index - 1, answers })}>
              Back
            </Button>
          ) : (
            <span />
          )}
          <Button type="button" disabled={chosen.length === 0} onClick={next}>
            Next question
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </div>
      </div>

      <p className="text-center text-sm text-muted-foreground">
        {`The full diagnostic has ${preview.question_count} questions. Create a free account after these to finish it and see your strengths and weak spots by subject and topic.`}
      </p>
    </div>
  );
}
