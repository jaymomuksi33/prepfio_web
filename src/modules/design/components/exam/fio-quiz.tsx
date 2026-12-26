'use client';

import { useRef, useState, type FormEvent } from 'react';
import type { Quiz } from '../../lib/exams';

/** The sample question of an exam page: answer it and see the reasoning. */
export function FioQuiz({ quiz }: { quiz: Quiz }) {
  const [chosen, setChosen] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const first = useRef<HTMLInputElement>(null);

  const check = (event: FormEvent) => {
    event.preventDefault();
    setChecked(true);
  };
  const reset = () => {
    setChosen(null);
    setChecked(false);
    // Focus once the inputs are enabled again.
    requestAnimationFrame(() => first.current?.focus());
  };

  return (
    <div className="quiz" id="quiz">
      <div className="quiz-top">
        <strong>Try a practice question</strong>
        <span>{quiz.category}</span>
      </div>
      <form onSubmit={check}>
        <fieldset>
          <legend>{quiz.question}</legend>
          {quiz.choices.map((choice, index) => (
            <label key={choice}>
              <input
                ref={index === 0 ? first : undefined}
                type="radio"
                name="answer"
                required
                disabled={checked}
                checked={chosen === index}
                onChange={() => setChosen(index)}
              />{' '}
              {choice}
            </label>
          ))}
        </fieldset>
        <button className="btn" type="submit" disabled={checked}>
          Check my answer
        </button>
      </form>
      <div id="feedback" aria-live="polite" hidden={!checked}>
        <strong id="result">{chosen === quiz.correct ? quiz.right : quiz.wrong}</strong>
        <div>
          <b>Find:</b> {quiz.find}
        </div>
        <div>
          <b>Identify:</b> {quiz.identify}
        </div>
        <div>
          <b>Optimize:</b> {quiz.optimize}
        </div>
        <button type="button" className="plain" onClick={reset}>
          Try again
        </button>
      </div>
    </div>
  );
}
