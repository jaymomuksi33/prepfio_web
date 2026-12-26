/** The wording of the four TEAS curriculum pages of the design. Units, lessons and the sample come from the app. */
export interface CurriculumCopy {
  readonly slug: 'science' | 'math' | 'reading' | 'english';
  /** The subject as the page writes it. */
  readonly name: string;
  /** As written in running text: "free science questions". */
  readonly word: string;
  readonly lead: string;
  readonly preparing: string;
}

export const CURRICULA: Readonly<Record<CurriculumCopy['slug'], CurriculumCopy>> = {
  science: {
    slug: 'science',
    name: 'Science',
    word: 'science',
    lead: 'Build a strong foundation in science with structured lessons, clear explanations, and practice that helps you understand what you learn.',
    preparing: 'Start by understanding how the human body’s systems function, then strengthen your knowledge of cells, inheritance, matter, and scientific investigation. Use the curriculum outline to identify topics that need more attention.',
  },
  math: {
    slug: 'math',
    name: 'Mathematics',
    word: 'mathematics',
    lead: 'Develop confidence with numbers, algebra, measurement, and data through clear explanations and worked examples.',
    preparing: 'Start with arithmetic, fractions, percentages and ratios, then work through algebra, measurement, geometry, data and statistics. Use the lesson objectives to identify topics that need more attention.',
  },
  reading: {
    slug: 'reading',
    name: 'Reading',
    word: 'reading',
    lead: 'Read with purpose, recognize key ideas and supporting evidence, and draw conclusions from a variety of texts.',
    preparing: 'Practice identifying main ideas, locating details, interpreting directions and graphics, analyzing author purpose, and evaluating evidence. Use the lesson objectives to guide focused study.',
  },
  english: {
    slug: 'english',
    name: 'English and Language Usage',
    word: 'English',
    lead: 'Strengthen grammar, punctuation, vocabulary and written communication with straightforward rules and practical examples.',
    preparing: 'Review punctuation, grammar and sentence structure first. Then study sentence types, verb tenses, diction, the writing process and word parts. Apply the rules to practice questions rather than memorizing them in isolation.',
  },
};

/** The design's abbreviations for the units it knows. */
const SYMBOLS: ReadonlyArray<readonly [RegExp, string]> = [
  [/anatomy/i, 'HAP'],
  [/^biology/i, 'BIO'],
  [/chemistry/i, 'CHEM'],
  [/reasoning/i, 'SR'],
  [/^numbers/i, 'NUM'],
  [/data/i, 'DATA'],
  [/key ideas/i, 'KEY'],
  [/craft/i, 'CRAFT'],
  [/integration/i, 'IDEAS'],
  [/conventions/i, 'ENG'],
  [/knowledge of language/i, 'LANG'],
  [/vocabulary/i, 'VOC'],
];

/** A unit's badge: the design's abbreviation, else initials, else the start of its one word. */
export function unitSymbol(name: string): string {
  const known = SYMBOLS.find(([pattern]) => pattern.test(name));
  if (known) return known[1];
  const words = name.split(/\s+/).filter((word) => !/^(and|of|the)$/i.test(word));

  return (words.length > 1 ? words.map((word) => word.charAt(0)).join('') : (words[0] ?? '')).slice(0, 4).toUpperCase();
}
