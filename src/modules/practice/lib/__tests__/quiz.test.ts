import { describe, expect, it } from 'vitest';
import response from '../../__fixtures__/set.json';
import { PracticeSetResponseSchema } from '../../types';
import { calculate, CALCULATOR } from '../calculator';
import { handoffUrl, plainText, quizReducer, scoreOf, START_QUIZ, type QuizAction, type QuizState } from '../quiz';

const SET = PracticeSetResponseSchema.parse(response).data;
const IDS = SET.questions.map((question) => question.id);

function present<T>(value: T | null | undefined): T {
  if (value === null || value === undefined) throw new Error('missing in the fixture');

  return value;
}

const FIRST = present(IDS[0]);
const SECOND = present(IDS[1]);
const run = (actions: QuizAction[], from: QuizState = START_QUIZ) => actions.reduce((state, action) => quizReducer(state, action, IDS), from);
const answer = (label: string): QuizAction[] => [{ type: 'choose', label }, { type: 'submit' }];

describe('answering in tutor mode', () => {
  it('keeps the answer, shows it in place and moves on only when asked', () => {
    const answered = run(answer('B'));
    expect(answered).toMatchObject({ index: 0, answers: { [FIRST]: 'B' }, done: false });
    expect(run([{ type: 'choose', label: 'C' }, { type: 'submit' }], answered)).toBe(answered);
    expect(run([{ type: 'next' }], answered)).toMatchObject({ index: 1, pending: null });
  });

  it('cannot be submitted or passed without a choice', () => {
    expect(run([{ type: 'submit' }])).toBe(START_QUIZ);
    expect(run([{ type: 'next' }])).toBe(START_QUIZ);
  });

  it('finishes after the last question and can be restarted in the same mode', () => {
    const done = run(IDS.flatMap(() => [...answer('A'), { type: 'next' } as const]));
    expect(done.done).toBe(true);
    expect(run([{ type: 'restart' }], done)).toEqual(START_QUIZ);
  });

  it('lets one question be tried again', () => {
    expect(run([...answer('B'), { type: 'retry' }])).toEqual(START_QUIZ);
  });
});

describe('answering in exam mode', () => {
  const exam = run([{ type: 'mode', mode: 'test' }]);

  it('records and moves straight on, with no feedback until the end', () => {
    expect(run(answer('A'), exam)).toMatchObject({ index: 1, pending: null, done: false });
    expect(run(IDS.flatMap(() => answer('A')), exam).done).toBe(true);
  });

  it('goes back to change an answer, keeping what was chosen', () => {
    const back = run([...answer('A'), { type: 'choose', label: 'D' }, { type: 'previous' }], exam);
    expect(back).toMatchObject({ index: 0, pending: 'A', answers: { [SECOND]: 'D' } });
    expect(run([...answer('B')], back)).toMatchObject({ index: 1, pending: 'D', answers: { [FIRST]: 'B' } });
  });

  it('keeps the mode once a question has been answered, and on restart', () => {
    const started = run(answer('A'), exam);
    expect(run([{ type: 'mode', mode: 'tutor' }], started)).toBe(started);
    expect(run([{ type: 'restart' }], started)).toEqual(exam);
  });
});

describe('what the answers say', () => {
  const right = (index: number) => present(present(SET.questions[index]).options.find((option) => option.correct)).label;

  it('scores the questions, by subject as well', () => {
    const score = scoreOf(SET.questions, { [FIRST]: right(0), [SECOND]: 'nothing' });
    expect(score).toMatchObject({ correct: 1, total: IDS.length, percent: Math.round(100 / IDS.length) });
    expect(score.subjects.reduce((total, subject) => total + subject.total, 0)).toBe(IDS.length);
  });

  it('carries the mode and answers to sign-up, on the address the app gave', () => {
    const url = new URL(handoffUrl(SET.start_url, 'test', { [FIRST]: 'C' }));
    expect(url.searchParams.get('seen')).toBe(new URL(SET.start_url).searchParams.get('seen'));
    expect(url.searchParams.get('mode')).toBe('test');
    expect(url.searchParams.get(`answers[${FIRST}]`)).toBe('C');
  });

  it('reads authored HTML as words', () => {
    expect(plainText('<p>The <strong>heart</strong></p>')).toBe('The heart');
    expect(plainText('<p>2 &lt; 3 &amp; 4&nbsp;cm</p>')).toBe('2 < 3 & 4 cm');
  });
});

describe('the calculator', () => {
  const press = (keys: string) => keys.split(' ').reduce(calculate, CALCULATOR).value;

  it('computes as keys are pressed', () => {
    expect(press('1 2 + 3 =')).toBe('15');
    expect(press('7 × 6 − 2 =')).toBe('40');
    expect(press('0 . 1 + 0 . 2 =')).toBe('0.3');
    expect(press('1 . . 5')).toBe('1.5');
  });

  it('deletes, clears and survives division by zero', () => {
    expect(press('1 2 ⌫')).toBe('1');
    expect(press('5 ⌫')).toBe('0');
    expect(press('8 AC')).toBe('0');
    expect(press('8 ÷ 0 =')).toBe('Error');
    expect(press('8 ÷ 0 = 4')).toBe('4');
  });
});
