import type { SiteGlobals } from '../types';

export const MOCK_GLOBALS: SiteGlobals = {
  brand: {
    name: 'NurseAce',
    mark: 'N',
    tagline: 'Built by nurses who passed — for nurses who will',
    contactEmail: 'hello@nurseace.com',
  },
  nav: [
    { label: 'Exams', href: '/exams' },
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
        title: 'Exams',
        links: [
          { label: 'NCLEX-RN', href: '/exams/nclex/rn' },
          { label: 'NCLEX-PN', href: '/exams/nclex/pn' },
          { label: 'TEAS 7', href: '/exams/teas' },
          { label: 'HESI A2', href: '/exams/hesi/a2' },
          { label: 'HESI Exit', href: '/exams/hesi/exit' },
          { label: 'CCRN', href: '/exams/ccrn' },
          { label: 'All exams', href: '/exams' },
        ],
      },
      {
        title: 'NP Boards',
        links: [
          { label: 'FNP — AANP', href: '/exams/fnp/aanp' },
          { label: 'FNP — ANCC', href: '/exams/fnp/ancc' },
          { label: 'AGNP', href: '/exams/agnp' },
          { label: 'PMHNP', href: '/exams/pmhnp' },
          { label: 'FNP hub', href: '/exams/fnp' },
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
