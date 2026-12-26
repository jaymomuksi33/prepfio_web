import type { PracticeProgram } from '@/modules/practice/types';
import { inWords } from './format';
import { EXAM_PAGES, teasSlug } from './exams';

/** The wording of the five TEAS practice pages of the design. Questions and their number come from the app. */
export type PracticeSlug = 'free' | 'math' | 'reading' | 'science' | 'english';

export interface PracticeCopy {
  readonly slug: PracticeSlug;
  /** The tab, and the heading of the session. */
  readonly label: string;
  readonly title: string;
  readonly lead: (count: number) => string;
  readonly metaDescription: string;
  readonly expectTitle: string;
  readonly expect: (count: number) => string;
  readonly topics: readonly string[];
  readonly tipsTitle: string;
  readonly tips: (count: number) => string;
}

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export const PRACTICE_PAGES: Readonly<Record<PracticeSlug, PracticeCopy>> = {
  free: {
    slug: 'free',
    label: 'All Subjects',
    title: 'Free ATI TEAS 7 Practice Test',
    lead: (count) => `Practice all four TEAS subjects with ${count} free sample questions and clear answer explanations.`,
    metaDescription: 'Practice all four ATI TEAS 7 subjects with free sample questions and clear answer explanations.',
    expectTitle: 'What to expect from this free TEAS practice test',
    expect: (count) => `This mixed-subject preview covers reading, mathematics, science, and English and language usage. Use Tutor Mode to learn from explanations as you go, or Exam Mode to complete all ${count} questions before seeing your results.`,
    topics: [
      'Reading comprehension and evidence-based conclusions',
      'Mathematics: arithmetic, ratios, percentages and algebra',
      'Science: biology, anatomy and scientific reasoning',
      'English: grammar, punctuation and language usage',
    ],
    tipsTitle: 'Tips for preparing for the TEAS 7',
    tips: (count) => `Mix your practice across subjects, then use the dedicated subject tests to focus on areas you find challenging. ${capital(inWords(count))} questions are a starting point, not a full exam or a predictor of your official TEAS score.`,
  },
  math: {
    slug: 'math',
    label: 'Mathematics',
    title: 'Free TEAS 7 Math Practice Test',
    lead: (count) => `Sharpen your ATI TEAS 7 mathematics skills with ${count} free practice questions and detailed explanations.`,
    metaDescription: 'Sharpen your ATI TEAS 7 mathematics skills with free practice questions and detailed explanations.',
    expectTitle: 'What is covered in TEAS math practice?',
    expect: () => 'Practice numerical operations, proportional reasoning, measurement, data interpretation and introductory algebra. Review the method behind each calculation so you can recognize similar problems on exam day.',
    topics: ['Fractions, decimals and percentages', 'Ratios, proportions and unit conversions', 'One-variable equations and word problems', 'Measurement, geometry and basic statistics'],
    tipsTitle: 'Tips for preparing for mathematics',
    tips: () => 'Read each question carefully and identify the quantities and units before calculating. Show your working, check whether the result makes sense, and use the calculator when appropriate.',
  },
  reading: {
    slug: 'reading',
    label: 'Reading',
    title: 'Free TEAS 7 Reading Practice Test',
    lead: (count) => `Work through ${count} free ATI TEAS 7 reading questions with clear explanations and practice making evidence-based conclusions.`,
    metaDescription: 'Work through free ATI TEAS 7 reading questions with clear explanations and practice making evidence-based conclusions.',
    expectTitle: 'What is covered in TEAS reading practice?',
    expect: () => 'Develop confidence in interpreting written material, finding key ideas and evaluating the evidence that supports an answer. Our reading preview includes short passages and practical comprehension questions.',
    topics: ['Main idea and supporting details', 'Purpose, tone and context clues', 'Fact, opinion and inference', 'Text structure and sequencing'],
    tipsTitle: 'Tips for preparing for reading',
    tips: () => 'Read the question first when helpful, return to relevant lines, and distinguish what the text actually supports from what you infer from prior experience.',
  },
  science: {
    slug: 'science',
    label: 'Science',
    title: 'Free TEAS 7 Science Practice Test',
    lead: (count) => `Review science concepts with ${count} free ATI TEAS 7 practice questions and clear answer explanations.`,
    metaDescription: 'Review science concepts with free ATI TEAS 7 practice questions and clear answer explanations.',
    expectTitle: 'What is covered in TEAS science practice?',
    expect: () => 'Build your understanding of scientific concepts, including human anatomy and physiology, biology, chemistry and scientific reasoning. Practice connecting what you know to the question being asked.',
    topics: ['Human anatomy and body systems', 'Cell biology and basic life processes', 'Chemistry and properties of matter', 'Scientific investigations and evidence'],
    tipsTitle: 'Tips for preparing for science',
    tips: () => 'Review how concepts relate to each other, use diagrams where appropriate, and practice recognizing variables and evidence in experimental scenarios.',
  },
  english: {
    slug: 'english',
    label: 'English',
    title: 'Free TEAS 7 English Practice Test',
    lead: (count) => `Practice English and Language Usage with ${count} free ATI TEAS 7 questions covering grammar, conventions and language skills.`,
    metaDescription: 'Practice English and Language Usage with free ATI TEAS 7 questions covering grammar, conventions and language skills.',
    expectTitle: 'What is covered in TEAS English practice?',
    expect: () => 'Strengthen your command of standard English and effective written communication. These TEAS English practice questions help you review grammatical rules, sentence structure, punctuation and precise word usage.',
    topics: ['Parts of speech and subject-verb agreement', 'Sentence structure and punctuation', 'Pronouns, verbs and word usage', 'Spelling and clear written expression'],
    tipsTitle: 'Tips for preparing for English',
    tips: () => 'Look at how a word functions within the sentence rather than memorizing definitions alone. Review the rule behind each incorrect answer before moving to the next question.',
  },
};

export const teasPracticePath = (slug: PracticeSlug) => `/pre-nursing/teas-7/${slug}-practice-test`;

/** Which TEAS practice pages the app's offer fills, the combined one first. */
export function teasPracticeSlugs(offers: readonly PracticeProgram[]): PracticeSlug[] {
  const offer = offers.find((entry) => entry.slug === EXAM_PAGES.teas.programSlug);
  const offered = new Set((offer?.subjects ?? []).map((subject) => teasSlug(subject.name)));

  return offered.size === 0 ? [] : Object.values(PRACTICE_PAGES).map((copy) => copy.slug).filter((slug) => slug === 'free' || offered.has(slug));
}

/** Every practice page the app's offer gives the website. */
export function practicePagePaths(offers: readonly PracticeProgram[]): string[] {
  const others = [EXAM_PAGES.hesi, EXAM_PAGES.nclex]
    .filter((page) => offers.some((offer) => offer.slug === page.programSlug && offer.subjects.length > 0))
    .map((page) => `${page.path}/practice`);

  return [...teasPracticeSlugs(offers).map(teasPracticePath), ...others];
}
