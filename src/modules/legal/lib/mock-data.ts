import type { Block } from '@/modules/blog/types/blocks';
import type { LegalPage, LegalSlug } from '../types';

/**
 * Placeholder legal copy. DRAFT scaffolding only — not legal advice. Replace
 * every document with counsel-reviewed text in the CP before launch. Holds the
 * single source of truth for both the CMS seed and the tokenless fallback.
 */
const DRAFT_NOTE: Block = {
  kind: 'paragraph',
  text: '**Draft for legal review.** This is placeholder text, not legal advice. Replace it with counsel-reviewed copy in the Control Panel before launch.',
};

const LAST_UPDATED = '2026-06-01';

export const MOCK_LEGAL_PAGES: Record<LegalSlug, LegalPage> = {
  privacy: {
    slug: 'privacy',
    title: 'Privacy Policy',
    lastUpdated: LAST_UPDATED,
    blocks: [
      DRAFT_NOTE,
      { kind: 'paragraph', text: 'Testavia, Inc. ("Testavia", "we", "us") respects your privacy. This policy explains what we collect, why, and the choices you have.' },
      { kind: 'heading', level: 2, text: 'Information we collect' },
      {
        kind: 'list',
        ordered: false,
        items: [
          'Account data: name, email, and password when you create an account.',
          'Usage data: questions attempted, scores, and progress, used to power your readiness score.',
          'Payment data: processed by Stripe; we do not store full card numbers.',
          'Device data: browser, IP address, and cookies (see our Cookie Policy).',
        ],
      },
      { kind: 'heading', level: 2, text: 'How we use it' },
      { kind: 'paragraph', text: 'To provide and improve the prep platform, personalize your study plan, process payments, and communicate with you about your account. We do not sell your personal data.' },
      { kind: 'heading', level: 2, text: 'Your rights' },
      { kind: 'paragraph', text: 'You may access, correct, export, or delete your data at any time by emailing [privacy@testavia.com](mailto:privacy@testavia.com). We respond within 30 days.' },
      { kind: 'heading', level: 2, text: 'Contact' },
      { kind: 'paragraph', text: 'Questions about this policy? Email [privacy@testavia.com](mailto:privacy@testavia.com).' },
    ],
  },
  terms: {
    slug: 'terms',
    title: 'Terms of Service',
    lastUpdated: LAST_UPDATED,
    blocks: [
      DRAFT_NOTE,
      { kind: 'paragraph', text: 'These terms govern your use of Testavia. By creating an account or purchasing a plan, you agree to them.' },
      { kind: 'heading', level: 2, text: 'Your account' },
      { kind: 'paragraph', text: 'You are responsible for keeping your login credentials secure and for all activity under your account. One account is for one person; accounts may not be shared.' },
      { kind: 'heading', level: 2, text: 'Plans, billing, and refunds' },
      { kind: 'paragraph', text: 'Plans are billed as described at checkout. Every plan is covered by our 30-day money-back guarantee — see the [Refund Policy](/refund) for the full mechanics. The Pass Guarantee, where offered, is described on the qualifying course page.' },
      { kind: 'heading', level: 2, text: 'Acceptable use' },
      {
        kind: 'list',
        ordered: false,
        items: [
          'Do not redistribute, resell, or publicly post our question bank or rationales.',
          'Do not scrape, reverse-engineer, or attempt to extract the content database.',
          'Do not use the platform to cheat on a live, proctored exam.',
        ],
      },
      { kind: 'heading', level: 2, text: 'Disclaimer' },
      { kind: 'paragraph', text: 'Testavia is an exam-prep platform and is not affiliated with the NCSBN, ATI, or Elsevier. We do not guarantee a passing result except as expressly stated in a written Pass Guarantee.' },
      { kind: 'heading', level: 2, text: 'Contact' },
      { kind: 'paragraph', text: 'Questions about these terms? Email [hello@testavia.com](mailto:hello@testavia.com).' },
    ],
  },
  'cookie-policy': {
    slug: 'cookie-policy',
    title: 'Cookie Policy',
    lastUpdated: LAST_UPDATED,
    blocks: [
      DRAFT_NOTE,
      { kind: 'paragraph', text: 'This policy explains how Testavia uses cookies and similar technologies.' },
      { kind: 'heading', level: 2, text: 'What cookies we use' },
      {
        kind: 'list',
        ordered: false,
        items: [
          'Essential: keep you signed in and remember your session. These cannot be turned off.',
          'Analytics: help us understand which content helps students pass, in aggregate.',
          'Preferences: remember settings like theme and study reminders.',
        ],
      },
      { kind: 'heading', level: 2, text: 'Managing cookies' },
      { kind: 'paragraph', text: 'You can control non-essential cookies through your browser settings or our cookie banner. Blocking essential cookies may break core functionality like signing in.' },
      { kind: 'heading', level: 2, text: 'Contact' },
      { kind: 'paragraph', text: 'Questions about cookies? Email [privacy@testavia.com](mailto:privacy@testavia.com).' },
    ],
  },
  accessibility: {
    slug: 'accessibility',
    title: 'Accessibility Statement',
    lastUpdated: LAST_UPDATED,
    blocks: [
      DRAFT_NOTE,
      { kind: 'paragraph', text: 'Testavia is committed to making nursing-exam prep accessible to everyone, including students who use assistive technology.' },
      { kind: 'heading', level: 2, text: 'Our standard' },
      { kind: 'paragraph', text: 'We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.2 Level AA. We test with keyboard navigation and screen readers and treat accessibility defects as functional bugs.' },
      { kind: 'heading', level: 2, text: 'Known limitations' },
      { kind: 'paragraph', text: 'Some interactive question types and third-party embeds may not yet fully conform. We are actively remediating these.' },
      { kind: 'heading', level: 2, text: 'Get help or report a barrier' },
      { kind: 'paragraph', text: 'If you encounter an accessibility barrier, email [accessibility@testavia.com](mailto:accessibility@testavia.com) and we will help you access the content and prioritize a fix.' },
    ],
  },
};
