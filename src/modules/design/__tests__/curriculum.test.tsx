import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { CurriculumResponseSchema } from '@/modules/curriculum/types';
import response from '@/modules/curriculum/__fixtures__/science.json';
import { CurriculumPageView } from '../components/curriculum/curriculum-page';
import { SubjectPageView } from '../components/curriculum/subject-page';
import { CURRICULA, unitSymbol } from '../lib/curricula';
import { EXAM_PAGES } from '../lib/exams';

vi.mock('@/modules/core/lib/env', () => ({ SITE_URL: 'https://prepfio.com', ENV: {} }));

const SCIENCE = CurriculumResponseSchema.parse(response).data;
const LESSONS = SCIENCE.units.reduce((total, unit) => total + unit.lessons.length, 0);

const render = (overrides: Partial<typeof SCIENCE> = {}, practiceCount: number | null = 5, sold = true) =>
  renderToStaticMarkup(
    <CurriculumPageView copy={CURRICULA.science} curriculum={{ ...SCIENCE, ...overrides }} practiceCount={practiceCount} sold={sold} />,
  );

describe('a TEAS curriculum page', () => {
  const page = render();

  it('has the sections of the design, in order', () => {
    const at = ['Science Curriculum', 'What you&#x27;ll learn', 'See how we teach', 'knowledge into practice.', 'Preparing for ATI TEAS 7 Science', 'Frequently asked questions', 'Ready to figure it out?'].map((heading) =>
      page.indexOf(heading),
    );

    expect(at.every((position) => position > -1)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
    expect(page).toContain('class="pfd pfd-curriculum"');
    expect(page).not.toContain('\u2014');
  });

  it('counts and lists the units and lessons the app teaches', () => {
    expect(page).toContain(`<strong>${SCIENCE.units.length}</strong><span>Curriculum units</span>`);
    expect(page).toContain(`<strong>${LESSONS}</strong><span>Structured lessons</span>`);
    for (const unit of SCIENCE.units) {
      expect(page).toContain(unit.name);
      expect(page).toContain(`${unit.lessons.length} lessons`);
    }
    expect(page).toContain(`${LESSONS} structured lessons across`);
  });

  it('marks one lesson as the free sample and shows the extract the app gives', () => {
    expect(page.match(/>Free sample</g)).toHaveLength(1);
    expect(page).toContain('id="sample-lesson"');
    expect(page).toContain(SCIENCE.sample?.title);
    expect(page).toContain(SCIENCE.sample?.takeaway?.slice(0, 20));

    const withImage = render({ sample: SCIENCE.sample && { ...SCIENCE.sample, image: { url: 'https://study.example/storage/a.webp', caption: 'A diagram' } } });
    expect(withImage).toContain('src="https://study.example/storage/a.webp"');
    expect(withImage).toContain('A diagram');

    const none = render({ sample: null });
    expect(none).not.toContain('id="sample-lesson"');
    expect(none).not.toContain('Free sample');
  });

  it('lists a repeated objective once and marks one sample among lessons of the same title', () => {
    const lesson = { title: 'Same title', objectives: ['Add fractions.', 'Add fractions.'], estimated_minutes: null };
    const sample = { title: 'Same title', unit: 'Numbers', blocks: [], image: null, takeaway: null };
    const html = render({ units: [{ name: 'Numbers', summary: null, lessons: [lesson, lesson] }], sample });

    expect(html.match(/<li>Add fractions\.<\/li>/g)).toHaveLength(2);
    expect(html.match(/>Free sample</g)).toHaveLength(1);
  });

  it('offers practice and plans only where there are any', () => {
    expect(page).toContain('Try 5 free science questions');
    expect(page).toContain('href="/pre-nursing/teas-7/science-practice-test"');
    expect(page).toContain('Explore TEAS plans');

    const bare = render({}, null, false);
    expect(bare).not.toContain('practice-test');
    expect(bare).not.toContain('Explore TEAS plans');
    expect(bare).not.toContain('#pricing');
  });

  it('abbreviates units as the design does', () => {
    expect(
      ['Human Anatomy and Physiology', 'Biology', 'Chemistry', 'SCIENTIFIC REASONING', 'Numbers and Algebra', 'Key Ideas and Details', 'Measurements and Data', 'Probability Theory', 'Genetics'].map(unitSymbol),
    ).toEqual(['HAP', 'BIO', 'CHEM', 'SR', 'NUM', 'KEY', 'DATA', 'PT', 'GENE']);
  });
});

describe('a subject page of the other exams', () => {
  const subject = { slug: 'chemistry', name: 'Chemistry', topics_count: 1, topics: [{ slug: 'atoms', name: 'Atomic structure' }], lessons_count: 0 };
  const page = renderToStaticMarkup(<SubjectPageView page={EXAM_PAGES.hesi} subject={subject} practice sold />);

  it('lists the topics the app has for the subject', () => {
    expect(page).toContain('<h1>Chemistry</h1>');
    expect(page).toContain('Understand basic chemical principles');
    expect(page).toContain('<h3>Atomic structure</h3>');
    expect(page).toContain('href="/pre-nursing/hesi-a2/practice?subject=chemistry"');
    expect(page).toContain('href="/pre-nursing/hesi-a2#pricing"');
    expect(page).not.toContain('Statamic');
  });
});
