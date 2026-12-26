import { describe, expect, it } from 'vitest';
import response from '../../__fixtures__/catalog.json';
import { CatalogResponseSchema } from '../../types';

const program = response.data.programs[0];

/** The real answer with its first program altered. */
const withProgram = (change: Record<string, unknown>) => ({
  data: { ...response.data, programs: [{ ...program, ...change }] },
});

describe('CatalogResponseSchema', () => {
  it('accepts the answer of the real app', () => {
    const parsed = CatalogResponseSchema.safeParse(response);

    expect(parsed.success).toBe(true);
    expect(parsed.data?.data.programs[0]).toMatchObject({ slug: 'ati-teas-7', exam_short_name: 'TEAS' });
  });

  it('reads the plans on sale and the topics of each subject', () => {
    const teas = CatalogResponseSchema.parse(response).data.programs[0];

    expect(teas?.plans.map((plan) => [plan.name, plan.price, plan.interval])).toEqual([
      ['1 month', '$39.00', '1 month'],
      ['3 months', '$79.00', '3 months'],
      ['6 months', '$119.00', '6 months'],
    ]);
    expect(teas?.subjects[0]?.topics.length).toBeGreaterThan(0);
  });

  it('still reads an app that does not send plans or topics yet', () => {
    const older = withProgram({ plans: undefined, subjects: program?.subjects.map((subject) => ({ ...subject, topics: undefined })) });
    const parsed = CatalogResponseSchema.parse(older).data.programs[0];

    expect(parsed?.plans).toEqual([]);
    expect(parsed?.subjects[0]?.topics).toEqual([]);
  });

  it('accepts a program with no short name and a lesson with no estimated time', () => {
    const edited = withProgram({
      exam_short_name: null,
      top_lessons: [{ ...program?.top_lessons[0], estimated_minutes: null }],
    });

    expect(CatalogResponseSchema.safeParse(edited).success).toBe(true);
  });

  it.each([
    ['a missing counts block', withProgram({ counts: undefined })],
    ['a count that is not a whole number', withProgram({ counts: { ...program?.counts, lessons: 1.5 } })],
    ['a negative count', withProgram({ counts: { ...program?.counts, questions: -1 } })],
    ['a missing features block', { data: { ...response.data, features: undefined } }],
    ['programs that are not a list', { data: { ...response.data, programs: 'none' } }],
  ])('refuses %s', (_name, damaged) => {
    expect(CatalogResponseSchema.safeParse(damaged).success).toBe(false);
  });

  it('refuses something that is not the catalog at all', () => {
    expect(CatalogResponseSchema.safeParse({ message: 'Server Error' }).success).toBe(false);
    expect(CatalogResponseSchema.safeParse(null).success).toBe(false);
  });
});
