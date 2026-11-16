import { describe, expect, it } from 'vitest';
import { catalogWithPrograms, REAL_CATALOG, REAL_TEAS } from '../../__fixtures__';
import { formatCount, joinNames, liveExamNames, questionBankSize, withLiveQuestionCount } from '../format';

describe('formatCount', () => {
  it('groups thousands', () => {
    expect(formatCount(1005)).toBe('1,005');
  });
});

describe('withLiveQuestionCount', () => {
  const live = `${formatCount(REAL_TEAS.counts.questions)} questions`;

  it('replaces the count the CMS states and keeps the rest of its wording', () => {
    expect(withLiveQuestionCount('1,250 questions · 99% real-exam match', REAL_TEAS)).toBe(`${live} · 99% real-exam match`);
  });

  it('replaces a count with a qualifier word and a plus sign', () => {
    expect(withLiveQuestionCount('2,500+ NGN questions · CAT simulator', REAL_TEAS)).toBe(`${live} · CAT simulator`);
  });

  it('puts the real count in front when the CMS stated none', () => {
    expect(withLiveQuestionCount('AANP & ANCC · Video rationales', REAL_TEAS)).toBe(`${live} · AANP & ANCC · Video rationales`);
  });

  it('gives just the count for an empty meta', () => {
    expect(withLiveQuestionCount('', REAL_TEAS)).toBe(live);
  });
});

describe('questionBankSize', () => {
  it('is the real count of the one live program', () => {
    expect(questionBankSize(REAL_CATALOG)).toBe(formatCount(REAL_TEAS.counts.questions));
  });

  it('is the range when several programs are live', () => {
    const catalog = catalogWithPrograms('ati-teas-7', 'nclex-rn');
    const bigger = {
      ...catalog,
      programs: catalog.programs.map((program, index) =>
        index === 1 ? { ...program, counts: { ...program.counts, questions: 3500 } } : program,
      ),
    };

    expect(questionBankSize(bigger)).toBe(`${formatCount(REAL_TEAS.counts.questions)} to 3,500`);
  });

  it('says nothing when the app is unknown, when nothing is live, or when nothing is in the programs', () => {
    expect(questionBankSize(null)).toBeNull();
    expect(questionBankSize({ ...REAL_CATALOG, programs: [] })).toBeNull();
    expect(questionBankSize({ ...REAL_CATALOG, programs: [{ ...REAL_TEAS, counts: { ...REAL_TEAS.counts, questions: 0 } }] })).toBeNull();
  });
});

describe('liveExamNames and joinNames', () => {
  it('names the exam of the real live program as the app does', () => {
    expect(liveExamNames(REAL_CATALOG)).toEqual(['TEAS']);
    expect(joinNames(liveExamNames(REAL_CATALOG))).toBe('TEAS');
  });

  it('falls back to the program name when it has no short exam name', () => {
    const unnamed = { ...REAL_CATALOG, programs: [{ ...REAL_TEAS, exam_short_name: null }] };

    expect(liveExamNames(unnamed)).toEqual(['ATI TEAS 7']);
  });

  it('joins several names in plain English', () => {
    expect(joinNames(['TEAS', 'NCLEX-RN'])).toBe('TEAS and NCLEX-RN');
    expect(joinNames(['TEAS', 'NCLEX-RN', 'HESI'])).toBe('TEAS, NCLEX-RN, and HESI');
  });

  it('names nothing when the app is unknown or runs nothing', () => {
    expect(liveExamNames(null)).toEqual([]);
    expect(joinNames([])).toBeNull();
  });
});
