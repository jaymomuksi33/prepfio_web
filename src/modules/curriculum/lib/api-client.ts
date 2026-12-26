import { cacheLife, cacheTag } from 'next/cache';
import { APP_CACHE, APP_FAILURE_CACHE, readApp } from '@/modules/core/lib/app-api';
import { CurriculumResponseSchema, type Curriculum } from '../types';

/** One subject's curriculum; null while the app does not publish it or cannot be reached. */
export async function fetchCurriculum(program: string, subject: string): Promise<Curriculum | null> {
  'use cache';
  cacheTag('catalog');

  const answer = await readApp(
    `programs/${encodeURIComponent(program)}/subjects/${encodeURIComponent(subject)}`,
    (body) => CurriculumResponseSchema.parse(body).data,
  );
  cacheLife(answer.ok || answer.missing ? APP_CACHE : APP_FAILURE_CACHE);

  return answer.ok ? answer.data : null;
}
