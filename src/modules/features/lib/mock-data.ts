import type { Feature } from '../types';

export const MOCK_FEATURES: readonly Feature[] = [
  {
    id: 'feat-fidelity',
    icon: 'target',
    title: 'Real-exam fidelity',
    body: 'Questions written to match NCLEX item formats pixel-for-pixel — including bow-tie, matrix, and unfolding case studies.',
  },
  {
    id: 'feat-cat',
    icon: 'brain',
    title: 'Adaptive CAT simulator',
    body: 'Practice with the same computer-adaptive algorithm the real exam uses — between 85 and 150 questions per test.',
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
