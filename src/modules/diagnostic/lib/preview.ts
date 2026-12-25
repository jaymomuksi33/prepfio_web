import type { PreviewAnswers, PreviewQuestion } from '../types';

/** The answers after the visitor picks an option: select all toggles it, the other types replace the choice. */
export function toggleAnswer(answers: PreviewAnswers, question: PreviewQuestion, label: string): PreviewAnswers {
  const chosen = answers[question.id] ?? [];
  const next =
    question.type === 'MMA'
      ? question.options.map((option) => option.label).filter((option) => (option === label) !== chosen.includes(option))
      : [label];

  return { ...answers, [question.id]: next };
}

/** Where the app takes over, carrying the answers as `answers[id]=A,C`. */
export function handoffUrl(startUrl: string, program: string, answers: PreviewAnswers): string {
  const url = new URL(startUrl);
  url.searchParams.set('program', program);
  for (const [question, labels] of Object.entries(answers)) {
    if (labels.length > 0) {
      url.searchParams.set(`answers[${question}]`, labels.join(','));
    }
  }

  return url.toString();
}
