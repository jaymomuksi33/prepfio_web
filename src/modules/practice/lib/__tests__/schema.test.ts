import { describe, expect, it } from 'vitest';
import list from '../../__fixtures__/practice.json';
import set from '../../__fixtures__/set.json';
import { PracticeListResponseSchema, PracticeSetResponseSchema } from '../../types';

describe('the free practice the app offers', () => {
  it('accepts the list and a set of the real app', () => {
    expect(PracticeListResponseSchema.parse(list).data[0]?.subjects[0]).toEqual({ slug: 'science', name: 'Science' });

    const parsed = PracticeSetResponseSchema.parse(set).data;
    expect(parsed.questions).toHaveLength(parsed.question_count);
    expect(parsed.questions[0]?.options.filter((option) => option.correct)).toHaveLength(1);
  });

  it('refuses a set whose options do not say which is correct', () => {
    const broken = { data: { ...set.data, questions: [{ ...set.data.questions[0], options: [{ label: 'A', text: 'x' }] }] } };

    expect(PracticeSetResponseSchema.safeParse(broken).success).toBe(false);
  });
});
