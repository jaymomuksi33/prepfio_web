import { cacheLife, cacheTag } from 'next/cache';
import { APP_CACHE, APP_FAILURE_CACHE, readApp } from '@/modules/core/lib/app-api';
import { PracticeListResponseSchema, PracticeSetResponseSchema, type PracticeProgram, type PracticeSet } from '../types';

/** The programs and subjects with free practice; none while the app offers none or cannot be reached. */
export async function fetchPracticeList(): Promise<PracticeProgram[]> {
  'use cache';
  cacheTag('catalog');

  const answer = await readApp('practice', (body) => PracticeListResponseSchema.parse(body).data);
  cacheLife(answer.ok ? APP_CACHE : APP_FAILURE_CACHE);

  return answer.ok ? answer.data : [];
}

/** One free set; null when there is none. */
export async function fetchPracticeSet(program: string, subject: string): Promise<PracticeSet | null> {
  'use cache';
  cacheTag('catalog');

  const answer = await readApp(
    `practice/${encodeURIComponent(program)}/${encodeURIComponent(subject)}`,
    (body) => PracticeSetResponseSchema.parse(body).data,
  );
  cacheLife(answer.ok || answer.missing ? APP_CACHE : APP_FAILURE_CACHE);

  return answer.ok ? answer.data : null;
}
