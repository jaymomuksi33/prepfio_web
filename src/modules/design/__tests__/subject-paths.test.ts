import { describe, expect, it } from 'vitest';
import { catalogWithPrograms, REAL_CATALOG, REAL_TEAS } from '@/modules/catalog/__fixtures__';
import { EXAM_PAGES, linkedSubjectPath, subjectPagePaths } from '../lib/exams';

const subject = (name: string, topics: number, lessons: number) => ({
  slug: name.toLowerCase(),
  name,
  topics_count: topics,
  topics: Array.from({ length: topics }, (_, index) => ({ slug: `t${index}`, name: `Topic ${index}` })),
  lessons_count: lessons,
});

describe('which subjects have a page of their own', () => {
  it('needs lessons for a TEAS curriculum and topics for the other exams', () => {
    expect(linkedSubjectPath(EXAM_PAGES.teas, subject('Science', 2, 0))).toBeNull();
    expect(linkedSubjectPath(EXAM_PAGES.teas, subject('Science', 2, 3))).toBe('/pre-nursing/teas-7/science-curriculum');
    expect(linkedSubjectPath(EXAM_PAGES.hesi, subject('Grammar', 0, 0))).toBeNull();
    expect(linkedSubjectPath(EXAM_PAGES.hesi, subject('Grammar', 1, 0))).toBe('/pre-nursing/hesi-a2/grammar');
  });

  it('lists exactly those pages of the published programs', () => {
    const hesi = { ...REAL_TEAS, slug: 'hesi-a2', subjects: [subject('Chemistry', 1, 0), subject('Grammar', 0, 0)] };
    const paths = subjectPagePaths({ ...REAL_CATALOG, programs: [...catalogWithPrograms('ati-teas-7').programs, hesi] });

    expect(paths).toContain('/pre-nursing/hesi-a2/chemistry');
    expect(paths).not.toContain('/pre-nursing/hesi-a2/grammar');
    expect(paths.filter((path) => path.startsWith('/nclex-rn/'))).toEqual([]);
    expect(subjectPagePaths({ ...REAL_CATALOG, programs: [] })).toEqual([]);
  });
});
