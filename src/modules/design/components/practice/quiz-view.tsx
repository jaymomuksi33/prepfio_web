'use client';

import { useEffect, useRef } from 'react';
import { scoreOf } from '@/modules/practice/lib/quiz';
import { CalculatorButton } from './calculator-dialog';
import { Feedback } from './feedback';
import { SignUpLink, usePracticeSession } from './session';

function Completion() {
  const { set, state, dispatch } = usePracticeSession();
  const box = useRef<HTMLDivElement>(null);
  const score = scoreOf(set.questions, state.answers);

  useEffect(() => box.current?.focus(), []);

  return (
    <div className="completion" tabIndex={-1} ref={box}>
      <div className="finish-icon" aria-hidden="true">✓</div>
      <h2>{state.mode === 'test' ? 'Exam preview complete!' : `You completed all ${score.total} questions!`}</h2>
      {state.mode === 'test' ? (
        <>
          <div className="result-score">{score.percent}%</div>
          <p>
            <strong>{score.correct} of {score.total} correct</strong> · Practice score
          </p>
          <div className="perf-list">
            <h3>Performance by subject</h3>
            {score.subjects.map((subject) => (
              <div className="perf-row" key={subject.name}>
                <span>{subject.name}</span>
                <div className="mini-bar">
                  <i style={{ width: `${(100 * subject.correct) / subject.total}%` }} />
                </div>
                <b>{subject.correct}/{subject.total}</b>
              </div>
            ))}
          </div>
          <p>This is a sample practice score, not a prediction of your official TEAS result.</p>
        </>
      ) : null}
      <p>Ready for more questions like these? Sign up to unlock the full question bank and learning experience.</p>
      <div className="completion-actions">
        <SignUpLink className="button">Sign up for more practice</SignUpLink>
        <button type="button" className="button outline" onClick={() => dispatch({ type: 'restart' })}>Try again</button>
      </div>
    </div>
  );
}

/** The mode switch, the question on screen with its feedback, and the score at the end. */
export function QuizView({ title }: { title: string }) {
  const { set, state, dispatch } = usePracticeSession();
  const heading = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  // After moving on, bring the next question into view; not on first load.
  useEffect(() => {
    if (moved.current) heading.current?.scrollIntoView({ block: 'nearest' });
    moved.current = true;
  }, [state.index]);

  if (state.done) return <Completion />;

  const total = set.questions.length;
  const question = set.questions[state.index] ?? set.questions[0];
  if (!question) return null;
  const tutor = state.mode === 'tutor';
  const chosen = state.answers[question.id];
  const revealed = tutor && chosen !== undefined;
  const last = state.index === total - 1;
  const started = Object.keys(state.answers).length > 0;

  const restart = () => {
    if ((started || state.pending !== null) && !window.confirm(`Restart this ${total}-question preview? Your answers will be cleared.`)) return;
    dispatch({ type: 'restart' });
  };

  return (
    <>
      <div className="mode-row">
        <div>
          <strong>Choose your practice mode</strong>
          <p>{tutor ? 'Get feedback and explanations after each answer.' : `Answer all ${total} questions without feedback, then see your score.`}</p>
        </div>
        <div className="mode-toggle" role="group" aria-label="Practice mode">
          <button type="button" aria-pressed={tutor} disabled={started} onClick={() => dispatch({ type: 'mode', mode: 'tutor' })}>Tutor Mode</button>
          <button type="button" aria-pressed={!tutor} disabled={started} onClick={() => dispatch({ type: 'mode', mode: 'test' })}>Exam Mode</button>
        </div>
      </div>
      <div className="quiz-grid">
        <div className="question-side">
          <div className="question-heading" ref={heading}>
            <div className="question-heading-label">
              <span className="book-icon" aria-hidden="true">▤</span>
              <div>
                <h2>{title}</h2>
                <p>Question {state.index + 1} of {total} · {tutor ? 'Tutor Mode' : 'Exam Mode'}</p>
              </div>
            </div>
            {/math/i.test(question.subject) ? <CalculatorButton /> : null}
          </div>
          <div className="bar-track">
            <i style={{ width: `${(100 * (state.index + 1)) / total}%` }} />
          </div>
          <div className="question-box">
            <div className="question-meta">
              <span>{question.subject}</span>
            </div>
            <form
              id="question-form"
              onSubmit={(event) => {
                event.preventDefault();
                dispatch({ type: 'submit' });
              }}
            >
              <fieldset>
                <legend>
                  <div dangerouslySetInnerHTML={{ __html: question.question }} />
                </legend>
                <div>
                  {question.options.map((option) => {
                    const classes = ['answer-option'];
                    if (state.pending === option.label) classes.push('selected');
                    if (revealed && option.correct) classes.push('correct');
                    else if (revealed && option.label === chosen) classes.push('incorrect');

                    return (
                      <label className={classes.join(' ')} key={`${question.id}-${option.label}`}>
                        <input
                          type="radio"
                          name={`answer-${question.id}`}
                          value={option.label}
                          checked={state.pending === option.label}
                          disabled={revealed}
                          onChange={() => dispatch({ type: 'choose', label: option.label })}
                        />
                        <span className="letter-choice" aria-hidden="true">{option.label}</span>
                        <span dangerouslySetInnerHTML={{ __html: option.text }} />
                        {revealed && (option.correct || option.label === chosen) ? (
                          <span className="answer-mark" aria-label={option.correct ? 'Correct answer' : 'Incorrect answer'}>
                            {option.correct ? '✓' : '×'}
                          </span>
                        ) : null}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </form>
          </div>
          <div className="question-actions">
            <button type="button" className="subtle" onClick={restart}>Restart</button>
            {!tutor && state.index > 0 ? (
              <button type="button" className="button outline" onClick={() => dispatch({ type: 'previous' })}>Previous</button>
            ) : null}
            {revealed ? (
              <button type="button" className="button" onClick={() => dispatch({ type: 'next' })}>{last ? 'Finish Practice' : 'Next Question'}</button>
            ) : (
              <button type="submit" form="question-form" className="button" disabled={state.pending === null}>
                {tutor ? 'Submit Answer' : last ? 'Finish Exam' : 'Next Question'}
              </button>
            )}
          </div>
        </div>
        <aside className="feedback-side" aria-label="Feedback and progress">
          <div className="progress-card">
            <div>
              <strong>Question Progress</strong>
              <span>{state.index + 1} of {total}</span>
            </div>
            <div className="segments" role="img" aria-label={`${Object.keys(state.answers).length} of ${total} questions answered`}>
              {set.questions.map((item, index) => {
                const given = state.answers[item.id];
                let mark = '';
                if (given !== undefined) mark = tutor ? (item.options.some((option) => option.correct && option.label === given) ? 'right' : 'wrong') : 'answered';
                else if (index === state.index) mark = 'current';

                return <i className={mark} key={item.id} />;
              })}
            </div>
          </div>
          {revealed ? (
            <Feedback key={question.id} question={question} chosen={chosen} />
          ) : (
            <div className="waiting">
              <div className="waiting-icon" aria-hidden="true">✓</div>
              <h3>{tutor ? 'Your explanation appears here' : 'Exam Mode'}</h3>
              <p>
                {tutor
                  ? 'Choose an answer and submit it to see the reasoning behind the correct choice.'
                  : `Complete all ${total} questions to see your score. Choose Tutor Mode for immediate explanations.`}
              </p>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
