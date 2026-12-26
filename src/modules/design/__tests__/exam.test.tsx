import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { catalogWithPrograms, REAL_CATALOG, REAL_TEAS } from '@/modules/catalog/__fixtures__';
import type { LiveCatalog, LiveProgram } from '@/modules/catalog/types';
import { REAL_PRACTICE } from '@/modules/practice/__fixtures__';
import empty from '../__fixtures__/proof-empty.json';
import filled from '../__fixtures__/proof.json';
import { ExamPageView } from '../components/exam/exam-page';
import { EXAM_PAGES, type ExamKey } from '../lib/exams';
import { parseProof } from '../lib/proof';

vi.mock('@/modules/core/lib/env', () => ({ SITE_URL: 'https://prepfio.com', ENV: {} }));

const NONE = parseProof(empty.data);
const PROOF = parseProof(filled.data);

/** HESI A2 as production has it: seven subjects, no lessons and no questions yet. */
const BARE_HESI: LiveProgram = {
  ...REAL_TEAS,
  slug: 'hesi-a2',
  name: 'HESI A2',
  counts: { subjects: 7, topics: 0, lessons: 0, questions: 0 },
  plans: [],
  subjects: ['Mathematics', 'Reading Comprehension', 'Vocabulary and General Knowledge', 'GRAMMAR', 'Biology', 'Chemistry', 'Human Anatomy and Physiology'].map(
    (name) => ({ slug: name.toLowerCase().replaceAll(' ', '-'), name, topics_count: 0, topics: [], lessons_count: 0 }),
  ),
};

interface Given {
  readonly catalog?: LiveCatalog | null;
  readonly program?: LiveProgram | null;
  readonly practice?: boolean;
  readonly proven?: boolean;
}

const render = (exam: ExamKey, { program = REAL_TEAS, practice = true, proven = false }: Given = {}) =>
  renderToStaticMarkup(
    <ExamPageView
      page={EXAM_PAGES[exam]}
      program={program}
      practice={practice ? (REAL_PRACTICE[0] ?? null) : null}
      proof={proven ? PROOF : NONE}
    />,
  );

describe('an exam page', () => {
  const page = render('teas');

  it('has the sections of the design, in order', () => {
    const headings = [
      'ATI TEAS 7 prep.',
      'Everything the TEAS covers.',
      'A smarter way to prepare.',
      'Figure it out.',
      'Choose your time to prepare.',
      'We&#x27;ve got you.',
      'Ready to figure it out',
    ];
    const at = headings.map((heading) => page.indexOf(heading));

    expect(at.every((position) => position > -1)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
    expect(page).toContain('class="pfd-teas"');
    expect(page).not.toContain('\u2014');
  });

  it('takes its subjects and topics from the app', () => {
    expect(page).toContain(`${REAL_TEAS.subjects.length} exam subjects`);
    for (const subject of REAL_TEAS.subjects) {
      expect(page).toContain(subject.name.replaceAll('&', '&amp;'));
      for (const topic of subject.topics.slice(0, 4)) expect(page).toContain(`<li>${topic.name.replaceAll('&', '&amp;').replaceAll('\'', '&#x27;')}</li>`);
    }
    expect(page).toContain('href="/pre-nursing/teas-7/science-curriculum"');
  });

  it('words the facts and buttons as the design does', () => {
    expect(page).toContain('Complete curriculum');
    expect(page).toContain(`Explore each of the four subjects`);
    expect(page).toContain('Explore science curriculum');
    expect(page).toContain('Explore English and Language Usage curriculum'.replace(' and Language Usage', ''));
    expect(render('hesi', { program: { ...BARE_HESI, subjects: REAL_TEAS.subjects } })).toContain('Targeted curriculum');
    expect(render('hesi', { program: BARE_HESI })).toContain('Explore seven subject areas');
  });

  it('uses the design short names on the HESI A2 tabs and the app names on the panels', () => {
    const hesi = render('hesi', { program: BARE_HESI });

    for (const tab of ['Math', 'Reading', 'Vocabulary', 'Grammar', 'Anatomy &amp; Physiology']) expect(hesi).toContain(`>${tab}</button>`);
    expect(hesi).toContain('<h3>Vocabulary and General Knowledge</h3>');
    expect(hesi).toContain('class="wrap factgrid" data-count="1"');
  });

  it('claims no lessons, questions or topics a program does not have yet', () => {
    const bare = render('hesi', { program: BARE_HESI, practice: false });

    expect(bare).toContain('7 subject areas');
    expect(bare).toContain('Human Anatomy and Physiology');
    for (const claim of ['Structured lessons', 'Exam-style practice', 'Measure your readiness', 'curriculum</a>', 'class="checks"']) {
      expect(bare).not.toContain(claim);
    }
  });

  it('offers free practice only where the app has it', () => {
    expect(page).toContain('href="/pre-nursing/teas-7/free-practice-test"');
    expect(page).toContain('Can I try PrepFio before I subscribe?');

    const without = render('teas', { practice: false });
    expect(without).not.toContain('free-practice-test');
    expect(without).not.toContain('Can I try PrepFio before I subscribe?');
  });

  it('sells the plans on sale and nothing when there are none', () => {
    expect(page).toContain('$39');
    expect(page).toContain(`href="${REAL_TEAS.plans[0]?.checkout_url}"`);
    expect(page).toContain('3 months of access');
    expect(page).not.toContain('Illustrative pricing');

    const unsold = render('teas', { program: { ...REAL_TEAS, plans: [] } });
    expect(unsold).not.toContain('id="pricing"');
    expect(unsold).not.toContain('href="#pricing"');
    expect(unsold).toContain('/register');
  });

  it('claims nothing about students until it has been entered', () => {
    for (const claim of ['2,000', 'XX%', '4.8', 'Placeholder', 'pass guarantee', 'Be ready for your next chapter', 'Hear from our students']) {
      expect(page).not.toContain(claim);
    }

    const proven = render('teas', { proven: true });
    for (const shown of ['Fixture students', 'Fixture rate', 'TEAS pass rate', 'Fixture rating', 'Fixture guarantee terms.', 'Fixture Reviewer', 'Do you offer a pass guarantee?']) {
      expect(proven).toContain(shown);
    }
    // Another exam's review stays on that exam's page.
    expect(proven).not.toContain('Second Reviewer');
    expect(render('hesi', { program: BARE_HESI, proven: true })).toContain('Second Reviewer');
  });

  it('describes each illustration as one image and keeps its inner headings out of the page outline', () => {
    for (const exam of ['hesi', 'nclex'] as const) {
      const page = render(exam);

      expect(page).toContain('role="img" aria-label="Illustrative');
      expect(page).toContain('class="dash-rail" aria-hidden="true"');
      expect(page).toContain('class="dash-work" aria-hidden="true"');
    }
  });

  it('keeps the other exams to their own design and wording', () => {
    const nclex = render('nclex', { program: catalogWithPrograms('nclex-rn').programs[0] ?? null });

    expect(nclex).toContain('class="pfd-exam"');
    expect(nclex).toContain('Think like');
    expect(nclex).toContain('Client Needs categories');
    expect(nclex).toContain('not affiliated with or endorsed by NCSBN');
    expect(nclex).toContain('Illustrative preview');
    expect(EXAM_PAGES.nclex.quiz.right).toBe('Correct! Clarify the instructions and check understanding.');
    expect(EXAM_PAGES.teas.quiz.wrong).toBe('Not quite. The correct answer is 900 mL.');
    expect(REAL_CATALOG.programs.map((program) => program.slug)).not.toContain('nclex-rn');
  });
});
