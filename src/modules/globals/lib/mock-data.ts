import type { SiteGlobals } from '../types';

export const MOCK_GLOBALS: SiteGlobals = {
  brand: {
    name: 'NurseAce',
    mark: 'N',
    tagline: 'Built by nurses who passed — for nurses who will',
    contactEmail: 'hello@nurseace.com',
  },
  nav: [
    { label: 'Courses', href: '/courses' },
    { label: 'Nursing School', href: '/nursing-school' },
    { label: 'For schools', href: '/for-schools' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
    { label: 'About', href: '/about' },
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
          { label: 'NCLEX hub', href: '/nclex' },
          { label: 'NCLEX-RN', href: '/nclex-rn' },
          { label: 'NCLEX-PN', href: '/nclex-pn' },
          { label: 'TEAS 7', href: '/pre-nursing/teas-7' },
          { label: 'HESI A2', href: '/pre-nursing/hesi-a2' },
          { label: 'CCRN', href: '/ccrn' },
          { label: 'All courses', href: '/courses' },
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
        title: 'For students',
        links: [
          { label: 'Nursing School', href: '/nursing-school' },
          { label: 'Pricing', href: '/pricing' },
          { label: 'Refund policy', href: '/refund' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About', href: '/about' },
          { label: 'For schools', href: '/for-schools' },
          { label: 'Affiliates', href: '/affiliates' },
          { label: 'Blog', href: '/blog' },
        ],
      },
    ],
    legal: '© 2026 NurseAce, Inc. Not affiliated with the NCSBN, ATI, or Elsevier.',
  },
};
