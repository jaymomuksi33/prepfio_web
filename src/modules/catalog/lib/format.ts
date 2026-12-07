import type { LiveCatalog, LiveProgram } from '../types';

const NUMBER = new Intl.NumberFormat('en-US');

/** 1005 → "1,005". */
export function formatCount(value: number): string {
  return NUMBER.format(value);
}

/** The first segment of an exam's CMS `meta` when it states a question count, e.g. "1,250 questions" or "2,500+ NGN questions". */
const COUNT_SEGMENT = /^\s*[\d,]+\+?\s+(?:[A-Za-z-]+\s+)?(?:questions|items)\b/i;

/**
 * An exam's `meta` line with its question count replaced by the number the app really holds. The CMS wording around
 * the count is kept; a `meta` that never stated a count gets the real one in front of it.
 */
export function withLiveQuestionCount(meta: string, program: LiveProgram): string {
  const live = `${formatCount(program.counts.questions)} questions`;
  const [first = '', ...rest] = meta.split(' · ');

  return COUNT_SEGMENT.test(first) ? [live, ...rest].join(' · ') : [live, meta].filter(Boolean).join(' · ');
}

/**
 * The size of the question bank the live programs hold, for copy such as "1,005 practice questions". One live program
 * gives its own count and several give their range. Null when nothing is live or the app is unknown: copy must then
 * say nothing about a size rather than invent one.
 */
export function questionBankSize(catalog: LiveCatalog | null): string | null {
  const sizes = (catalog?.programs ?? []).map((program) => program.counts.questions).filter((size) => size > 0);
  if (sizes.length === 0) return null;

  const low = Math.min(...sizes);
  const high = Math.max(...sizes);
  return low === high ? formatCount(low) : `${formatCount(low)} to ${formatCount(high)}`;
}

/**
 * The exams the live programs prepare for, as the app names them ("TEAS"), in the app's order. Empty when nothing is
 * live or the app is unknown: copy must then fall back to wording that names no exam it cannot vouch for.
 */
export function liveExamNames(catalog: LiveCatalog | null): readonly string[] {
  return (catalog?.programs ?? []).map((program) => program.exam_short_name ?? program.name);
}

/** "TEAS", "TEAS and NCLEX-RN", "TEAS, NCLEX-RN and HESI" — or null for no names. */
export function joinNames(names: readonly string[]): string | null {
  return names.length === 0 ? null : new Intl.ListFormat('en', { style: 'long', type: 'conjunction' }).format(names);
}
