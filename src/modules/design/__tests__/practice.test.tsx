import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { REAL_CATALOG, REAL_TEAS } from '@/modules/catalog/__fixtures__';
import { REAL_PRACTICE } from '@/modules/practice/__fixtures__';
import response from '@/modules/practice/__fixtures__/set.json';
import { START_QUIZ, type QuizState } from '@/modules/practice/lib/quiz';
import { PracticeSetResponseSchema } from '@/modules/practice/types';
import { PracticePageView } from '../components/practice/practice-page';
import { PracticeRoute, SampleRoute } from '../components/practice/practice-route';
import { QuizView } from '../components/practice/quiz-view';
import { SamplePracticeView } from '../components/practice/sample-practice';
import { PracticeSessionProvider } from '../components/practice/session';
import { practicePagePaths } from '../lib/practice-pages';

const catalog = vi.fn();
const list = vi.fn();
const sets = vi.fn();

vi.mock('@/modules/core/lib/env', () => ({ SITE_URL: 'https://prepfio.com', ENV: {} }));
vi.mock('@/modules/catalog/lib/api-client', () => ({ fetchLiveCatalog: () => catalog() }));
vi.mock('@/modules/practice/lib/api-client', () => ({ fetchPracticeList: () => list(), fetchPracticeSet: (program: string, subject: string) => sets(program, subject) }));
vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(),
  notFound: () => {
    throw new Error('NOT_FOUND');
  },
}));

const SET = PracticeSetResponseSchema.parse(response).data;
function present<T>(value: T | null | undefined): T {
  if (value === null || value === undefined) throw new Error('missing in the fixture');

  return value;
}

const [FIRST, SECOND] = [present(SET.questions[0]), present(SET.questions[1])];
const label = (correct: boolean) => present(FIRST.options.find((option) => option.correct === correct)).label;

const quiz = (state: Partial<QuizState> = {}, set = SET) =>
  renderToStaticMarkup(
    <PracticeSessionProvider set={set} initial={{ ...START_QUIZ, ...state }}>
      <QuizView title="Science" />
    </PracticeSessionProvider>,
  );

describe('the practice session', () => {
  it('asks the first question and waits for an answer', () => {
    const page = quiz();

    expect(page).toContain(`Question 1 of ${SET.question_count} · Tutor Mode`);
    expect(page).toContain('Your explanation appears here');
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Submit Answer/);
    expect(page).not.toContain('Calculator');
    expect(page.match(/type="radio"/g)).toHaveLength(FIRST.options.length);
  });

  it('names the progress bar in a way screen readers announce', () => {
    expect(quiz()).toContain(`role="img" aria-label="0 of ${SET.questions.length} questions answered"`);
    expect(quiz({ answers: { [FIRST.id]: label(true) } })).toContain(`aria-label="1 of ${SET.questions.length} questions answered"`);
  });

  it('explains an answer in tutor mode, with the FIO steps where there are any', () => {
    const wrong = quiz({ answers: { [FIRST.id]: label(false) }, pending: label(false) });
    expect(wrong).toContain('Incorrect');
    expect(wrong).toContain(`Correct answer: ${label(true)}.`);
    expect(wrong).toContain('Why this answer is correct');
    expect(wrong).toContain('>Next Question</button>');
    expect(wrong).not.toContain('FIO Breakdown');

    const fio = { find: 'Find it', identify: 'Name it', optimize: 'Choose it' };
    const helped = quiz({ answers: { [FIRST.id]: label(true) }, pending: label(true) }, { ...SET, questions: [{ ...FIRST, fio }, SECOND] });
    expect(helped).toContain('FIO Breakdown');
    expect(helped).toContain('Choose it');
    expect(helped).toContain('You selected the correct answer.');
  });

  it('gives no feedback in exam mode and can go back', () => {
    const page = quiz({ mode: 'test', index: 1, answers: { [FIRST.id]: label(true) } });

    expect(page).toContain('Exam Mode');
    expect(page).toContain('>Previous</button>');
    expect(page).not.toContain('Why this answer is correct');
    expect(page).toContain('to see your score');
  });

  it('offers the calculator for mathematics', () => {
    expect(quiz({}, { ...SET, questions: [{ ...FIRST, subject: 'MATHS' }] })).toContain('Calculator');
  });

  it('ends with the score in exam mode, and sends the answers to sign-up', () => {
    const page = quiz({ mode: 'test', done: true, answers: { [FIRST.id]: label(true) } });

    expect(page).toContain('Exam preview complete!');
    expect(page).toContain(`1 of ${SET.questions.length} correct`);
    expect(page).toContain('Performance by subject');
    expect(page).toContain(`answers%5B${FIRST.id}%5D=${label(true)}`);
    expect(page).toContain('mode=test');
    expect(quiz({ done: true })).toContain(`You completed all ${SET.questions.length} questions!`);
  });
});

describe('a TEAS practice page', () => {
  const links = [{ slug: 'free' as const, label: 'All Subjects' }, { slug: 'science' as const, label: 'Science' }];
  const page = renderToStaticMarkup(<PracticePageView slug="science" set={SET} links={links} sold />);

  it('has the design’s sections and says how many questions are free', () => {
    const at = ['Free TEAS 7 Science Practice Test', 'This free preview contains', 'Choose your practice mode', 'What is covered in TEAS science practice?', 'Ready for more practice?', 'Frequently asked questions', 'Ready to figure it out'].map((heading) => page.indexOf(heading));

    expect(at.every((position) => position > -1)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
    expect(page).toContain(`${SET.question_count} questions.`);
    expect(page).toContain('href="/pre-nursing/teas-7/free-practice-test"');
    expect(page).toContain('aria-current="page"');
    expect(page).toContain('Explore TEAS plans');
    expect(page).not.toContain('\u2014');
  });

  it('leaves plans out while none are sold', () => {
    const bare = renderToStaticMarkup(<PracticePageView slug="science" set={SET} links={links} sold={false} />);

    expect(bare).not.toContain('#pricing');
  });
});

describe('the sample practice of the other exams', () => {
  const sample = renderToStaticMarkup(<SamplePracticeView exam="hesi" sets={[SET]} sold />);

  it('asks a question under the chosen subject', () => {
    expect(sample).toContain('Try free HESI A2 practice.');
    expect(sample).toContain(`${SET.subject.name} practice`);
    expect(sample).toContain('Check my answer');
    expect(sample).toContain('href="/pre-nursing/hesi-a2/practice?subject=science"');
    expect(sample).toContain('href="/pre-nursing/hesi-a2#pricing"');
    expect(sample).not.toContain('connected in production');
  });
});

describe('practice addresses', () => {
  it('serve a TEAS subject that offers practice, and no other', async () => {
    catalog.mockResolvedValue(REAL_CATALOG);
    list.mockResolvedValue(REAL_PRACTICE);
    sets.mockResolvedValue(SET);

    expect(renderToStaticMarkup(await PracticeRoute({ slug: 'free' }))).toContain('Free ATI TEAS 7 Practice Test');
    expect(sets).toHaveBeenLastCalledWith('ati-teas-7', 'all');
    await PracticeRoute({ slug: 'math' });
    expect(sets).toHaveBeenLastCalledWith('ati-teas-7', present(REAL_TEAS.subjects.find((subject) => /math/i.test(subject.name))).slug);

    list.mockResolvedValue([]);
    await expect(PracticeRoute({ slug: 'free' })).rejects.toThrow('NOT_FOUND');
  });

  it('serve the other exams only while they offer practice', async () => {
    catalog.mockResolvedValue({ ...REAL_CATALOG, programs: [{ ...REAL_TEAS, slug: 'hesi-a2' }] });
    list.mockResolvedValue([{ ...present(REAL_PRACTICE[0]), slug: 'hesi-a2' }]);
    sets.mockResolvedValue(SET);

    expect(renderToStaticMarkup(await SampleRoute({ exam: 'hesi' }))).toContain('HESI A2 practice');
    await expect(SampleRoute({ exam: 'nclex' })).rejects.toThrow('NOT_FOUND');
  });

  it('are listed for the sitemap as offered', () => {
    const paths = practicePagePaths(REAL_PRACTICE);

    expect(paths).toContain('/pre-nursing/teas-7/free-practice-test');
    expect(paths).toContain('/pre-nursing/teas-7/science-practice-test');
    expect(paths).not.toContain('/nclex-rn/practice');
    expect(practicePagePaths([])).toEqual([]);
  });
});
