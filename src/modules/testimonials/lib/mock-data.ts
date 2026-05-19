import type { Testimonial } from '../types';

/**
 * PLACEHOLDER testimonials for the mockup phase.
 *
 * Per `doc/landing-page-blueprint.md` Block 6, real testimonials must carry:
 *   • A real photo (or initials avatar — never a stock smiling-nurse)
 *   • Full first name + last initial
 *   • Role + location
 *   • A specific numeric outcome
 *   • An outcome-anchored quote (not a company-anchored one)
 *
 * These six follow that shape so the page reads right during design review.
 * They will be replaced via CMS once real testimonials are collected with
 * signed consent. See blueprint §6 editorial guardrails before publishing.
 */
export const MOCK_TESTIMONIALS: readonly Testimonial[] = [
  {
    id: 't-1',
    name: 'Ashley M.',
    role: 'ADN student, San Antonio, TX',
    exam: 'NCLEX-RN',
    quote:
      'I failed the NCLEX once. Three months later I passed in 85 questions. The CAT simulator felt identical to the real thing.',
    score: 'Passed in 85 questions',
    initial: 'A',
    photo: '/images/students/student-1.jpg',
  },
  {
    id: 't-2',
    name: 'Javier R.',
    role: 'Pre-nursing applicant, Miami, FL',
    exam: 'TEAS 7',
    quote:
      'I went from a 64 composite to a 91. The math explanations finally clicked. Got into the nursing program at my top-choice school.',
    score: '64 → 91 composite',
    initial: 'J',
    photo: '/images/students/student-2.jpg',
  },
  {
    id: 't-3',
    name: 'Dana K.',
    role: 'ABSN student, Seattle, WA',
    exam: 'HESI A2',
    quote:
      'I had three weeks. The plan adapted to the time I actually had, and I scored 94% on the HESI on my first try.',
    score: 'HESI 94%',
    initial: 'D',
    photo: '/images/students/student-3.jpg',
  },
  {
    id: 't-4',
    name: 'Olivia T.',
    role: 'PN graduate, Cleveland, OH',
    exam: 'NCLEX-PN',
    quote:
      'The pass prediction was spot on. It told me I was ready a week before my date — and I was. No more guessing on test day.',
    score: 'Passed on first try',
    initial: 'O',
    photo: '/images/students/student-4.jpg',
  },
  {
    id: 't-5',
    name: 'Kenji W.',
    role: 'BSN student, Chicago, IL',
    exam: 'ATI Exit',
    quote:
      'I scored 96% on the ATI Exit after using the test banks for six weeks. My cohort was stressed; I walked in calm.',
    score: 'ATI Exit 96%',
    initial: 'K',
    photo: null,
  },
  {
    id: 't-6',
    name: 'Rosa P.',
    role: 'FNP-BC, Phoenix, AZ',
    exam: 'FNP Boards',
    quote:
      'Three weeks of FNP-focused practice and I passed AANP on the first sit. The clinical cases were sharper than anything in school.',
    score: 'Passed AANP, first sit',
    initial: 'R',
    photo: null,
  },
];
