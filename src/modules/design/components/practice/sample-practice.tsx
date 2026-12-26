'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { plainText } from '@/modules/practice/lib/quiz';
import type { PracticeSet } from '@/modules/practice/types';
import { EXAM_PAGES, type ExamKey } from '../../lib/exams';
import { PracticeSessionProvider, SignUpLink, usePracticeSession } from './session';
import '../../styles/exam.css';
import '../../styles/extras.css';
import '../../styles/fonts.css';

interface SamplePracticeProps {
  readonly exam: Exclude<ExamKey, 'teas'>;
  readonly sets: readonly PracticeSet[];
  readonly sold: boolean;
}

function SampleQuiz() {
  const { set, state, dispatch } = usePracticeSession();
  const question = set.questions[state.index];
  if (!question) return null;
  const chosen = state.answers[question.id];
  const answered = chosen !== undefined;
  const right = question.options.find((option) => option.correct);
  const last = state.index === set.questions.length - 1;

  return (
    <div className="quiz">
      <form
        id="practice-form"
        onSubmit={(event) => {
          event.preventDefault();
          dispatch({ type: 'submit' });
        }}
      >
        <fieldset>
          <legend>
            <div dangerouslySetInnerHTML={{ __html: question.question }} />
          </legend>
          {question.options.map((option) => (
            <label key={`${question.id}-${option.label}`}>
              <input
                required
                type="radio"
                name={`answer-${question.id}`}
                checked={state.pending === option.label}
                disabled={answered}
                onChange={() => dispatch({ type: 'choose', label: option.label })}
              />{' '}
              <span dangerouslySetInnerHTML={{ __html: option.text }} />
            </label>
          ))}
        </fieldset>
        <button className="btn" type="submit" disabled={answered}>Check my answer</button>
      </form>
      {answered && right ? (
        <div id="feedback" aria-live="polite">
          <strong>{chosen === right.label ? 'Correct!' : `Not quite. The correct answer is ${plainText(right.text).replace(/\.$/, '')}.`}</strong>
          <div dangerouslySetInnerHTML={{ __html: question.explanation }} />
          <button type="button" className="plain" onClick={() => dispatch({ type: 'retry' })}>Try again</button>
          {last ? (
            <p>
              You have tried all {set.questions.length} free questions. <SignUpLink className="plain">Sign up to keep practicing</SignUpLink>
            </p>
          ) : (
            <button type="button" className="btn" onClick={() => dispatch({ type: 'next' })}>Next question</button>
          )}
        </div>
      ) : null}
    </div>
  );
}

function Sample({ exam, sets, sold, chosen }: SamplePracticeProps & { chosen: string | null }) {
  const page = EXAM_PAGES[exam];
  const set = sets.find((entry) => entry.subject.slug === chosen) ?? sets[0];
  if (!set) return null;

  return (
    <div className="pfd-exam">
      <section className="subhero" id="practice-page">
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href={page.path}>{page.name}</Link> / Free practice
          </nav>
          <h1>Try free {page.name} practice.</h1>
          <p>Choose a subject and answer a sample question. Get immediate feedback and an explanation.</p>
          <div className="subject-selection">
            {sets.map((entry) => (
              <Link
                key={entry.subject.slug}
                href={`${page.path}/practice?subject=${entry.subject.slug}`}
                className={entry.subject.slug === set.subject.slug ? 'active' : ''}
                aria-current={entry.subject.slug === set.subject.slug ? 'page' : undefined}
                scroll={false}
              >
                {entry.subject.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section wrap practice-shell">
        <h2>{set.subject.name} practice</h2>
        <PracticeSessionProvider key={set.subject.slug} set={set}>
          <SampleQuiz />
        </PracticeSessionProvider>
        <p className="preview-note">A sample free practice experience.</p>
        {sold ? (
          <Link href={`${page.path}#pricing`} className="btn" style={{ marginTop: 24 }}>Explore all plans</Link>
        ) : null}
      </section>
    </div>
  );
}

function ChosenSample(props: SamplePracticeProps) {
  return <Sample {...props} chosen={useSearchParams().get('subject')} />;
}

/** The practice page of the exams the design gives a single sample quiz: a subject tab each. */
export function SamplePracticeView(props: SamplePracticeProps) {
  // The subject in the address is only known in the browser; the first one is what is prerendered.
  return (
    <Suspense fallback={<Sample {...props} chosen={null} />}>
      <ChosenSample {...props} />
    </Suspense>
  );
}
