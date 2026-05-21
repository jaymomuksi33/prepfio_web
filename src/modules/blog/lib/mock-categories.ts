import type { Category } from '../types';

/**
 * Mock taxonomy terms. Six categories that map cleanly onto Testavia's
 * funnel: each NCLEX track, the pre-nursing pipeline, the nurse-practitioner
 * exams, and a "method" bucket for editorial / methodology pieces.
 *
 * When Statamic taxonomies are wired in, this file is replaced by a
 * `fetchAllCategories()` GraphQL call returning the same shape — nothing
 * else changes.
 */
export const MOCK_CATEGORIES: readonly Category[] = [
  {
    slug: 'nclex-rn',
    name: 'NCLEX-RN',
    description: 'Strategy, CAT mechanics, and content tracks for the RN exam.',
    tagline: 'For nurses sitting the registered-nurse licensure.',
  },
  {
    slug: 'nclex-pn',
    name: 'NCLEX-PN',
    description: 'Tailored guidance for the practical-nurse pathway.',
    tagline: 'Practical-nurse licensure — the differences that matter.',
  },
  {
    slug: 'pre-nursing',
    name: 'Pre-nursing',
    description: 'TEAS, HESI, and the long climb into nursing school.',
    tagline: 'Get accepted. Get prepared. Get to your first NCLEX.',
  },
  {
    slug: 'nurse-practitioner',
    name: 'Nurse practitioner',
    description: 'FNP, AGNP, and PMHNP certification prep.',
    tagline: 'Specialty boards, decoded.',
  },
  {
    slug: 'critical-care',
    name: 'Critical care',
    description: 'CCRN, PCCN, and the ICU-bound subspecialties.',
    tagline: 'For nurses heading into the unit.',
  },
  {
    slug: 'study-method',
    name: 'Study method',
    description: 'How we teach — and how to study so it sticks.',
    tagline: 'Behind the Testavia method.',
  },
];
