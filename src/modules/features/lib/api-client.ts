import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { IS_CMS_MOCK } from '@/modules/cms/lib/mock-mode';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import { type EntriesResult, type LabeledValue, lv, oneOf, rows } from '@/modules/cms/lib/map';
import { GET_ALL_FEATURES_QUERY } from './queries/features';
import { MOCK_FEATURES } from './mock-data';
import type { Feature, FeatureIcon } from '../types';

const FEATURE_ICONS = ['target', 'brain', 'video', 'trend', 'book', 'mobile', 'shield', 'clock', 'sparkle', 'users', 'award'] as const;

interface FeatureResponse {
  readonly id: string;
  readonly icon: LabeledValue | null;
  readonly title: string;
  readonly body: string;
}

function mapFeature(f: FeatureResponse): Feature {
  return {
    id: f.id,
    icon: oneOf<FeatureIcon>(FEATURE_ICONS, lv(f.icon), 'target'),
    title: f.title,
    body: f.body,
  };
}

export async function fetchAllFeatures(): Promise<readonly Feature[]> {
  'use cache';
  cacheTag('features');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  if (IS_CMS_MOCK) return MOCK_FEATURES;

  const result = await executeGraphQLQuery<EntriesResult<FeatureResponse>>(GET_ALL_FEATURES_QUERY);
  return rows(result).map(mapFeature);
}
