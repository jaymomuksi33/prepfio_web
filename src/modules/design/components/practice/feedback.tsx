'use client';

import { useState } from 'react';
import { plainText } from '@/modules/practice/lib/quiz';
import type { PracticeQuestion } from '@/modules/practice/types';

const FIO_STEPS = [
  ['F', 'Find', 'find'],
  ['I', 'Identify', 'identify'],
  ['O', 'Optimize', 'optimize'],
] as const;

const sentence = (option: { label: string; text: string } | undefined) =>
  option ? `${option.label}. ${plainText(option.text).replace(/\.$/, '')}.` : '';

/** Whether the chosen answer was right, and why. The HTML is what the app sanitized. */
export function Feedback({ question, chosen }: { question: PracticeQuestion; chosen: string }) {
  const [fioOpen, setFioOpen] = useState(false);
  const picked = question.options.find((option) => option.label === chosen);
  const right = question.options.find((option) => option.correct);
  const correct = picked?.correct === true;

  return (
    <div id="feedback" aria-live="polite">
      <div className={correct ? 'status-card' : 'status-card bad'}>
        <strong>{correct ? '✓ Correct' : '× Incorrect'}</strong>
        <p>{correct ? 'You selected the correct answer.' : `You selected ${sentence(picked)} Correct answer: ${sentence(right)}`}</p>
      </div>
      <div className="explanation-card">
        <div className="explanation-tabs" role="tablist" aria-label="Answer feedback">
          <button type="button" role="tab" aria-selected={!fioOpen} onClick={() => setFioOpen(false)}>Explanation</button>
          {question.fio ? <button type="button" role="tab" aria-selected={fioOpen} onClick={() => setFioOpen(true)}>FIO Breakdown</button> : null}
        </div>
        <div role="tabpanel" hidden={fioOpen}>
          <h3>Why this answer is correct</h3>
          <div id="rationale" dangerouslySetInnerHTML={{ __html: question.explanation }} />
        </div>
        {question.fio ? (
          <div role="tabpanel" hidden={!fioOpen}>
            {FIO_STEPS.map(([letter, name, key]) => (
              <div className="fio-detail" key={key}>
                <b>{letter}</b>
                <div>
                  <h3>{name}</h3>
                  <div dangerouslySetInnerHTML={{ __html: question.fio?.[key] ?? '' }} />
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
