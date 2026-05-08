import type { Stat } from '../types';

export const MOCK_STATS: readonly Stat[] = [
  {
    id: 'stat-pass-rate',
    value: 94,
    suffix: '%',
    format: 'percent',
    label: 'First-attempt NCLEX pass rate',
  },
  {
    id: 'stat-students',
    value: 50000,
    suffix: '+',
    format: 'number',
    label: 'US nurses prepped',
  },
  {
    id: 'stat-rating',
    value: 4.8,
    suffix: '★',
    format: 'rating',
    label: 'Average rating · 12,400 reviews',
  },
  {
    id: 'stat-questions',
    value: 2_700_000,
    suffix: '+',
    format: 'number',
    label: 'Questions answered this year',
  },
];
