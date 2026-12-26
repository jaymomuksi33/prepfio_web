import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { REAL_CATALOG, REAL_TEAS } from '@/modules/catalog/__fixtures__';
import response from '@/modules/curriculum/__fixtures__/science.json';
import { CurriculumResponseSchema } from '@/modules/curriculum/types';
import { REAL_PRACTICE } from '@/modules/practice/__fixtures__';
import { CurriculumRoute } from '../components/curriculum/curriculum-route';
import { SubjectRoute, subjectMetadata, subjectParams } from '../components/curriculum/subject-route';

const catalog = vi.fn();
const curriculum = vi.fn();

vi.mock('@/modules/core/lib/env', () => ({ SITE_URL: 'https://prepfio.com', ENV: {} }));
vi.mock('@/modules/catalog/lib/api-client', () => ({ fetchLiveCatalog: () => catalog() }));
vi.mock('@/modules/curriculum/lib/api-client', () => ({ fetchCurriculum: (program: string, subject: string) => curriculum(program, subject) }));
vi.mock('@/modules/practice/lib/api-client', () => ({ fetchPracticeList: () => Promise.resolve(REAL_PRACTICE), fetchPracticeSet: () => Promise.resolve(null) }));
vi.mock('@/modules/seo/lib/metadata', () => ({ buildMetadata: (input: object) => Promise.resolve(input) }));
vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NOT_FOUND');
  },
}));

const SCIENCE = CurriculumResponseSchema.parse(response).data;

describe('a TEAS curriculum address', () => {
  it('asks the app for the subject the address names', async () => {
    catalog.mockResolvedValue(REAL_CATALOG);
    curriculum.mockResolvedValue(SCIENCE);

    const page = renderToStaticMarkup(await CurriculumRoute({ slug: 'science' }));
    expect(curriculum).toHaveBeenCalledWith('ati-teas-7', 'science');
    expect(page).toContain('Science Curriculum');
    expect(page).toContain('"@type":"BreadcrumbList"');
  });

  it('is not found without a curriculum to show', async () => {
    catalog.mockResolvedValue(REAL_CATALOG);
    curriculum.mockResolvedValue(null);
    await expect(CurriculumRoute({ slug: 'science' })).rejects.toThrow('NOT_FOUND');

    curriculum.mockResolvedValue({ ...SCIENCE, units: [] });
    await expect(CurriculumRoute({ slug: 'science' })).rejects.toThrow('NOT_FOUND');

    catalog.mockResolvedValue({ ...REAL_CATALOG, programs: [] });
    await expect(CurriculumRoute({ slug: 'science' })).rejects.toThrow('NOT_FOUND');
  });
});

describe('a subject address of the other exams', () => {
  const hesi = {
    ...REAL_TEAS,
    slug: 'hesi-a2',
    subjects: [
      { slug: 'chemistry', name: 'Chemistry', topics_count: 1, topics: [{ slug: 'atoms', name: 'Atomic structure' }], lessons_count: 0 },
      { slug: 'grammar', name: 'Grammar', topics_count: 0, topics: [], lessons_count: 0 },
    ],
  };

  it('exists for a published subject with topics only', async () => {
    catalog.mockResolvedValue({ ...REAL_CATALOG, programs: [hesi] });

    expect(renderToStaticMarkup(await SubjectRoute({ exam: 'hesi', subject: 'chemistry' }))).toContain('Atomic structure');
    for (const subject of ['grammar', 'nothing']) await expect(SubjectRoute({ exam: 'hesi', subject })).rejects.toThrow('NOT_FOUND');
    await expect(SubjectRoute({ exam: 'nclex', subject: 'chemistry' })).rejects.toThrow('NOT_FOUND');
  });

  it('describes itself at its own address, and not at all when there is no such subject', async () => {
    catalog.mockResolvedValue({ ...REAL_CATALOG, programs: [hesi] });

    expect(await subjectMetadata('hesi', 'chemistry')).toMatchObject({ title: 'HESI A2 Chemistry Curriculum', path: '/pre-nursing/hesi-a2/chemistry' });
    expect(await subjectMetadata('hesi', 'nothing')).toEqual({});
  });

  it('is prebuilt for those subjects, with a placeholder when there are none', async () => {
    catalog.mockResolvedValue({ ...REAL_CATALOG, programs: [hesi] });

    expect(await subjectParams('hesi')).toEqual([{ subject: 'chemistry' }]);
    expect(await subjectParams('nclex')).toEqual([{ subject: '__build_placeholder__' }]);
  });
});
