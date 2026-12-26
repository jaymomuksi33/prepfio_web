'use client';

import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useTabs } from '../use-tabs';

export interface Example {
  readonly key: 'teas' | 'hesi' | 'nclex';
  readonly tab: string;
  readonly subject: string;
  readonly question: string;
  readonly options: readonly string[];
  readonly correct: number;
  readonly why: string;
  readonly find: string;
  readonly identify: string;
  readonly optimize: string;
}

interface QuestionProps {
  readonly name: string;
  readonly legend: string;
  readonly options: readonly string[];
  readonly correct: number;
  readonly buttonClass: string;
  readonly feedbackId: string;
  readonly feedback: (chosen: number) => ReactNode;
  readonly onChecked?: (checked: boolean) => void;
}

/** A multiple choice question that marks the right and the wrong choice once checked. */
export function CheckedQuestion({ name, legend, options, correct, buttonClass, feedbackId, feedback, onChecked }: QuestionProps) {
  const [chosen, setChosen] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const first = useRef<HTMLInputElement>(null);

  const check = (event: FormEvent) => {
    event.preventDefault();
    setChecked(true);
    onChecked?.(true);
  };
  const reset = () => {
    setChosen(null);
    setChecked(false);
    onChecked?.(false);
    requestAnimationFrame(() => first.current?.focus());
  };
  const mark = (index: number) => {
    if (!checked) return undefined;
    if (index === correct) return 'correct-choice';

    return index === chosen ? 'wrong-choice' : undefined;
  };

  return (
    <>
      <form onSubmit={check}>
        <fieldset>
          <legend>{legend}</legend>
          {options.map((option, index) => (
            <label key={option} className={mark(index)}>
              <input
                ref={index === 0 ? first : undefined}
                type="radio"
                name={name}
                required
                disabled={checked}
                checked={chosen === index}
                onChange={() => setChosen(index)}
              />{' '}
              {option}
            </label>
          ))}
        </fieldset>
        <button className={buttonClass} type="submit" disabled={checked}>
          Check my answer
        </button>
      </form>
      <div id={feedbackId} className={checked && chosen === correct ? 'correct' : undefined} aria-live="polite" hidden={!checked}>
        {chosen === null ? null : feedback(chosen)}
        <button type="button" className="plain" onClick={reset}>
          Try again
        </button>
      </div>
    </>
  );
}

/** One sample question per published exam, with the FIO breakdown revealed by answering. */
export function FioExamples({ examples }: { examples: readonly Example[] }) {
  const { selected, tabProps } = useTabs(examples.map((example) => example.key));
  const [revealed, setRevealed] = useState<string | null>(null);
  const example = examples.find((entry) => entry.key === selected) ?? examples[0];
  if (!example) return null;
  const shown = revealed === example.key;
  const steps = [
    ['F', 'Find', shown ? example.find : 'What is being asked?'],
    ['I', 'Identify', shown ? example.identify : 'What clues and concepts matter?'],
    ['O', 'Optimize', shown ? example.optimize : 'Which choice is best supported?'],
  ] as const;

  return (
    <>
      <div className="tabs subject-tabs demo-tabs" role="tablist" aria-label="Example exams">
        {examples.map((entry) => (
          <button key={entry.key} id={`tab-${entry.key}`} aria-controls="example-panel" {...tabProps(entry.key)} onClick={() => { setRevealed(null); tabProps(entry.key).onClick(); }}>
            {entry.tab}
          </button>
        ))}
      </div>
      <div className="example-grid" id="example-panel" role="tabpanel" aria-labelledby={`tab-${example.key}`}>
        <div className="quiz demo-quiz">
          <div className="quiz-top">
            <strong>{example.subject}</strong>
            <span>Sample question</span>
          </div>
          <CheckedQuestion
            key={example.key}
            name="answer"
            legend={example.question}
            options={example.options}
            correct={example.correct}
            buttonClass="btn"
            feedbackId="answer-result"
            onChecked={(checked) => setRevealed(checked ? example.key : null)}
            feedback={(chosen) => (
              <>
                <strong id="answer-status">
                  {chosen === example.correct ? 'Correct!' : `Not quite. The correct answer is: ${example.options[example.correct]}`}
                </strong>
                <p id="answer-explanation">{example.why}</p>
              </>
            )}
          />
        </div>
        <div className={shown ? 'reasoning revealed' : 'reasoning'}>
          <div className="reason-head">
            <h3>The FIO breakdown</h3>
            <p id="reason-intro">
              {shown ? 'Here’s how the reasoning leads to the best answer.' : 'Choose an answer to reveal how each step applies.'}
            </p>
          </div>
          <div id="reason-steps" className="reason-steps">
            {steps.map(([letter, title, text]) => (
              <div key={letter}>
                <b className="method-letter">{letter}</b>
                <section>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </section>
              </div>
            ))}
          </div>
          <p className="reason-note">FIO supports your reasoning. It does not replace subject knowledge.</p>
        </div>
      </div>
    </>
  );
}

/** A recall question, to show that not every question needs the method. */
export function RecallExample() {
  return (
    <div className="quiz direct-demo">
      <div className="quiz-top">
        <strong>Direct recall example</strong>
        <span>Science</span>
      </div>
      <CheckedQuestion
        name="recall"
        legend="Which organ pumps blood throughout the body?"
        options={['Lungs', 'Heart', 'Liver', 'Kidney']}
        correct={1}
        buttonClass="btn secondary"
        feedbackId="recall-result"
        feedback={(chosen) => (
          <>
            <strong>{chosen === 1 ? 'Correct!' : 'Not quite. The correct answer is the heart.'}</strong>
            <p>The heart is a muscular organ that pumps blood through the circulatory system.</p>
            <p className="reason-note">A direct explanation is sufficient here. No FIO breakdown needed.</p>
          </>
        )}
      />
    </div>
  );
}
