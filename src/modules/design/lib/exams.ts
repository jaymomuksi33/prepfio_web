import type { LiveCatalog, LiveProgram } from '@/modules/catalog/types';
import { programForService } from '@/modules/courses/lib/service-availability';

/** The wording of the three exam pages of the design. Subjects, topics, counts and prices come from the app. */
export type ExamKey = 'teas' | 'hesi' | 'nclex';

export interface SubjectCopy {
  /** Matches the subject by its name in the app. */
  readonly match: RegExp;
  readonly description: string;
  readonly image: 'books' | 'clipboard';
  /** The design's shorter name for the tab, where the full one would not fit the row. */
  readonly tab?: string;
}

export interface Tool {
  readonly key: 'lesson' | 'dashboard' | 'mock' | 'performance';
  readonly title: string;
  readonly text: string;
}

export interface Quiz {
  readonly category: string;
  readonly question: string;
  readonly choices: readonly string[];
  readonly correct: number;
  /** The verdict shown for the right and for a wrong choice. */
  readonly right: string;
  readonly wrong: string;
  readonly find: string;
  readonly identify: string;
  readonly optimize: string;
}

export interface ExamPage {
  readonly key: ExamKey;
  readonly service: 'teas-7' | 'hesi-a2' | 'nclex-rn';
  readonly programSlug: string;
  readonly path: string;
  readonly name: string;
  readonly short: string;
  readonly theme: 'pfd-teas' | 'pfd-exam';
  readonly title: string;
  readonly titleAccent: readonly [string, string];
  readonly lead: string;
  readonly heroNote: string;
  readonly subjectNoun: string;
  readonly lessonsNote: string;
  readonly practiceTitle: string;
  readonly mockNote: string;
  readonly curriculumTitle: string;
  /** Worded around the number of subjects the app teaches. */
  readonly curriculumText: (count: string) => string;
  readonly factNote: string;
  readonly subjects: readonly SubjectCopy[];
  readonly experienceText: string;
  readonly tools: readonly Tool[];
  /** TEAS shows screens of the app; the others draw an illustrative preview. */
  readonly preview: 'screens' | 'drawn';
  readonly quizIntro: string;
  readonly quiz: Quiz;
  readonly pricingText: string;
  readonly included: readonly string[];
  readonly questions: ReadonlyArray<{ readonly question: string; readonly answer: string }>;
  /** Asked only of a program that offers free practice. */
  readonly tryQuestion: { readonly question: string; readonly answer: string };
  readonly closing: string;
  readonly metaTitle: string;
  readonly metaDescription: string;
}

const TOOLS: readonly Tool[] = [
  { key: 'lesson', title: 'Learn the concepts', text: 'Clear, structured lessons so you build understanding before answering questions.' },
  { key: 'dashboard', title: 'Practice with purpose', text: 'Focus on specific topics and learn from detailed answer explanations.' },
  { key: 'mock', title: 'Prepare for exam day', text: 'Build familiarity with the exam through realistic timed simulations.' },
  { key: 'performance', title: 'Know what to study next', text: 'Use performance insights to direct your revision to weaker areas.' },
];

const PLAN_QUESTION = 'What does my plan include?';
const TRY_QUESTION = { question: 'Can I try PrepFio before I subscribe?', answer: 'Yes. Use our free practice preview to experience our questions and explanations.' };
const FIO_QUESTION = { question: 'Do all questions use the FIO method?', answer: 'No. FIO is used where a reasoning breakdown makes the question easier to understand. Direct recall questions receive suitable explanations without unnecessary steps.' };
const independent = (body: string) => ({ question: `Is PrepFio affiliated with ${body}?`, answer: `No. PrepFio is an independent exam preparation academy and is not affiliated with or endorsed by ${body}.` });
const planAnswer = (exam: string) => ({ question: PLAN_QUESTION, answer: `Each plan includes access to ${exam} lessons, practice, mock exams, study planning and review tools for the selected duration.` });

export const EXAM_PAGES: Readonly<Record<ExamKey, ExamPage>> = {
  teas: {
    key: 'teas',
    service: 'teas-7',
    programSlug: 'ati-teas-7',
    path: '/pre-nursing/teas-7',
    name: 'ATI TEAS 7',
    short: 'TEAS',
    theme: 'pfd-teas',
    title: 'ATI TEAS 7 prep.',
    titleAccent: ['Study with', 'confidence.'],
    lead: 'Everything you need to prepare for the TEAS in one place. Learn the concepts, practice with purpose, and know where you stand before exam day.',
    heroNote: 'A complete TEAS preparation academy',
    subjectNoun: 'exam subjects',
    lessonsNote: 'Build your foundation',
    practiceTitle: 'Exam-style practice',
    mockNote: 'Measure your readiness',
    curriculumTitle: 'Everything the TEAS covers.',
    curriculumText: (count) => `Explore each of the ${count} subjects with lessons and practice organized around the skills you need.`,
    factNote: 'Complete curriculum',
    subjects: [
      { match: /science/i, description: 'Understand the human body and the scientific principles behind nursing.', image: 'books' },
      { match: /math/i, description: 'Develop the quantitative skills to solve everyday problems with accuracy and confidence.', image: 'clipboard' },
      { match: /reading/i, description: 'Read passages carefully, identify the main idea, and draw conclusions supported by evidence.', image: 'books' },
      { match: /english|language/i, description: 'Strengthen grammar, vocabulary and writing skills for clear communication.', image: 'clipboard' },
    ],
    experienceText: 'Turn uncertainty into an actionable study plan, one concept at a time.',
    tools: TOOLS,
    preview: 'screens',
    quizIntro: 'When a question calls for reasoning, FIO™ helps you work through it. Try a TEAS-style example and see how we explain the answer.',
    quiz: {
      category: 'Math · Reasoning',
      question: 'A patient drinks 240 mL of water at breakfast and 360 mL at lunch. If their daily goal is 1.5 L, how many more milliliters do they need?',
      choices: ['600 mL', '900 mL', '1,140 mL', '2,100 mL'],
      correct: 1,
      right: 'Correct! The answer is 900 mL.',
      wrong: 'Not quite. The correct answer is 900 mL.',
      find: 'The question asks for the remaining volume in mL.',
      identify: 'Convert 1.5 L to 1,500 mL, then add the amounts already consumed: 600 mL.',
      optimize: '1,500 − 600 = 900 mL. Choose 900 mL.',
    },
    pricingText: 'Every plan includes full TEAS 7 academy access. Choose the duration that fits your exam date.',
    included: [
      'Structured TEAS 7 lessons across all subjects',
      'Exam-style practice questions',
      'Detailed answer explanations and FIO when applicable',
      'Realistic full-length mock exams',
      'Personalized study plan and performance insights',
      'Review tools for incorrect, guessed and bookmarked questions',
    ],
    questions: [
      { question: 'What is the ATI TEAS 7?', answer: 'The TEAS is an entrance assessment used by many nursing and allied health programs. It covers reading, math, science, and English and language usage.' },
      planAnswer('TEAS 7'),
      FIO_QUESTION,
      independent('ATI'),
    ],
    tryQuestion: TRY_QUESTION,
    closing: 'Your next step toward nursing school starts here.',
    metaTitle: 'ATI TEAS 7 Prep: Lessons, Practice and Mock Exams',
    metaDescription: 'Prepare for the ATI TEAS 7 in one place: structured lessons, exam-style practice with clear explanations, mock exams and a study plan.',
  },
  hesi: {
    key: 'hesi',
    service: 'hesi-a2',
    programSlug: 'hesi-a2',
    path: '/pre-nursing/hesi-a2',
    name: 'HESI A2',
    short: 'HESI A2',
    theme: 'pfd-exam',
    title: 'HESI A2 prep.',
    titleAccent: ['Study with', 'confidence.'],
    lead: 'Everything you need to prepare for the HESI A2 in one place. Learn the concepts, practice with purpose, and know where you stand before exam day.',
    heroNote: 'A complete HESI A2 preparation academy',
    subjectNoun: 'subject areas',
    lessonsNote: 'Build your foundation',
    practiceTitle: 'Exam-style practice',
    mockNote: 'Measure your readiness',
    curriculumTitle: 'Explore the HESI A2 curriculum.',
    curriculumText: (count) => `Explore ${count} subject areas with lessons and practice. Confirm the required sections with your nursing program.`,
    factNote: 'Targeted curriculum',
    subjects: [
      { match: /anatomy/i, tab: 'Anatomy & Physiology', description: 'Build a solid understanding of the structures and functions of the human body.', image: 'clipboard' },
      { match: /math/i, tab: 'Math', description: 'Strengthen the essential numerical and measurement skills used in healthcare and everyday problems.', image: 'books' },
      { match: /reading/i, tab: 'Reading', description: 'Practice identifying main ideas, interpreting passages and drawing evidence-based conclusions.', image: 'books' },
      { match: /vocab/i, tab: 'Vocabulary', description: 'Develop general and healthcare-related vocabulary, recognizing meaning through context.', image: 'books' },
      { match: /grammar/i, tab: 'Grammar', description: 'Build confidence with the conventions of written English and effective sentence construction.', image: 'clipboard' },
      { match: /biology/i, tab: 'Biology', description: 'Review the fundamental principles of living organisms, their cells and life processes.', image: 'books' },
      { match: /chemistry/i, tab: 'Chemistry', description: 'Understand basic chemical principles, from atoms and reactions to solutions.', image: 'clipboard' },
    ],
    experienceText: 'Turn uncertainty into an actionable study plan, one concept at a time.',
    tools: TOOLS,
    preview: 'drawn',
    quizIntro: 'When a question calls for reasoning, FIO™ helps you work through it. Try a HESI-style example and see how we explain the answer.',
    quiz: {
      category: 'Math · Reasoning',
      question: 'A student has a 120-question study set. They complete 35% on Monday and 25% on Tuesday. How many questions are left to complete?',
      choices: ['36', '48', '72', '84'],
      correct: 1,
      right: 'Correct! The answer is 48 questions.',
      wrong: 'Not quite. The correct answer is 48 questions.',
      find: 'Find the number of questions remaining out of 120.',
      identify: 'Add 35% and 25% to find that 60% is completed. That leaves 40%.',
      optimize: '40% × 120 = 48. Choose 48 questions.',
    },
    pricingText: 'Every plan includes full HESI A2 academy access. Choose the duration that fits your exam date.',
    included: [
      'Structured HESI A2 lessons across all subjects',
      'Exam-style practice questions',
      'Detailed answer explanations and FIO when applicable',
      'Exam-style mock exams',
      'Personalized study plan and performance insights',
      'Review tools for incorrect, guessed and bookmarked questions',
    ],
    questions: [
      { question: 'What is the HESI A2?', answer: 'The HESI A2 is an entrance assessment used by many nursing and allied health programs. Required sections and passing scores vary by school; confirm your program’s requirements.' },
      planAnswer('HESI A2'),
      FIO_QUESTION,
      independent('Elsevier'),
    ],
    tryQuestion: TRY_QUESTION,
    closing: 'Your next step toward nursing school starts here.',
    metaTitle: 'HESI A2 Prep: Lessons, Practice and Mock Exams',
    metaDescription: 'Prepare for the HESI A2 by subject: lessons, exam-style practice with clear explanations, mock exams and a study plan in one academy.',
  },
  nclex: {
    key: 'nclex',
    service: 'nclex-rn',
    programSlug: 'nclex-rn',
    path: '/nclex-rn',
    name: 'NCLEX-RN',
    short: 'NCLEX-RN',
    theme: 'pfd-exam',
    title: 'NCLEX-RN prep.',
    titleAccent: ['Think like', 'a nurse.'],
    lead: 'From nursing school to licensure. Strengthen clinical judgment, practice NCLEX-style questions and build confidence for your exam.',
    heroNote: 'Your next step toward registered nursing',
    subjectNoun: 'Client Needs categories',
    lessonsNote: 'Review nursing concepts',
    practiceTitle: 'NGN-style practice',
    mockNote: 'Assess your progress',
    curriculumTitle: 'Explore the NCLEX-RN curriculum.',
    curriculumText: (count) => `Focus your study on the ${count} Client Needs categories in the NCLEX-RN test plan. Explore each area separately.`,
    factNote: 'Targeted curriculum',
    subjects: [
      { match: /safe/i, description: 'Develop the judgment needed to coordinate nursing care, prioritize clients and maintain a safe care environment.', image: 'clipboard' },
      { match: /health promotion/i, description: 'Review health education, development and preventive care throughout the lifespan.', image: 'books' },
      { match: /psycho/i, description: 'Strengthen therapeutic communication and the ability to support clients’ psychosocial needs.', image: 'books' },
      { match: /physio/i, description: 'Connect nursing knowledge to client care and clinical reasoning across body systems.', image: 'clipboard' },
    ],
    experienceText: 'Build clinical reasoning, identify knowledge gaps and make your study time count.',
    tools: [
      { key: 'lesson', title: 'Review nursing concepts', text: 'Revisit high-yield nursing concepts and connect them to clinical situations.' },
      { key: 'dashboard', title: 'Practice clinical judgment', text: 'Work through NCLEX-style scenarios with reasoned rationales and NGN-style practice.' },
      { key: 'mock', title: 'Prepare for exam day', text: 'Use timed practice and readiness assessments to identify areas for further review.' },
      { key: 'performance', title: 'Know what to study next', text: 'Use performance insights to direct your revision to weaker areas.' },
    ],
    preview: 'drawn',
    quizIntro: 'When a question calls for reasoning, FIO™ helps you work through it. Try an NCLEX-style example and see how we explain the answer.',
    quiz: {
      category: 'Management of care · Reasoning',
      question: 'A client tells the nurse, “I do not understand the instructions you just explained.” What is the most appropriate response?',
      choices: [
        'Ask the client to sign the instructions anyway.',
        'Clarify the instructions and ask the client to explain them in their own words.',
        'Repeat the same explanation more quickly.',
        'Assume the client will read the instructions at home.',
      ],
      correct: 1,
      right: 'Correct! Clarify the instructions and check understanding.',
      wrong: 'Not quite. Clarify the instructions and check understanding.',
      find: 'Find the key cue: the client says they do not understand. The question asks for the best response.',
      identify: 'Identify the need for clear communication and a way to check understanding.',
      optimize: 'Choose the response that clarifies the information and uses teach-back to check understanding.',
    },
    pricingText: 'Every plan includes full NCLEX-RN academy access. Choose the duration that fits your exam date.',
    included: [
      'Structured NCLEX-RN review across all Client Needs categories',
      'NCLEX-style questions and NGN case-based practice',
      'Detailed answer explanations and FIO when applicable',
      'Timed mock exams and readiness assessments',
      'Personalized study plan and performance insights',
      'Review tools for incorrect, guessed and bookmarked questions',
    ],
    questions: [
      { question: 'What is the NCLEX-RN?', answer: 'The NCLEX-RN is a licensure examination for entry-level registered nurses. It measures whether candidates can apply nursing knowledge and clinical judgment to provide safe, effective care. Check your nursing regulatory body’s eligibility requirements.' },
      planAnswer('NCLEX-RN'),
      { question: 'What is Next Generation NCLEX (NGN)?', answer: 'NGN uses case-based and other item formats to assess clinical judgment. Practice includes clinical scenarios and rationales.' },
      FIO_QUESTION,
      independent('NCSBN'),
    ],
    tryQuestion: TRY_QUESTION,
    closing: 'Your next step toward registered nursing starts here.',
    metaTitle: 'NCLEX-RN Prep: Clinical Judgment Practice and Review',
    metaDescription: 'Prepare for the NCLEX-RN: review by Client Needs category, NGN-style clinical judgment practice with rationales and readiness assessments.',
  },
};

/** Where a subject's own page lives, or null when the design has none for it. */
export function subjectPath(page: ExamPage, subject: { readonly slug: string; readonly name: string }): string | null {
  if (page.key !== 'teas') {
    return `${page.path}/${subject.slug}`;
  }
  const design = teasSlug(subject.name);

  return design === null ? null : `${page.path}/${design}-curriculum`;
}

/** The design's short name of a TEAS subject, as its curriculum and practice addresses use it. */
export function teasSlug(name: string): 'science' | 'math' | 'reading' | 'english' | null {
  if (/science/i.test(name)) return 'science';
  if (/math/i.test(name)) return 'math';
  if (/reading/i.test(name)) return 'reading';

  return /english|language/i.test(name) ? 'english' : null;
}

/** The address of a subject's own page, or null while the app has nothing to put on it. */
export function linkedSubjectPath(page: ExamPage, subject: LiveProgram['subjects'][number]): string | null {
  // A TEAS curriculum page lists lessons; the subject pages of the other exams list topics.
  const filled = page.key === 'teas' ? subject.lessons_count > 0 : subject.topics.length > 0;

  return filled ? subjectPath(page, subject) : null;
}

/** Every subject page the published programs give the website. */
export function subjectPagePaths(catalog: LiveCatalog | null): string[] {
  return Object.values(EXAM_PAGES).flatMap((page) =>
    (programForService(catalog, page.service)?.subjects ?? []).flatMap((subject) => linkedSubjectPath(page, subject) ?? []),
  );
}
