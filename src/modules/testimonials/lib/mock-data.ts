import type { Testimonial } from '../types';

export const MOCK_TESTIMONIALS: readonly Testimonial[] = [
  {
    id: 't-1',
    name: 'Ashley M.',
    exam: 'NCLEX-RN · Passed in 85',
    quote:
      "I failed the NCLEX once. Three months on NurseAce, I passed in 85 questions. The CAT simulator felt IDENTICAL to the real thing.",
    score: '48% → 88%',
    initial: 'A',
    photo: '/images/students/student-1.jpg',
  },
  {
    id: 't-2',
    name: 'Javier R.',
    exam: 'TEAS 7 · 91% composite',
    quote:
      "The math explanations finally made sense. I went from dreading test day to actually feeling prepared. Worth every dollar.",
    score: 'Composite 91%',
    initial: 'J',
    photo: '/images/students/student-2.jpg',
  },
  {
    id: 't-3',
    name: 'Dana K.',
    exam: 'HESI A2 · 94%',
    quote:
      "I had 3 weeks. NurseAce built me a plan that fit, and I passed the HESI on my first try. The video rationales saved me.",
    score: 'HESI 94%',
    initial: 'D',
    photo: '/images/students/student-3.jpg',
  },
  {
    id: 't-4',
    name: 'Olivia T.',
    exam: 'NCLEX-PN · Passed',
    quote:
      "The pass prediction was spot on. It told me I was ready a week before my date — and I was. No more guessing.",
    score: 'Passed first try',
    initial: 'O',
    photo: '/images/students/student-4.jpg',
  },
  {
    id: 't-5',
    name: 'Kenji W.',
    exam: 'ATI Exit · 96%',
    quote:
      "My cohort was stressed about exit exams. NurseAce's test banks were almost word-for-word what we saw. Not exaggerating.",
    score: 'ATI Exit 96%',
    initial: 'K',
    photo: '/images/students/student-1.jpg',
  },
  {
    id: 't-6',
    name: 'Rosa P.',
    exam: 'FNP Boards · Passed',
    quote:
      "Finally, a platform that doesn't treat NP prep like an afterthought. The question bank is clinical and sharp.",
    score: 'Passed AANP',
    initial: 'R',
    photo: '/images/students/student-2.jpg',
  },
];
