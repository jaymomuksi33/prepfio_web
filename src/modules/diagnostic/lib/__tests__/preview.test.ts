import { describe, expect, it } from 'vitest';
import { REAL_PREVIEW } from '../../__fixtures__';
import { handoffUrl, toggleAnswer } from '../preview';

const [first] = REAL_PREVIEW.questions;
if (!first) throw new Error('The captured preview holds no question.');

describe('choosing answers', () => {
  it('keeps one choice for a single answer question', () => {
    const once = toggleAnswer({}, first, 'A');

    expect(toggleAnswer(once, first, 'C')[first.id]).toEqual(['C']);
  });

  it('adds and removes choices of a select all question, in option order', () => {
    const many = { ...first, type: 'MMA' as const };
    const both = toggleAnswer(toggleAnswer({}, many, 'C'), many, 'A');

    expect(both[first.id]).toEqual(['A', 'C']);
    expect(toggleAnswer(both, many, 'C')[first.id]).toEqual(['A']);
  });

  it('never changes the answers it was given', () => {
    const answers = {};
    toggleAnswer(answers, first, 'A');

    expect(answers).toEqual({});
  });
});

describe('handing the visitor to the app', () => {
  it('carries the program and each answer the way the app reads them', () => {
    const url = new URL(handoffUrl('https://study.example.test/diagnostic/start', 'ati-teas-7', { q1: ['D'], q2: ['A', 'B'], q3: [] }));

    expect(url.origin + url.pathname).toBe('https://study.example.test/diagnostic/start');
    expect(url.searchParams.get('program')).toBe('ati-teas-7');
    expect(url.searchParams.get('answers[q1]')).toBe('D');
    expect(url.searchParams.get('answers[q2]')).toBe('A,B');
    expect(url.searchParams.has('answers[q3]')).toBe(false);
  });
});
