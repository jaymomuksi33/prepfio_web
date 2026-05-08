import type { SiteGlobals } from '../types';

export const MOCK_GLOBALS: SiteGlobals = {
  brand: {
    name: 'NurseAce',
    mark: 'N',
    tagline: 'Built by nurses who passed — for nurses who will',
    contactEmail: 'hello@nurseace.com',
  },
  nav: [
    { label: 'Exams', href: '#exams' },
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Results', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ],
  hero: {
    eyebrow: 'Built by nurses who passed — for nurses who will',
    headline: 'Your NCLEX is closer than you think.',
    headlineAccent: "We'll get you there.",
    subheadline:
      "Practice with questions so close to the real exam, test day feels like déjà vu. Warm support, adaptive CAT, and pass prediction — for TEAS, HESI, NCLEX & more.",
    primaryCta: 'Start free practice test',
    secondaryCta: 'See pricing',
    secondaryHref: '#pricing',
    trust: [
      { icon: 'shield', text: 'Pass guarantee' },
      { icon: 'star', text: '4.8 · 12,400 reviews' },
      { icon: 'users', text: '50k+ US nurses' },
    ],
  },
  footer: {
    description:
      'The study partner built for US nursing students preparing for TEAS, HESI, NCLEX, exit exams, and NP boards.',
    columns: [
      {
        title: 'Courses',
        links: [
          { label: 'NCLEX-RN', href: '/nclex-rn' },
          { label: 'NCLEX-PN', href: '/nclex-pn' },
          { label: 'Nursing School', href: '/nursing-school' },
          { label: 'CCRN', href: '/ccrn' },
          { label: 'All courses', href: '/courses' },
        ],
      },
      {
        title: 'Pre-Nursing',
        links: [
          { label: 'Pre-Nursing hub', href: '/pre-nursing' },
          { label: 'TEAS 7', href: '/pre-nursing/teas-7' },
          { label: 'HESI A2', href: '/pre-nursing/hesi-a2' },
        ],
      },
      {
        title: 'Nurse Practitioner',
        links: [
          { label: 'NP hub', href: '/nurse-practitioner' },
          { label: 'FNP', href: '/nurse-practitioner/fnp' },
          { label: 'AGNP', href: '/nurse-practitioner/agnp' },
          { label: 'PMHNP', href: '/nurse-practitioner/pmhnp' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About', href: '/about' },
          { label: 'Pricing', href: '/pricing' },
          { label: 'For schools', href: '/for-schools' },
          { label: 'Affiliates', href: '/affiliates' },
          { label: 'Refund policy', href: '/refund' },
          { label: 'Blog', href: '/blog' },
        ],
      },
    ],
    legal: '© 2026 NurseAce, Inc. Not affiliated with the NCSBN, ATI, or Elsevier.',
  },
};
