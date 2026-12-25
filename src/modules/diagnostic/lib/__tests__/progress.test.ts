import { describe, expect, it } from 'vitest';
import { REAL_PREVIEW } from '../../__fixtures__';
import { PROGRESS_KEY, readProgress, saveProgress, START, type ProgressStorage } from '../progress';

const NOW = Date.parse('2026-11-02T09:00:00Z');
const DAY = 24 * 60 * 60 * 1000;
const [first, second] = REAL_PREVIEW.questions;

function memory(initial?: string): ProgressStorage & { value: () => string | null } {
  let value = initial ?? null;

  return {
    getItem: (key) => (key === PROGRESS_KEY ? value : null),
    setItem: (key, next) => {
      if (key === PROGRESS_KEY) {
        value = next;
      }
    },
    value: () => value,
  };
}

function saved(answers: Record<string, string[]>, index: number, slug = REAL_PREVIEW.program.slug) {
  const storage = memory();
  saveProgress(storage, { program: slug, index, answers }, NOW);

  return storage;
}

describe('a visitor who reloads or comes back', () => {
  it('carries on where they stopped, with their answers', () => {
    const storage = saved({ [first.id]: ['D'], [second.id]: ['A'] }, 2);

    expect(readProgress(storage, [REAL_PREVIEW], NOW + DAY)).toEqual({ program: 0, index: 2, answers: { [first.id]: ['D'], [second.id]: ['A'] } });
  });

  it('starts afresh after seven days, as the app forgets them then too', () => {
    expect(readProgress(saved({ [first.id]: ['D'] }, 1), [REAL_PREVIEW], NOW + 8 * DAY)).toEqual(START);
  });

  it('is asked again from the first question that changed', () => {
    const storage = saved({ gone: ['D'], [second.id]: ['A', 'Z'] }, 2);

    expect(readProgress(storage, [REAL_PREVIEW], NOW)).toEqual({ program: 0, index: 0, answers: { [second.id]: ['A'] } });
  });

  it('never opens past the last question', () => {
    const all = Object.fromEntries(REAL_PREVIEW.questions.map((question) => [question.id, ['D']]));

    expect(readProgress(saved(all, 99), [REAL_PREVIEW], NOW).index).toBe(REAL_PREVIEW.questions.length - 1);
  });

  it.each([
    ['nothing was saved', memory()],
    ['what was saved is broken', memory('{nope')],
    ['what was saved has another shape', memory('{"index":"2"}')],
    ['the exam is no longer offered', saved({ [first.id]: ['D'] }, 1, 'retired-exam')],
  ])('starts at the beginning when %s', (_, storage) => {
    expect(readProgress(storage, [REAL_PREVIEW], NOW)).toEqual(START);
  });

  it('still works where the browser refuses storage', () => {
    const refused: ProgressStorage = {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => {
        throw new Error('denied');
      },
    };

    expect(() => saveProgress(refused, { program: REAL_PREVIEW.program.slug, index: 1, answers: {} }, NOW)).not.toThrow();
    expect(readProgress(refused, [REAL_PREVIEW], NOW)).toEqual(START);
  });
});
