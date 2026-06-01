import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import { type EntriesResult, type LabeledValue, lv, oneOf, rows } from '@/modules/cms/lib/map';
import { GET_ALL_STATS_QUERY } from './queries/stats';
import type { Stat, StatFormat } from '../types';

const STAT_FORMATS = ['number', 'percent', 'rating'] as const;

interface StatResponse {
  readonly id: string;
  readonly value: number | null;
  readonly suffix: string | null;
  readonly format: LabeledValue | null;
  readonly label: string;
}

function mapStat(s: StatResponse): Stat {
  return {
    id: s.id,
    value: s.value ?? 0,
    suffix: s.suffix ?? '',
    format: oneOf<StatFormat>(STAT_FORMATS, lv(s.format), 'number'),
    label: s.label,
  };
}

export async function fetchAllStats(): Promise<readonly Stat[]> {
  'use cache';
  cacheTag('stats');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const result = await executeGraphQLQuery<EntriesResult<StatResponse>>(GET_ALL_STATS_QUERY);
  return rows(result).map(mapStat);
}
