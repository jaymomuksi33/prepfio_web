import type { AboutPage, AffiliatesPage, ForSchoolsPage, HomeConfig, RefundPage } from '../types';

/**
 * Mock fixtures for the structured `pages` collection. These hold the
 * client-approved copy verbatim and are the single source of truth for both
 * the CMS seed (scripts/export-mock-content.ts) and the tokenless fallback
 * (api-client, when IS_CMS_MOCK is true).
 */
export const MOCK_REFUND_PAGE: RefundPage = {
  meta: {
    title: 'Refund policy — 30-day money-back, no questions',
    description:
      'Every Testavia plan ships with a 30-day money-back guarantee. No forms, no retention calls, no "are you sure" screens. Email hello@testavia.com and we issue the refund.',
  },
  hero: {
    eyebrow: 'Refund policy · No questions asked',
    h1: '30 days to change your mind.',
    h1Accent: 'Every dollar back.',
    lead: 'We’d rather refund a non-fit than keep someone unhappy. The full mechanics are below — written in plain English, no “subject to applicable terms” footnotes.',
    primaryLabel: 'Request a refund',
    primaryHref: 'mailto:refunds@testavia.com',
    secondaryLabel: 'How it works',
    secondaryHref: '#how-it-works',
    trustLine: '120,000+ refunds processed · zero retention pressure',
  },
  how: {
    eyebrow: 'How it works · 3 steps',
    headline: 'Three steps,',
    headlineAccent: 'no friction at any of them.',
    steps: [
      {
        icon: 'mail',
        title: 'Email us once',
        body: 'Send a one-line message to refunds@testavia.com from the email on your account. No subject template required. No reason required. "I’d like a refund" is enough.',
      },
      {
        icon: 'calendar',
        title: 'We respond same business day',
        body: 'A real human on the support team confirms the refund within one business day, usually within four hours. No bot. No drip campaign. No discount counter-offers.',
      },
      {
        icon: 'dollar',
        title: 'Refund hits your card in 3–5 days',
        body: 'Stripe processes the refund to the original payment method. Bank settlement typically takes 3–5 business days. We email you when the refund is sent and again when Stripe confirms it cleared.',
      },
    ],
  },
  fineprint: {
    eyebrow: 'The fine print, plainly',
    headline: 'What’s covered,',
    headlineAccent: 'what isn’t.',
    lead: 'We try to be the prep platform that doesn’t weaponize the fine print. These two lists are the entire policy — no link to a 12-page legal page.',
    covered: [
      '30-day refund window from the date of purchase',
      'Any single-course plan (TEAS, HESI, NCLEX-RN/PN, NP boards, CCRN)',
      'Any plan duration (30, 60, 90, or 180-day)',
      'Sure PASS guarantee plans — same window, separate from the pass guarantee itself',
      'Bundle purchases and Nursing School bundles',
    ],
    notCovered: [
      'Time outside the 30-day window — file before day 30, no exceptions to the date',
      'Plans purchased via institutional / school bulk licensing (those follow the school contract)',
      'Third-party purchases (Amazon, third-party resellers — we don’t fulfill those)',
      'Plans gifted to you by another account (the original payer requests the refund)',
    ],
  },
  guarantee: {
    eyebrow: 'Separate from the Pass Guarantee',
    headline: 'The refund and the Pass Guarantee',
    headlineAccent: 'are two different promises.',
    body: 'The 30-day refund is for any reason — you don’t need to have failed an exam, you don’t need to have finished the course. The Pass Guarantee (on Sure PASS and Intense PREP plans) is a separate, longer-window refund that applies if you sit the exam and don’t pass. Conditions for the Pass Guarantee live on each qualifying course page.',
    cta1Label: 'See Pass Guarantee terms',
    cta1Href: '/nclex-rn#pricing',
    cta2Label: 'See all plans',
    cta2Href: '/pricing',
  },
  final: {
    headline: 'Still on the fence?',
    headlineAccent: 'Try the free practice exam first.',
    body: 'Pull a sample of the question bank, see the rationales, see the CAT engine. If it’s not for you, you never paid in the first place.',
    signupLabel: 'Get started free',
    emailLabel: 'refunds@testavia.com',
    emailHref: 'mailto:refunds@testavia.com',
  },
};

export const MOCK_AFFILIATES_PAGE: AffiliatesPage = {
  meta: {
    title: 'Affiliates — partner with Testavia',
    description:
      'Nursing-prep creators, tutors, and student communities — earn 25% recurring on every student you refer. Real dashboard, real payouts, no monthly minimums.',
  },
  hero: {
    eyebrow: 'Affiliates · 25% recurring',
    h1: 'Recommend a prep platform',
    h1Accent: 'you’d actually use.',
    lead: 'For nurse educators, content creators, and student community moderators who want a partner program that pays fairly, ships real dashboards, and respects their audience.',
    primaryLabel: 'Apply to the program',
    primaryHref: 'mailto:partnerships@testavia.com?subject=Affiliate%20application',
    secondaryLabel: 'How it works',
    secondaryHref: '#how-it-works',
    perks: [
      { icon: 'dollar', label: '25% recurring', body: 'Per student plan, every renewal, no cap.' },
      { icon: 'trend', label: 'Real dashboard', body: 'Per-link conversion, per-student earnings, refund-aware.' },
      { icon: 'wand', label: 'Creator kit', body: 'Banners, sample copy, headshots — sized for IG/YT/TikTok.' },
      { icon: 'mail', label: 'Direct line', body: 'A real partnerships contact, not a ticket queue.' },
    ],
  },
  whoFor: {
    eyebrow: 'Built for',
    headline: 'Three kinds of partners.',
    headlineAccent: 'One honest pitch.',
    personas: [
      {
        icon: 'book',
        title: 'Nurse educators + tutors',
        body: 'You teach NCLEX prep, TEAS, HESI, or NP boards 1:1 or in cohorts. You need a question bank that your students can actually access between sessions.',
      },
      {
        icon: 'headphones',
        title: 'Nursing content creators',
        body: 'You run a YouTube channel, TikTok, Instagram, or podcast about nursing school. Your audience asks you what prep you’d recommend — and now there’s an honest answer.',
      },
      {
        icon: 'users',
        title: 'Student communities + Discords',
        body: 'You moderate a Discord, subreddit, or study group. Your members pool resources and could use a single platform recommendation that doesn’t feel like an ad.',
      },
    ],
  },
  how: {
    eyebrow: 'How it works · 3 steps',
    headline: 'Apply once. Earn',
    headlineAccent: 'for the lifetime of the student.',
    steps: [
      {
        step: '01',
        title: 'Apply with your audience',
        body: 'Tell us where your audience lives (channel link, Discord size, tutoring roster). We review and approve in 1–3 business days.',
      },
      {
        step: '02',
        title: 'Get your link + creator kit',
        body: 'You get a tracked link, banner assets, sample landing copy, and access to a real-time dashboard. Discount codes for your audience are optional.',
      },
      {
        step: '03',
        title: 'Earn 25% recurring per student',
        body: '25% of every plan they purchase — and on every renewal, for as long as they keep their account. No cap. Paid monthly via Stripe, no minimum.',
      },
    ],
  },
  fairPrint: {
    heading: 'What we won’t do',
    items: [
      { bold: 'No 30-day cookie window.', body: 'Your referral is attributed for the lifetime of the student account.' },
      { bold: 'No minimum payout.', body: 'If Stripe lets us send you $4, we send you $4.' },
      { bold: 'No exclusivity required.', body: 'Recommend whoever you want. Honest beats locked-in.' },
      {
        bold: 'No surprise clawbacks.',
        body: 'Refunds (within the 30-day window) reverse the commission once. After that, your earnings stay yours.',
      },
    ],
  },
  final: {
    headline: 'Ready to apply?',
    headlineAccent: 'Real human, 1–3 day turnaround.',
    body: 'Email partnerships@testavia.com with a link to your audience (channel, Discord, tutoring page) and a one-liner on why this partnership fits. We’ll get back fast.',
    emailLabel: 'partnerships@testavia.com',
    emailHref: 'mailto:partnerships@testavia.com?subject=Affiliate%20application',
    secondaryLabel: 'See what you’d be recommending',
    secondaryHref: '/pricing',
  },
};

export const MOCK_FOR_SCHOOLS_PAGE: ForSchoolsPage = {
  meta: {
    title: 'Testavia for nursing schools',
    description:
      'Cohort licensing for nursing programs — faculty dashboard, NGN-aligned assessments, exit-exam analytics, and curriculum integration. Starts at 10 seats.',
  },
  hero: {
    eyebrow: 'For schools · Cohort licensing',
    h1: 'Built for deans, instructors,',
    h1Accent: 'and program directors.',
    lead: 'Cohort licensing, NGN-aligned assessments, a faculty dashboard that flags at-risk students 30 days before test day, and LMS SSO. Used by 180+ nursing programs across 41 states.',
    primaryLabel: 'Talk to our schools team',
    primaryHref: '#contact',
    secondaryLabel: 'Request a 30-day pilot',
    secondaryHref: '#pilot',
    stats: [
      { value: '94%', label: 'student first-try NCLEX pass rate at partner schools, 2024–25' },
      { value: '180+', label: 'nursing programs across 41 US states currently using Testavia' },
      { value: '25%+', label: 'volume discount on bulk seats — starts at 10 students' },
      { value: '<48h', label: 'from contract to faculty dashboard go-live' },
    ],
  },
  valueProps: {
    eyebrow: 'What you get',
    headline: 'Built for the way nursing schools',
    headlineAccent: 'actually run.',
    items: [
      {
        icon: 'chart',
        title: 'Cohort performance, in one dashboard.',
        body: 'Real-time view of every student in the cohort — which content domains they’re weakest on, who’s at risk for failing the NGN, and which students haven’t logged in this week.',
      },
      {
        icon: 'clipboard',
        title: 'NGN-aligned, on every test plan.',
        body: 'Question bank rewritten against the April 2026 NCSBN test plan. Includes bowtie, matrix, drag-and-drop, and trend item types — the formats your students will actually see on test day.',
      },
      {
        icon: 'graduation',
        title: 'Curriculum alignment with your syllabus.',
        body: 'Map our content to your course catalog so a Fundamentals exam pulls from your Fundamentals question pool. Built for ADN, BSN, and accelerated programs.',
      },
      {
        icon: 'calendar',
        title: 'Predictive readiness scoring.',
        body: 'A per-student pass-likelihood score updated after every assessment. Faculty get a 30-day advance warning on students trending toward a first-attempt fail.',
      },
    ],
  },
  process: {
    eyebrow: 'Getting started · 3 weeks',
    headline: 'Pilot before you commit.',
    headlineAccent: 'Free for the first cohort.',
    lead: 'We don’t run an enterprise procurement gauntlet. Discovery, pilot, then a flat annual license — usually start-to-finish in three weeks.',
    steps: [
      {
        step: '01',
        title: '15-minute discovery call',
        body: 'We learn your program size, exam mix (NCLEX-RN, NCLEX-PN, NP boards), and current pain points. No deck.',
      },
      {
        step: '02',
        title: 'Pilot with one cohort',
        body: 'Free 30-day pilot for a single cohort. Faculty get the dashboard, students get full Testavia access.',
      },
      {
        step: '03',
        title: 'Program-wide rollout',
        body: 'Annual licensing across the program. We handle LMS SSO (Canvas, Blackboard, Moodle), training, and onboarding.',
      },
    ],
  },
  trust: {
    items: [
      {
        icon: 'shield',
        tone: 'success',
        title: 'FERPA-compliant',
        body: 'Student PII never leaves the dashboard. SOC 2 Type II in progress.',
      },
      {
        icon: 'users',
        tone: 'accent',
        title: 'LMS SSO included',
        body: 'Canvas, Blackboard, Moodle — set up in < 1 day.',
      },
      {
        icon: 'check',
        tone: 'warning',
        title: 'No per-seat min above 10',
        body: 'Pay only for the students you enroll. No “minimum spend” floor.',
      },
    ],
  },
  contact: {
    eyebrow: 'Talk to us',
    headline: 'Schools team responds in',
    headlineAccent: 'under 4 hours, weekdays.',
    body: 'Email a real human on our schools team — no chatbot, no lead form, no “watch this 12-minute demo video first.” Tell us about your program and we’ll send pricing.',
    emailLabel: 'schools@testavia.com',
    emailHref: 'mailto:schools@testavia.com',
    secondaryLabel: 'See student-side pricing',
    secondaryHref: '/pricing',
    footnote: 'FERPA · SOC 2 in progress · LMS SSO · 30-day pilot',
  },
};

export const MOCK_ABOUT_PAGE: AboutPage = {
  meta: {
    title: 'About Testavia',
    description:
      'Testavia is built by practicing US RNs and NPs for the next generation of nurses preparing for the NCLEX, TEAS, HESI, NP boards, and CCRN. 94% first-try pass, 120k+ students.',
  },
  hero: {
    eyebrow: 'Est. 2023 · Brooklyn / Lagos / remote',
    h1Pre: 'Built by nurses',
    h1Accent: 'who passed the exam',
    h1Post: 'you’re about to take.',
    lead: 'Testavia exists because the night before the NCLEX, our founders couldn’t find a single prep platform that felt like it was written by someone who’d actually sat the test. So we built one.',
    primaryLabel: 'Try a free practice exam',
    secondaryLabel: 'How a question is built →',
    secondaryHref: '#methodology',
    micro: [
      { tone: 'success', text: '94% first-try pass' },
      { tone: 'accent', text: '18 RNs / NPs on staff' },
      { tone: 'warning', text: '4.9 ★ · 3,284 reviews' },
    ],
    image: '/images/about/hero.png',
    statValue: '94%',
    statLabel: 'first-try pass',
    quoteText: 'Felt identical to the real thing.',
  },
  trustRibbon: {
    rating: '4.9 / 5',
    ratingLabel: 'Excellent',
    reviewCount: '3,284 verified student reviews',
    props: [
      'Built by practicing US RNs',
      'NGN-aligned from question 1',
      'Pass-first or full refund',
      '120k+ first-try passes',
    ],
  },
  press: {
    eyebrow: 'As seen in',
    subline: 'Covered by the publications that cover nursing',
    logos: [
      { name: 'NurseWise', style: 'serif-italic' },
      { name: 'ALLIED HEALTH WEEKLY', style: 'display-black' },
      { name: 'Clinical · Edge', style: 'mono' },
      { name: 'RN Today', style: 'serif-bold' },
      { name: 'Bedside', style: 'serif-light' },
      { name: 'THE MEDICAL STUDENT', style: 'display-caps' },
    ],
  },
  story: {
    eyebrow: 'The origin',
    headline: 'The night the new NCLEX dropped,',
    headlineAccent: 'we started over.',
    acts: [
      {
        year: '2023',
        month: 'April',
        title: 'The exam everyone studied for stopped existing.',
        body: 'NCSBN replaced the NCLEX with the Next Generation NCLEX — case-based items, bowtie matrices, drag-and-drop sequences, an entirely new clinical-judgment scoring model. Every legacy provider patched. Bolted a new chapter on. Called it done.',
      },
      {
        year: '2023',
        month: 'May → July',
        title: 'Students kept failing on the wrong item types.',
        body: 'Our founders were practicing RNs precepting new grads on the floor. We watched bright students sit a test they had not actually prepared for, because the prep banks they paid for were drilling them on a 2014 exam. The break point was a friend failing for the second time on a bowtie she had never seen modeled.',
      },
      {
        year: '2026',
        month: 'August 2023 → today',
        title: 'So we rebuilt the question bank from scratch.',
        body: 'Every item authored by a currently-licensed US RN, NP, or specialty-cert clinician. Every clinical-judgment scenario field-tested against a live student cohort before it ships. Three years later, 120,000+ first-try passes and we’re still the only major prep platform that didn’t retrofit old content.',
      },
    ],
  },
  programs: {
    eyebrow: 'The catalog',
    headline: 'Six families.',
    headlineAccent: 'Every nursing exam.',
    body: 'Ten programs across six families — pre-licensure, in-program, licensure, specialty boards, specialty certs, and institutional partnerships. Every one ships with the same Triple Pass Guarantee.',
    ctaLabel: 'See every course',
    ctaHref: '/courses',
    families: [
      {
        id: 'pre-nursing',
        eyebrow: 'Pre-licensure',
        name: 'Pre-Nursing',
        body: 'The entrance exam standing between you and your seat. Pick by what your school requires.',
        hubHref: '/pre-nursing',
        photo: '/images/about/nursing.png',
        icon: 'graduation',
        products: [
          { href: '/pre-nursing/teas-7', name: 'TEAS 7', stat: '92% pass · 1,900 items', blurb: 'Required by most US BSN/ADN programs.' },
          { href: '/pre-nursing/hesi-a2', name: 'HESI A2', stat: '89% pass · 1,400 items', blurb: 'For schools that require HESI instead of TEAS.' },
        ],
      },
      {
        id: 'nursing-school',
        eyebrow: 'In-program',
        name: 'Nursing School',
        body: 'Subject-by-subject companion for the courses you’re sitting right now.',
        hubHref: '/nursing-school',
        photo: '',
        icon: 'clipboard',
        products: [
          { href: '/nursing-school', name: 'Full program', stat: '+0.7 avg GPA lift', blurb: 'Anatomy · Pharm · Fundamentals · Med-Surg · Mental Health · Peds · Maternal · Community.' },
        ],
      },
      {
        id: 'nclex',
        eyebrow: 'Licensure exam',
        name: 'NCLEX',
        body: 'The licensure test itself. Rebuilt from scratch when NCSBN released the NGN in 2023.',
        hubHref: '/nclex',
        photo: '/images/about/nclex.png',
        icon: 'trophy',
        products: [
          { href: '/nclex-rn', name: 'NCLEX-RN', stat: '97% first-try pass · 4,200 items', blurb: 'For BSN and ADN graduates. NGN bowties, case studies, video rationales.' },
          { href: '/nclex-pn', name: 'NCLEX-PN', stat: '94% first-try pass · 2,800 items', blurb: 'PN/LPN-specific scope, items by practicing LPN/LVN educators.' },
        ],
      },
      {
        id: 'np',
        eyebrow: 'Specialty boards',
        name: 'Nurse Practitioner',
        body: 'AANP- and ANCC-aligned question banks. Authored entirely by board-certified NPs in each specialty.',
        hubHref: '/nurse-practitioner',
        photo: '/images/about/teas.png',
        icon: 'microscope',
        products: [
          { href: '/nurse-practitioner/fnp', name: 'FNP-BC', stat: '93% first-sit', blurb: 'Family Nurse Practitioner — AANP and ANCC routes.' },
          { href: '/nurse-practitioner/agnp', name: 'AGNP', stat: '92% first-sit', blurb: 'Adult-Gerontology Primary Care, ANCC-aligned.' },
          { href: '/nurse-practitioner/pmhnp', name: 'PMHNP', stat: '91% first-sit', blurb: 'Psychiatric Mental Health, written by board-cert PMHNPs.' },
        ],
      },
      {
        id: 'ccrn',
        eyebrow: 'Specialty cert',
        name: 'CCRN',
        body: 'Adult critical care certification — hemodynamics, vasoactives, ventilator weaning.',
        hubHref: '/ccrn',
        photo: '',
        icon: 'heartpulse',
        products: [
          { href: '/ccrn', name: 'Adult CCRN', stat: '91% first-try · 1,500 items', blurb: 'Authored by trauma and medical-ICU RNs with active CCRN certification.' },
        ],
      },
      {
        id: 'for-schools',
        eyebrow: 'B2B · Institutional',
        name: 'For Schools',
        body: 'Bulk licensing for nursing programs. Cohort analytics, custom integrations, student support included.',
        hubHref: '/for-schools',
        photo: '',
        icon: 'stethoscope',
        products: [
          { href: '/for-schools', name: 'Institutional partnerships', stat: 'Custom pricing', blurb: 'Talk to our partnerships team about cohort licensing and analytics.' },
        ],
      },
    ],
  },
  letter: {
    portrait: '/images/about/sarah.png',
    caption: 'The founding team · 2023',
    stamp: 'Signed in ink',
    eyebrow: 'A letter from the founders',
    headline: 'We didn’t set out to build a company.',
    headlineAccent: 'We set out to fix a test-prep crisis.',
    paragraphs: [
      'Every one of us on this team has been the nurse standing in a quiet room the night before an exam, scrolling a question bank, wondering if any of it would actually look like what we’d see in the morning. For too many of us, the answer was no.',
      'Testavia is the platform we wish we’d had. Written by nurses for nurses, kept current by people who still pick up shifts, and held to one number — the percentage of our students who pass on the first attempt. If we ever stop deserving your trust, the refund policy is on the homepage. We mean it.',
      'Thank you for letting us be part of your test day. See you on the other side.',
    ],
    signatureNames: 'Mara, Priya & Sam',
    signatureCredentials: 'Co-founders · all currently licensed RNs · all sat the NGN',
    locationDate: 'Brooklyn, NY · April 14, 2023',
  },
  video: {
    eyebrow: 'Watch · 2 min 47 sec',
    headline: 'Inside the pipeline,',
    headlineAccent: 'in three minutes.',
    lead: 'The fastest way to understand how a question goes from a nurse’s clinical memory to your screen. No marketing fluff — just the actual workflow.',
    poster: '/images/about/hero-general.png',
    duration: '2:47',
    chapters: 'Ch. 1 · Drafting · Review · NGN edit · Field test',
  },
  methodology: {
    eyebrow: 'Methodology · The pipeline',
    headline: 'How a Testavia question',
    headlineAccent: 'goes from blank page to your screen.',
    lead: 'Most prep companies will not tell you who wrote their items. Here’s ours, end to end.',
    pipeline: [
      { icon: 'pen', step: '01', title: 'Draft', body: 'A practicing RN writes the item against the current NCSBN test plan.' },
      { icon: 'stethoscope', step: '02', title: 'Clinical review', body: 'A specialty-board-certified clinician audits accuracy, distractors, rationale.' },
      { icon: 'microscope', step: '03', title: 'NGN format edit', body: 'Editor maps to the right item type — bowtie, case study, drop-down rationale.' },
      { icon: 'flask', step: '04', title: 'Field test', body: 'Live 200-student cohort. Items below 0.20 discrimination index get dropped, not patched.' },
    ],
  },
  principles: {
    eyebrow: 'How we work',
    headline: 'Four principles',
    headlineAccent: 'that decide every product call.',
    items: [
      { icon: 'trophy', title: 'Pass rate is the only metric.', body: 'Not enrollments. Not minutes-in-app. Not testimonials. The single number we tune against is what percentage of our students pass on their first attempt.' },
      { icon: 'stethoscope', title: 'Written by people who took the exam.', body: 'Every question authored or audited by a practicing US RN, NP, or specialty-board-certified clinician. We don’t license third-party banks.' },
      { icon: 'microscope', title: 'Rebuilt for the new NGN.', body: 'When NCSBN released the Next Generation NCLEX in 2023, we rewrote the bank from scratch. Most providers retrofitted ten-year-old content.' },
      { icon: 'shield', title: 'The guarantee is the product.', body: 'Pass-first or full refund on qualifying plans. Eligibility conditions in plain English on every course page.' },
    ],
  },
  team: {
    eyebrow: 'The content team',
    headline: '18 nurses,',
    headlineAccent: 'all currently licensed.',
    lead: 'We’re small on purpose. Every contributor below still practices, precepts, or teaches in the specialty they edit for.',
    members: [
      { photo: '/images/students/student-1.jpg', role: 'Med-Surg curriculum lead', creds: 'RN, MSN · 12 yrs ICU' },
      { photo: '/images/students/student-2.jpg', role: 'NCLEX content director', creds: 'RN, BSN, MEd · 9 yrs prep' },
      { photo: '/images/students/student-3.jpg', role: 'Pharmacology editor', creds: 'RN, PharmD · oncology' },
      { photo: '/images/students/student-4.jpg', role: 'NGN clinical-judgment author', creds: 'RN, DNP · simulation' },
      { photo: '/images/about/sarah.png', role: 'TEAS / HESI lead', creds: 'RN, BSN, NCSN · pre-licensure' },
      { photo: '/images/students/student-1.jpg', role: 'CCRN content', creds: 'RN, CCRN, MICN · trauma ICU' },
    ],
  },
  receipts: {
    eyebrow: 'The numbers, plain',
    headline: 'We don’t round up.',
    headlineAccent: 'These are the receipts.',
    items: [
      { value: '2023', label: 'Founded', note: 'Launched alongside the NGN rollout.' },
      { value: '120k+', label: 'First-try passes', note: 'NCLEX, TEAS, HESI, NP, CCRN.' },
      { value: '94%', label: 'Pass rate', note: '2024–25 cohort. n = 12,847 score reports.' },
      { value: '18', label: 'Nurses on staff', note: 'All currently US-licensed.' },
    ],
    footnote: 'Pass rates self-reported by students within 30 days of exam date · 2024–25 cohort, n = 12,847 verified score reports',
  },
  guarantee: {
    eyebrow: 'The Triple Pass Guarantee',
    headline: 'Pass first.',
    headlineAccent: 'Or every dollar back.',
    sealText: 'TESTAVIA · TRIPLE PASS · GUARANTEED REFUND ·',
    bullets: [
      'Finish 90% of the assigned question bank.',
      'Sit the real exam within 30 days of your readiness score landing green.',
      'Don’t pass on the first attempt? Email your score report — full refund in 5 business days.',
    ],
    footnote: 'Full terms on every course page · No retention call · Refund in 5 business days',
  },
  testimonials: {
    eyebrow: 'In their words',
    headline: 'The reason they picked us',
    headlineAccent: 'was never the price.',
  },
  faq: {
    eyebrow: 'Frequently asked',
    headline: 'Honest answers',
    headlineAccent: 'to the harder questions.',
    asideNote: 'If yours isn’t here, email',
    contactEmail: 'hello@testavia.com',
    items: [
      { id: 'who-writes', q: 'Who actually writes the questions?', a: 'Currently-licensed US RNs and NPs on our payroll, plus a small bench of specialty-certified clinicians (CCRN, FNP-BC, PMHNP-BC, AGACNP) for cert-specific banks. We do not license third-party item banks and we do not use AI to generate clinical content.' },
      { id: 'vs-uworld', q: 'How are you different from UWorld, Kaplan, or Mometrix?', a: 'Two things. (1) We rebuilt the bank from scratch for the Next Generation NCLEX in 2023 instead of patching legacy content. (2) Our guarantee is plain-English: pass-first or full refund on qualifying plans, with the eligibility written on every course page.' },
      { id: 'accredited', q: 'Are you accredited?', a: 'Testavia is a prep platform, not a nursing program — there is no accrediting body for exam-prep companies. What matters is alignment with the current NCSBN test plan, which we publish per exam on each course page.' },
      { id: 'refunds', q: 'How does the pass-first refund actually work?', a: 'Complete 90% of your assigned bank, sit the exam within 30 days of your readiness score going green, and if you do not pass on the first attempt email support your official score report. Full refund in 5 business days. No retention call.' },
      { id: 'contact', q: 'How do I get in touch with a real human?', a: 'Every plan ships with email support staffed by RNs during weekday business hours, and our content team takes question-quality feedback directly. Flag a clinically-wrong item and it goes to a nurse editor within 24 hours.' },
    ],
  },
  finalCta: {
    image: '/images/about/hero-general.png',
    eyebrow: 'Three ways in',
    headline: 'Our job is to get you',
    headlineAccent: 'to test day, calm.',
    lead: 'Try the free practice exam. If it doesn’t feel like the real test, tell us and we’ll fix it. That’s the deal.',
    primaryLabel: 'Start the free exam',
    secondaryLabel: 'See pricing',
    secondaryHref: '/pricing',
    tertiaryLabel: 'Browse courses',
    tertiaryHref: '/courses',
  },
};

/**
 * Default homepage section ladder — the order shipped at launch. Used as the
 * tokenless fallback and as the seed for the editable `home` entry.
 */
export const MOCK_HOME_CONFIG: HomeConfig = {
  heroOverride: {
    eyebrow: '',
    headline: '',
    headlineAccent: '',
    subheadline: '',
    primaryCta: '',
    secondaryCta: '',
    secondaryHref: '',
  },
  sections: [
    { key: 'credential-strip', enabled: true },
    { key: 'problem', enabled: true },
    { key: 'exams', enabled: true },
    { key: 'steps', enabled: true },
    { key: 'outcomes', enabled: true },
    { key: 'testimonials', enabled: true },
    { key: 'pricing', enabled: true },
    { key: 'why-choose', enabled: true },
    { key: 'features', enabled: true },
    { key: 'pass-prediction', enabled: true },
    { key: 'stats', enabled: true },
    { key: 'faq', enabled: true },
    { key: 'final-cta', enabled: true },
  ],
};
