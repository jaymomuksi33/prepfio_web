import type { SiteGlobals } from '../types';

export const MOCK_GLOBALS: SiteGlobals = {
  brand: {
    name: 'Testavia',
    mark: 'N',
    tagline: 'Built by nurses who passed — for nurses who will',
    contactEmail: 'hello@testavia.com',
  },
  nav: [
    { label: 'Courses', href: '/courses' },
    { label: 'Nursing School', href: '/nursing-school' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
    { label: 'About', href: '/about' },
  ],
  hero: {
    eyebrow: 'Trusted by 50,000+ US nursing students · 94% first-try pass',
    headline: '#1 online nursing exam prep courses',
    headlineAccent: 'that actually pass you.',
    subheadline:
      "TEAS, HESI, NCLEX-RN/PN, NP boards, and CCRN — every nursing exam, one platform, one Triple Pass Guarantee. Written by US-licensed RNs who passed before you, priced so you don't have to choose between paying rent and passing the test.",
    primaryCta: 'Get started free',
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
      {
        title: 'Legal',
        links: [
          { label: 'Privacy Policy', href: '/privacy' },
          { label: 'Terms of Service', href: '/terms' },
          { label: 'Cookie Policy', href: '/cookie-policy' },
          { label: 'Accessibility', href: '/accessibility' },
          { label: 'Refund Policy', href: '/refund' },
        ],
      },
    ],
    legal: '© 2026 Testavia, Inc. Not affiliated with the NCSBN, ATI, or Elsevier.',
  },
};
