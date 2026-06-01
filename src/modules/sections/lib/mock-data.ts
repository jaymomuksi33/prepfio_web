import type {
  CredentialStripContent,
  FinalCtaContent,
  OutcomesContent,
  PassPredictionContent,
  ProblemContent,
  StepsContent,
  WhyChooseContent,
} from '../types';

/**
 * Mock fixtures for the shared landing-section singletons — client-approved
 * copy verbatim. Single source of truth for the CMS seed and the tokenless
 * fallback.
 */

export const MOCK_PROBLEM: ProblemContent = {
  eyebrow: 'The gap nobody admits',
  headline: '3 reasons you will fail',
  headlineAccent: 'your nursing exam.',
  lead: 'Most students think they’re ready, sit the exam, then pay another $200 to retake. Here’s exactly why that keeps happening — and what we’ve built so it doesn’t happen to you.',
  painPoints: [
    { label: 'Your practice scores are lying.', body: 'Your review book grades easy and your real exam doesn’t. You walk in feeling ready, sit through 75 questions, walk out wondering what happened. The 27% who fail had the same false confidence the day before.' },
    { label: 'Half your prep is the wrong test.', body: 'TEAS 7 dropped in 2022. NGN NCLEX in 2023. NP boards refresh every cycle. Most question banks were last rewritten in 2018 — every minute you spend on them is rehearsing for an exam that doesn’t exist anymore.' },
    { label: 'Generic study plans don’t survive your real week.', body: 'You work nights. You raise a kid. You skip three days, scramble the last week, and sit the exam half-prepared. Then you pay another $200 to retake — and wait 45 days for the next attempt.' },
  ],
  image: '/images/about/stressed-student.jpg',
  failValue: '27%',
  failLabel: 'Fail rate',
  retakeValue: '$200',
  retakeLabel: 'retake fee',
  waitValue: '45 d',
  waitLabel: 'waiting period',
};

export const MOCK_STEPS: StepsContent = {
  eyebrow: 'How it works',
  headline: 'Three steps to',
  headlineAccent: 'exam-ready.',
  steps: [
    { n: '01', title: 'Tell us your exam & date', body: 'We build a study plan around the time you actually have — not a generic curriculum.' },
    { n: '02', title: 'Practice the real thing', body: 'Adaptive practice mirrors how your exam actually scores — NCLEX CAT, TEAS scaled scoring, NP board adaptive. No fluff, no outdated content.' },
    { n: '03', title: 'Walk in confident', body: 'Our pass prediction tells you when you’re ready — so you don’t guess on the biggest test of your life.' },
  ],
  ctaLabel: 'Get started free',
  ctaNote: 'Free · No credit card · 60 seconds',
};

export const MOCK_OUTCOMES: OutcomesContent = {
  eyebrow: 'Then this happens',
  headline: 'Four things that change',
  headlineAccent: 'after you prep with Testavia.',
  lead: 'Real outcomes from real prep — money, time, confidence, and the credential you came for. Same four things every Testavia student walks away with. No asterisks.',
  items: [
    { icon: 'dollar', stat: '$200', statLabel: 'saved + 45 days you keep', headline: 'Skip the retake spiral', body: 'No second-attempt fee. No 45-day waiting period. No nursing-job offer rescinded while you wait for a result you should have gotten the first time.' },
    { icon: 'timer', stat: '6 wks', statLabel: 'avg. panicked → ready', headline: 'Finish in weeks, not months', body: 'Adaptive practice puts you on your weak spots, not the topics you already own. Most students go from panicked to ready in six weeks — and walk into the test center calm.' },
    { icon: 'shield', stat: '94%', statLabel: 'first-try pass · 2024–25 cohort', headline: 'Walk in already knowing', body: 'Live pass-probability with a confidence band. You stop guessing whether you’re ready — the model tells you, and 94 out of 100 of our students are right.' },
    { icon: 'briefcase', stat: '$80k+', statLabel: 'median first-year RN salary · US', headline: 'Start the career you came for', body: 'The day your license posts, the floor is yours. Hospitals are short hundreds of thousands of nurses — the offer letter is waiting for the person who passed.' },
  ],
};

export const MOCK_WHY_CHOOSE: WhyChooseContent = {
  eyebrow: 'Why Testavia',
  headline: 'Built by US RNs,',
  headlineAccent: 'for every nursing exam.',
  lead: 'We rebuilt from scratch when NCSBN released the NGN, when TEAS rolled out v7, and when NP boards last refreshed. Most prep providers are still patching 10-year-old content on one exam, let alone all of them.',
  rows: [
    { label: 'Covers TEAS, HESI, NCLEX, NP boards & CCRN', others: 'Partial' },
    { label: 'NGN item types for NCLEX (bowtie, matrix, trend)', others: 'Partial' },
    { label: 'Adaptive practice modeled on each exam', others: 'Mixed' },
    { label: 'Pass prediction with confidence band', others: 'No' },
    { label: 'Written by practicing US RNs/NPs', others: 'Mixed' },
    { label: 'Video rationales for every question', others: 'Limited' },
    { label: 'Pass-or-money-back guarantee', others: 'No' },
    { label: 'Free practice test before you pay', others: 'Limited' },
    { label: 'Works on phone, tablet & desktop', others: true },
  ],
  footnote: 'Based on publicly-available feature pages of leading nursing-exam prep providers (NCLEX, TEAS, HESI, NP, CCRN) as of 2025.',
};

export const MOCK_FINAL_CTA: FinalCtaContent = {
  eyebrow: 'Your license is closer than you think',
  headline: 'Start studying in',
  headlineAccent: 'the next 60 seconds.',
  lead: 'Free practice test. No credit card. Real questions from your exam. You’ll see for yourself why students switch.',
  trustBullets: [
    { icon: 'timer', label: '60-second start' },
    { icon: 'shield', label: 'No card required' },
    { icon: 'sparkles', label: 'Real exam questions' },
  ],
  primaryLabel: 'Get started free',
  secondaryLabel: 'See pricing',
  secondaryHref: '#pricing-catalog',
  quoteText: 'The free practice test got me past the panic. Six weeks later I passed AANP on the first sit.',
  quoteName: 'Rosa P.',
  quoteOutcome: 'FNP-BC, Phoenix, AZ',
  image: '/images/about/nursing.png',
  stat1Label: 'Pass rate',
  stat1Value: '94%',
  stat2Label: 'Students',
  stat2Value: '12k+',
};

export const MOCK_CREDENTIAL_STRIP: CredentialStripContent = {
  rating: '4.9 / 5',
  ratingLabel: 'Excellent',
  reviewCount: '3,284 verified student reviews',
  platforms: ['Trustpilot', 'Google', 'App Store', 'G2'],
  liveEvents: [
    { name: 'Amina', city: 'Houston, TX', exam: 'NCLEX-RN', score: 'passed', time: '2 min ago' },
    { name: 'Jordan', city: 'Tampa, FL', exam: 'TEAS 7', score: 'scored 91%', time: '4 min ago' },
    { name: 'Priya', city: 'Boston, MA', exam: 'HESI A2', score: 'scored 88%', time: '7 min ago' },
    { name: 'Marcus', city: 'Phoenix, AZ', exam: 'NCLEX-PN', score: 'passed', time: '9 min ago' },
    { name: 'Grace', city: 'Atlanta, GA', exam: 'NCLEX-RN', score: 'passed', time: '12 min ago' },
    { name: 'Luis', city: 'Denver, CO', exam: 'ATI Exit', score: 'scored 94%', time: '15 min ago' },
  ],
  schoolsLabel: 'Trusted by students from programs across the US',
  schools: [
    { name: 'Chamberlain', sub: 'Nursing' },
    { name: 'Johns Hopkins', sub: 'School of Nursing' },
    { name: 'Duke', sub: 'BSN Program' },
    { name: 'UT Austin', sub: 'Nursing' },
    { name: 'UCLA', sub: 'Nursing' },
    { name: 'NYU Meyers', sub: 'Nursing' },
  ],
};

export const MOCK_PASS_PREDICTION: PassPredictionContent = {
  eyebrow: 'Pass prediction',
  headline: 'Know you’re ready.',
  headlineAccent: 'Before you sit the exam.',
  lead: 'Our prediction model was trained on 412,000 question attempts and 28,000 verified exam outcomes. After ~150 questions, we tell you exactly where you stand — with a confidence band, not a coin flip.',
  bullets: [
    'Confidence band (not just a score)',
    'Weakest-topic breakdown',
    'Recommended study hours to target',
    'Updates in real-time as you practice',
  ],
  widgetTitle: 'Your exam readiness',
  widgetMeta: 'Updated 2 min ago · 187 questions',
  widgetScore: 92,
  widgetBandCaption: 'Confidence band: 82–94%. Most students in this range pass on first attempt.',
  focusLabel: 'Focus next:',
  focus: [
    { label: 'Pharmacology', value: 58 },
    { label: 'Delegation', value: 64 },
    { label: 'Safety', value: 71 },
  ],
};
