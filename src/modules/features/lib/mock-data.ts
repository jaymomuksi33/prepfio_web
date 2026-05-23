import type { Feature } from '../types';

export const MOCK_FEATURES: readonly Feature[] = [
  {
    id: 'feat-fidelity',
    icon: 'target',
    title: 'Real-exam fidelity',
    body: 'Questions written to match the actual format of every exam — NCLEX bow-ties and matrices, TEAS scaled items, HESI critical-thinking sets, NP case studies, CCRN clinical scenarios.',
  },
  {
    id: 'feat-cat',
    icon: 'brain',
    title: 'Adaptive practice engine',
    body: 'Practice with the algorithm your real exam actually uses — CAT for NCLEX (85–150 items), scaled scoring for TEAS/HESI, adaptive case-flow for NP boards.',
  },
  {
    id: 'feat-video',
    icon: 'video',
    title: 'Video rationales',
    body: 'Every question has a nurse explaining the why — not just the answer. Watch at 2x, take notes, move on.',
  },
  {
    id: 'feat-prediction',
    icon: 'trend',
    title: 'Pass prediction',
    body: "We tell you when you're statistically ready — based on 50k+ students who sat the real exam after using our platform.",
  },
  {
    id: 'feat-guides',
    icon: 'book',
    title: 'Cheat-sheets & study guides',
    body: 'Every topic distilled into 1-page visual summaries built for the night-before cram — or for weeks of review.',
  },
  {
    id: 'feat-mobile',
    icon: 'mobile',
    title: 'Practice on the bus',
    body: 'Full mobile app, offline mode, picks up where you left off. Your 15-minute lunch break just became a study block.',
  },
];
