import type { PracticeQuestion } from '../types';

/** The two ways of practising, named as the app names them. */
export type QuizMode = 'tutor' | 'test';

export interface QuizState {
  readonly mode: QuizMode;
  readonly index: number;
  /** The label chosen for each answered question, by question id. */
  readonly answers: Readonly<Record<string, string>>;
  /** The label ticked for the question on screen. */
  readonly pending: string | null;
  readonly done: boolean;
}

export type QuizAction =
  | { readonly type: 'mode'; readonly mode: QuizMode }
  | { readonly type: 'choose'; readonly label: string }
  | { readonly type: 'submit' | 'next' | 'previous' | 'retry' | 'restart' };

export const START_QUIZ: QuizState = { mode: 'tutor', index: 0, answers: {}, pending: null, done: false };

/** Moves to a question, ticking what was answered there before; past the last one the set is done. */
function goTo(state: QuizState, index: number, ids: readonly string[]): QuizState {
  if (index >= ids.length) return { ...state, pending: null, done: true };

  return { ...state, index, pending: state.answers[ids[index] ?? ''] ?? null };
}

export function quizReducer(state: QuizState, action: QuizAction, ids: readonly string[]): QuizState {
  const id = ids[state.index] ?? '';
  // In tutor mode an answered question shows its explanation and is closed.
  const revealed = state.mode === 'tutor' && state.answers[id] !== undefined;

  switch (action.type) {
    case 'mode':
      return Object.keys(state.answers).length > 0 || state.done ? state : { ...state, mode: action.mode };
    case 'choose':
      return revealed ? state : { ...state, pending: action.label };
    case 'submit': {
      if (revealed || state.pending === null) return state;
      const answered = { ...state, answers: { ...state.answers, [id]: state.pending } };

      return state.mode === 'tutor' ? answered : goTo(answered, state.index + 1, ids);
    }
    case 'next':
      return revealed ? goTo(state, state.index + 1, ids) : state;
    case 'previous': {
      if (state.mode !== 'test' || state.index === 0) return state;
      const answers = state.pending === null ? state.answers : { ...state.answers, [id]: state.pending };

      return goTo({ ...state, answers }, state.index - 1, ids);
    }
    case 'retry': {
      const answers = Object.fromEntries(Object.entries(state.answers).filter(([key]) => key !== id));

      return { ...state, answers, pending: null };
    }
    case 'restart':
      return { ...START_QUIZ, mode: state.mode };
  }
}

export interface Score {
  readonly correct: number;
  readonly total: number;
  readonly percent: number;
  readonly subjects: readonly { readonly name: string; readonly correct: number; readonly total: number }[];
}

export function scoreOf(questions: readonly PracticeQuestion[], answers: QuizState['answers']): Score {
  const subjects = new Map<string, { correct: number; total: number }>();
  let correct = 0;
  for (const question of questions) {
    const right = question.options.some((option) => option.correct && option.label === answers[question.id]);
    const tally = subjects.get(question.subject) ?? { correct: 0, total: 0 };
    subjects.set(question.subject, { correct: tally.correct + Number(right), total: tally.total + 1 });
    correct += Number(right);
  }

  return {
    correct,
    total: questions.length,
    percent: questions.length === 0 ? 0 : Math.round((100 * correct) / questions.length),
    subjects: Array.from(subjects, ([name, tally]) => ({ name, ...tally })),
  };
}

/** The app's sign-up address for this set, with what the visitor has answered, so they carry on where they are. */
export function handoffUrl(startUrl: string, mode: QuizMode, answers: QuizState['answers']): string {
  const url = new URL(startUrl);
  url.searchParams.set('mode', mode);
  for (const [id, label] of Object.entries(answers)) url.searchParams.set(`answers[${id}]`, label);

  return url.toString();
}

const ENTITIES: Readonly<Record<string, string>> = { '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#039;': "'", '&#39;': "'", '&nbsp;': ' ', '&amp;': '&' };

/** Authored HTML as a line of words. */
export function plainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&(?:lt|gt|quot|#0?39|nbsp|amp);/g, (entity) => ENTITIES[entity] ?? entity)
    .trim();
}
