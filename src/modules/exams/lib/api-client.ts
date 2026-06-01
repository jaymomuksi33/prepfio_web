import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import { type EntriesResult, type LabeledValue, lv, oneOf, rows } from '@/modules/cms/lib/map';
import { GET_ALL_EXAMS_QUERY } from './queries/exams';
import { MOCK_EXAMS } from './mock-data';
import type { Exam, ExamColor, ExamMockupVariant } from '../types';

const EXAM_COLORS = ['cyan', 'violet', 'emerald', 'amber', 'rose', 'sky'] as const;
const EXAM_MOCKUPS = ['nclex', 'teas', 'hesi', 'banks', 'exit', 'fnp', 'ccrn'] as const;

interface ExamResponse {
  readonly id: string;
  readonly slug: string;
  readonly code: string;
  readonly title: string;
  readonly meta: string;
  readonly mockup: LabeledValue | null;
  readonly color: LabeledValue | null;
  readonly features: ReadonlyArray<string | null> | null;
}

function mapExam(e: ExamResponse): Exam {
  return {
    id: e.id,
    slug: e.slug,
    code: e.code,
    title: e.title,
    meta: e.meta,
    mockup: oneOf<ExamMockupVariant>(EXAM_MOCKUPS, lv(e.mockup), 'nclex'),
    color: oneOf<ExamColor>(EXAM_COLORS, lv(e.color), 'cyan'),
    features: (e.features ?? []).filter((f): f is string => typeof f === 'string'),
  };
}

/** Fetch every exam offering. Live Statamic GraphQL with a mock fallback. */
export async function fetchAllExams(): Promise<readonly Exam[]> {
  'use cache';
  cacheTag('exams');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_EXAMS;

  const result = await executeGraphQLQuery<EntriesResult<ExamResponse>>(GET_ALL_EXAMS_QUERY);
  return rows(result).map(mapExam);
}
