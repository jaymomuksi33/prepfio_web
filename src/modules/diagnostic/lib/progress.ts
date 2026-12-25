import * as z from 'zod';
import type { DiagnosticPreview, PreviewAnswers } from '../types';

/**
 * A visitor's place in the preview, kept in their browser so a reload or a later visit carries on from it. Nothing is
 * sent anywhere until they continue to the app.
 */
export const PROGRESS_KEY = 'prepfio.diagnostic-preview';

/** As long as the app keeps an arrival for a visitor who signs up later. */
const KEEP_MS = 7 * 24 * 60 * 60 * 1000;

export type ProgressStorage = Pick<Storage, 'getItem' | 'setItem'>;

/** The exam (its position in the list), the question shown and what has been chosen. */
export interface PreviewState {
  readonly program: number;
  readonly index: number;
  readonly answers: PreviewAnswers;
}

export const START: PreviewState = { program: 0, index: 0, answers: {} };

const SavedSchema = z.object({
  program: z.string(),
  index: z.number().int().nonnegative(),
  answers: z.record(z.string(), z.array(z.string())),
  savedAt: z.number(),
});

export function saveProgress(
  storage: ProgressStorage,
  progress: { readonly program: string; readonly index: number; readonly answers: PreviewAnswers },
  now: number = Date.now(),
): void {
  try {
    storage.setItem(PROGRESS_KEY, JSON.stringify({ ...progress, savedAt: now }));
  } catch {
    // Storage is full or refused: the quiz still works, it just does not survive a reload.
  }
}

/** What was saved, as far as the questions offered now still match it. */
export function readProgress(storage: ProgressStorage, previews: readonly DiagnosticPreview[], now: number = Date.now()): PreviewState {
  let saved: z.infer<typeof SavedSchema>;
  try {
    saved = SavedSchema.parse(JSON.parse(storage.getItem(PROGRESS_KEY) ?? 'null'));
  } catch {
    return START;
  }

  const program = previews.findIndex((preview) => preview.program.slug === saved.program);
  const preview = previews[program];
  if (!preview || now - saved.savedAt > KEEP_MS) {
    return START;
  }

  const answers: Record<string, readonly string[]> = {};
  for (const question of preview.questions) {
    const labels = (saved.answers[question.id] ?? []).filter((label) => question.options.some((option) => option.label === label));
    if (labels.length > 0) {
      answers[question.id] = labels;
    }
  }

  const unanswered = preview.questions.findIndex((question) => !answers[question.id]);
  const furthest = unanswered === -1 ? preview.questions.length - 1 : unanswered;

  return { program, index: Math.min(saved.index, furthest), answers };
}
