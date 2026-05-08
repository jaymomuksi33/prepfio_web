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
        title: 'Exams',
        links: [
          { label: 'NCLEX-RN & PN', href: '/exams/nclex' },
          { label: 'ATI TEAS 7', href: '/exams/teas' },
          { label: 'HESI A2', href: '/exams/hesi' },
          { label: 'Nursing Test Banks', href: '/exams/test-banks' },
          { label: 'Exit Exams', href: '/exams/exit-exams' },
          { label: 'FNP Boards', href: '/exams/fnp' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About', href: '/about' },
          { label: 'Pricing', href: '/pricing' },
          { label: 'Refund policy', href: '/refund' },
          { label: 'Affiliates', href: '/affiliates' },
          { label: 'For schools', href: '/for-schools' },
          { label: 'Blog', href: '/blog' },
        ],
      },
      {
        title: 'Help',
        links: [
          { label: 'Support', href: '/support' },
          { label: 'Contact', href: '/contact' },
          { label: 'Student login', href: '/login' },
          { label: 'Privacy', href: '/privacy' },
          { label: 'Terms', href: '/terms' },
        ],
      },
    ],
    legal: '© 2026 NurseAce, Inc. Not affiliated with the NCSBN, ATI, or Elsevier.',
  },
};
