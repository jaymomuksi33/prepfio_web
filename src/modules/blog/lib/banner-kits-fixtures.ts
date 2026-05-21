import type { BannerBlock } from '../types';

/**
 * Realistic mock data for every `BannerBlock` variant, used by the
 * `/blog/banner-kits` showcase page.
 *
 * Each entry pairs the runtime block with editorial metadata: the kit
 * name, a one-line description, the ideal placement in a post, and the
 * field list — useful when a CMS editor (or future Bard adapter author)
 * needs to know the shape without reading the type file.
 *
 * Tier names match the real product: `Self-PREP`, `Intense PREP`,
 * `Sure PASS`. Guarantee copy references the actual 30-day money-back.
 * CTAs route to real money pages: `/pricing`, `/nclex-rn`, `/nclex-pn`,
 * `/pre-nursing/teas-7`, `/pre-nursing/hesi-a2`, `/ccrn`,
 * `/nurse-practitioner/fnp`, `/nurse-practitioner/pmhnp`, `/refund`,
 * `/about`.
 */

export interface BannerKitFixture {
  readonly name: string;
  readonly tagline: string;
  readonly usage: string;
  readonly fields: readonly string[];
  readonly block: BannerBlock;
}

export const BANNER_KITS: readonly BannerKitFixture[] = [
  // ── Generic editorial ────────────────────────────────────────────────

  {
    name: 'Offer',
    tagline: 'Course or cohort pitch with one strong CTA.',
    usage: 'After the second or third H2 in a conversion-focused post.',
    fields: ['eyebrow?', 'headline', 'italicAccent?', 'body', 'ctaLabel', 'ctaHref'],
    block: {
      kind: 'offer',
      eyebrow: 'Sure PASS · NCLEX-RN',
      headline: 'Pass the NCLEX in six weeks.',
      italicAccent: 'Or your money back.',
      body:
        '3,400 NGN-aligned questions written by 32 US-licensed RN and NP authors. Adaptive planner pulls you toward your weakest categories first. 30-day money-back guarantee.',
      ctaLabel: 'Take the free practice test',
      ctaHref: '/nclex-rn',
    },
  },
  {
    name: 'Quote',
    tagline: 'Student testimonial with credentials, exam score, and soft-funnel CTA.',
    usage: 'Mid-article, after a section that needs social proof.',
    fields: ['quote', 'name', 'credentials?', 'examScore?', 'avatarInitials?', 'cta'],
    block: {
      kind: 'quote',
      quote:
        'Three weeks of daily 30-question drills and the readiness assessment told me I was Green. Walked into Pearson and passed in 75 — exactly what the Predictor said.',
      name: 'Amina O.',
      credentials: 'RN, Houston, TX',
      examScore: 'NCLEX-RN in 75 questions',
      cta: { label: 'Take the free practice test', href: '/nclex-rn' },
    },
  },
  {
    name: 'Stat',
    tagline: 'One oversized data point with a caption and CTA.',
    usage: 'Early in a post to anchor a claim, or after a proof argument.',
    fields: ['eyebrow?', 'value', 'label', 'caption', 'cta'],
    block: {
      kind: 'stat',
      eyebrow: 'By the numbers',
      value: '92%',
      label: 'of Yellow or Green readiness scorers pass NCLEX-RN first try',
      caption: '3,200+ ratings averaging 4.9 stars. Real Testavia students. Real outcomes.',
      cta: { label: 'See the method', href: '/nclex-rn' },
    },
  },
  {
    name: 'Checklist',
    tagline: 'Numbered actionable list with a left accent rail and CTA.',
    usage: 'When the post is teaching a small, scannable procedure.',
    fields: ['eyebrow?', 'title', 'items[]', 'cta'],
    block: {
      kind: 'checklist',
      eyebrow: 'A quick checklist',
      title: 'What the CAT engine rewards',
      items: [
        'Answering questions *at or above* your current ability — those move the dial.',
        'Reading the stem twice on every NGN-style question.',
        'Trusting your priority frameworks (ABCs, Maslow, safety > comfort).',
        'Going slow on the first 30 questions.',
      ],
      cta: { label: 'Drill on the real engine', href: '/nclex-rn' },
    },
  },
  {
    name: 'Diagnostic',
    tagline: 'Free practice test lead-gen with a stamp badge.',
    usage: 'Top of post for pre-nursing / on-ramp audiences.',
    fields: ['badge', 'headline', 'italicAccent?', 'bullets[]', 'cta', 'disclaimer?'],
    block: {
      kind: 'diagnostic',
      badge: 'Free',
      headline: 'Take the 50-question TEAS 7 practice test.',
      italicAccent: 'Sixty seconds to start.',
      bullets: [
        'Real NGN-aligned items, scored against the 2026 ATI test plan.',
        'Detailed write-up emailed the moment you finish.',
        'No credit card, no upsell — see exactly where you stand.',
      ],
      cta: { label: 'Take the free practice test', href: '/pre-nursing/teas-7' },
      disclaimer: 'Used by 14,000+ pre-nursing students in 2025.',
    },
  },
  {
    name: 'Comparison',
    tagline: 'Two-column us-vs-them table with CTA.',
    usage: 'When the post argues for a specific approach over a competing one.',
    fields: ['title', 'us', 'them', 'cta'],
    block: {
      kind: 'comparison',
      title: 'Testavia vs textbook prep',
      us: {
        label: 'Testavia',
        items: [
          'Adaptive planner — pulls you toward weak categories first',
          'Readiness assessment with Low → Very High score',
          '32 US-licensed RN + NP authors, 4-step review',
          '30-day money-back guarantee',
        ],
      },
      them: {
        label: 'Textbook prep',
        items: [
          'Static practice sets',
          'Raw percentage scoring',
          'Test-prep generalists, not practising clinicians',
          'No guarantee',
        ],
      },
      cta: { label: 'See how it works', href: '/nclex-rn' },
    },
  },
  {
    name: 'Cohort urgency',
    tagline: 'Live cohort availability board with status pills.',
    usage: 'Foot of cohort-focused posts to convert ready buyers.',
    fields: ['headline', 'subline', 'cohorts[]', 'cta'],
    block: {
      kind: 'cohort-urgency',
      headline: 'Next cohort starts soon',
      subline: 'Live office hours twice a week. Capped at 40 students.',
      cohorts: [
        { startDate: 'May 27', label: 'NCLEX-RN — Cohort 26-E', status: 'open' },
        { startDate: 'Jun 10', label: 'NCLEX-RN — Cohort 26-F', status: 'filling' },
        { startDate: 'Jun 24', label: 'NCLEX-PN — Cohort 26-A', status: 'few-left' },
        { startDate: 'Jul 15', label: 'NCLEX-RN — Cohort 26-G', status: 'open' },
      ],
      cta: { label: 'Hold your seat', href: '/nclex-rn' },
    },
  },
  {
    name: 'Roadmap',
    tagline: 'Multi-week study plan with stepped timeline and CTA.',
    usage: 'When the post sketches a plan and the timeline is the artifact.',
    fields: ['title', 'subline?', 'steps[]', 'cta'],
    block: {
      kind: 'roadmap',
      title: 'A six-week CAT-shaped plan',
      subline:
        'Median Testavia student passes in six weeks. The shape works in 21 days or 60 — the dates change, the shape does not.',
      steps: [
        { week: 'Weeks 1–2', label: 'Diagnose + drill weak categories', note: 'Full-length adaptive mock. Tag every miss. Hammer the lowest two.' },
        { week: 'Weeks 3–4', label: 'Build the dial', note: 'Targeted sets at the top of your band. Spaced flashcards seal what you miss.' },
        { week: 'Week 5', label: 'Mixed CAT mocks', note: 'Two adaptive mocks. Trajectory matters; percentage does not.' },
        { week: 'Week 6', label: 'NGN polish + rest', note: 'Case study items. Light week. Sleep the night before.' },
      ],
      cta: { label: 'Build my plan', href: '/nclex-rn' },
    },
  },
  {
    name: 'Video',
    tagline: 'Course-preview link with thumbnail and play button.',
    usage: 'Embedded mid-article to surface a relevant course clip.',
    fields: ['eyebrow?', 'title', 'subject', 'duration', 'ctaHref', 'thumbnailSrc?'],
    block: {
      kind: 'video',
      eyebrow: 'Course preview',
      title: 'How we teach psychopharmacology.',
      subject: 'PMHNP board prep',
      duration: '4:12',
      ctaHref: '/nurse-practitioner/pmhnp',
    },
  },
  {
    name: 'Newsletter',
    tagline: 'Email-signup lead capture with value props.',
    usage: 'End-of-post fallback when no other CTA fits.',
    fields: ['eyebrow?', 'headline', 'italicAccent?', 'valueProps[]', 'submitLabel'],
    block: {
      kind: 'newsletter',
      eyebrow: 'Get the cheatsheet',
      headline: 'One page. Every formula.',
      italicAccent: 'Delivered.',
      valueProps: [
        'PDF — printable, fits on a single A4.',
        'Plus one practice problem per formula, with worked answers.',
        'No spam. One email when you sign up; nothing else unless you ask.',
      ],
      submitLabel: 'Send me the PDF',
    },
  },

  // ── Niche-native ─────────────────────────────────────────────────────

  {
    name: 'Pass guarantee',
    tagline: '30-day money-back trust badge with a 3-point proof footer.',
    usage: 'End of conversion-heavy posts where price-sensitivity is the friction.',
    fields: ['headline', 'italicAccent?', 'body', 'proofPoints[]', 'cta'],
    block: {
      kind: 'pass-guarantee',
      headline: 'Cancel anytime. 30-day money-back.',
      italicAccent: 'No claims process.',
      body:
        'Try any Testavia plan for 30 days. If it is not working — refund. No call required, no clawback, no "completion" gotchas. Email refunds@testavia.com and you are out.',
      proofPoints: [
        '30-day window',
        'No claims process',
        'Cancel anytime after',
      ],
      cta: { label: 'Read the guarantee', href: '/refund' },
    },
  },
  {
    name: 'Clinical case',
    tagline: 'NGN-style case with a 4-option reveal and rationale sidebar.',
    usage: 'Inside content posts to demonstrate the question type.',
    fields: ['eyebrow?', 'caseTitle', 'stem', 'options[]', 'correctIndex', 'rationale', 'cta'],
    block: {
      kind: 'clinical-case',
      eyebrow: 'NGN sample case',
      caseTitle: 'Case 1184 · Med-surg · Acute',
      stem:
        'A 62-year-old post-op patient reports sudden-onset shortness of breath two hours after a left total knee replacement. SpO2 92% on room air, HR 118, BP 102/68. The nurse should do which of the following first?',
      options: [
        'Administer the scheduled PRN dose of morphine for pain.',
        'Elevate the head of the bed and apply supplemental oxygen.',
        'Reposition the patient onto their left side and notify the surgeon.',
        'Document the vital signs and continue to monitor.',
      ],
      correctIndex: 1,
      rationale:
        'Acute hypoxia post-op raises immediate concern for pulmonary embolus. The priority action is to support oxygenation (HOB elevation, supplemental O2) while preparing to escalate. Repositioning without addressing airway is incorrect.',
      cta: { label: 'Drill 50 more like this', href: '/nclex-rn' },
    },
  },
  {
    name: 'Drug card',
    tagline: 'Rx-pad-style drug reference with teaching + watch-for columns.',
    usage: 'Inside pharmacology-heavy posts as a pause-and-memorise interlude.',
    fields: ['drug', 'drugClass', 'mechanism', 'keyTeaching[]', 'watchFor[]', 'cta'],
    block: {
      kind: 'drug-card',
      drug: 'Furosemide',
      drugClass: 'Loop diuretic',
      mechanism:
        'Inhibits Na+/K+/2Cl- cotransport in the thick ascending loop of Henle, producing potent diuresis.',
      keyTeaching: [
        'Take in the morning to avoid nocturia.',
        'Daily weights — call provider for >2 lb in 24 hours.',
        'Eat potassium-rich foods (bananas, oranges, potatoes).',
        'Watch for orthostatic hypotension — rise slowly.',
      ],
      watchFor: [
        'Hypokalemia — muscle weakness, dysrhythmias.',
        'Dehydration — dry mucous membranes, low urine output.',
        'Ototoxicity at high IV doses.',
      ],
      cta: { label: 'Take the free practice test', href: '/nclex-rn' },
    },
  },
  {
    name: 'Lab panel',
    tagline: 'EHR-style critical-values table with tabular numerals.',
    usage: 'Inside pathophysiology or content-review posts for reference.',
    fields: ['title', 'subline?', 'rows[]', 'cta'],
    block: {
      kind: 'lab-panel',
      title: 'Eight critical labs to know cold',
      subline: 'Critical values rounded to NCLEX-tested thresholds.',
      rows: [
        { label: 'Sodium', normal: '135–145 mEq/L', critical: '<120 or >160' },
        { label: 'Potassium', normal: '3.5–5.0 mEq/L', critical: '<2.5 or >6.5' },
        { label: 'Glucose', normal: '70–110 mg/dL', critical: '<40 or >400' },
        { label: 'Calcium', normal: '8.5–10.5 mg/dL', critical: '<6.0 or >13' },
        { label: 'BUN', normal: '7–20 mg/dL', critical: '>100' },
        { label: 'Creatinine', normal: '0.6–1.2 mg/dL', critical: '>4.0' },
        { label: 'Hemoglobin', normal: '12–18 g/dL', critical: '<5 or >20' },
        { label: 'Platelets', normal: '150–400 k/µL', critical: '<20 or >1000' },
      ],
      cta: { label: 'Get the lab values deck', href: '/nclex-rn' },
    },
  },
  {
    name: 'Priority framework',
    tagline: 'Five-tier triage-coloured priority pyramid.',
    usage: 'Inside strategy posts that teach a decision framework.',
    fields: ['title', 'subline?', 'tiers[5]', 'cta'],
    block: {
      kind: 'priority-framework',
      title: 'The five-tier priority framework',
      subline: 'Same five questions, in this order, every time. Stop at the first applicable one.',
      tiers: [
        { label: 'ABC', note: 'Airway, breathing, circulation — always first.' },
        { label: 'Acute', note: 'New, sudden, or unstable beats chronic.' },
        { label: 'Safety', note: 'Falls, harm to self, allergies, infection.' },
        { label: 'Physical', note: 'Maslow — physical before psychosocial.' },
        { label: 'Now vs delegate', note: 'In-scope nursing action beats reflexive escalation.' },
      ],
      cta: { label: 'Drill priority questions', href: '/nclex-rn' },
    },
  },
  {
    name: 'CAT band',
    tagline: 'Visual of the NCLEX ability scale with the passing line.',
    usage: 'Strategy posts about the CAT engine; demystifies the algorithm.',
    fields: ['title', 'subline', 'currentBand', 'passingLine', 'markerCaption', 'cta'],
    block: {
      kind: 'cat-band',
      title: 'Where your band sits is what the engine decides on.',
      subline:
        'The CAT engine narrows its estimate of your ability until the band fully crosses the passing line. Your job is to sit above the line — not to maximise your hit rate.',
      currentBand: 58,
      passingLine: 50,
      markerCaption: 'You are here',
      cta: { label: 'See your readiness score', href: '/nclex-rn' },
    },
  },
  {
    name: 'Price tier',
    tagline: 'Three-column price snapshot with one highlighted tier.',
    usage: 'Mid-funnel posts where pricing context helps without leaving the article.',
    fields: ['headline', 'subline?', 'tiers[3]', 'cta'],
    block: {
      kind: 'price-tier',
      headline: 'Three ways to prep with Testavia.',
      subline:
        'Same curriculum. Different intensity. 30-day money-back on every plan.',
      tiers: [
        {
          name: 'Self-PREP',
          price: '$149',
          tagline: 'You have time and discipline.',
          features: [
            '3,400 NGN-aligned questions',
            'Adaptive planner + readiness score',
            'Spaced-repetition flashcards',
            'Mobile app, drill on the go',
          ],
        },
        {
          name: 'Intense PREP',
          price: '$299',
          tagline: 'You want a structured plan.',
          features: [
            'Everything in Self-PREP',
            'Six-week guided study schedule',
            'Twice-weekly live office hours',
            'Cohort Slack + instructor access',
          ],
          highlight: true,
        },
        {
          name: 'Sure PASS',
          price: '$499',
          tagline: 'You want the guarantee.',
          features: [
            'Everything in Intense PREP',
            'Two 1-on-1 instructor sessions',
            'Pass-or-money-back on first attempt',
          ],
        },
      ] as const,
      cta: { label: 'Compare full plans', href: '/pricing' },
    },
  },
  {
    name: 'Exam countdown',
    tagline: 'Days-to-NCLEX countdown with study-plan CTA.',
    usage: 'Top of post for date-anxious readers; pairs with personalised plans.',
    fields: ['headline', 'italicAccent?', 'daysOut', 'examLabel', 'examDate', 'body', 'cta'],
    block: {
      kind: 'exam-countdown',
      headline: 'Your NCLEX is closer than it feels.',
      italicAccent: 'Build the plan.',
      daysOut: 42,
      examLabel: 'NCLEX-RN',
      examDate: 'Mon, Jul 6',
      body:
        'Median Testavia student passes in six weeks. Tell us your date and we hand you a day-by-day schedule, shaped around the CAT engine.',
      cta: { label: 'Get matched to a plan', href: '/nclex-rn' },
    },
  },
  {
    name: 'Retaker support',
    tagline: 'Sympathetic recovery-plan callout for nurses returning after a failed attempt.',
    usage: 'Posts about retake strategy, post-fail diagnostics, or recovery emotional content.',
    fields: ['eyebrow?', 'headline', 'italicAccent?', 'body', 'steps[]', 'cta'],
    block: {
      kind: 'retaker-support',
      eyebrow: 'You belong here',
      headline: 'A second attempt is a different exam.',
      italicAccent: 'We have you.',
      body:
        'Most students who pass on the second attempt did one thing differently: they diagnosed what went wrong the first time, then trained for that gap specifically. Intense PREP is built around that diagnosis.',
      steps: [
        'Free 60-minute retaker consultation with a Testavia educator.',
        'Diagnostic mapping your first-attempt failure mode.',
        'Six-week plan built around your specific gaps.',
      ],
      cta: { label: 'Start the retaker plan', href: '/nclex-rn' },
    },
  },
  {
    name: 'Instructor spotlight',
    tagline: 'Featured nurse-educator profile card with quote.',
    usage: 'Humanising posts mid-funnel; pairs with method or methodology pieces.',
    fields: ['eyebrow?', 'authorSlug', 'name', 'credentials', 'role', 'specialty', 'quote', 'cta'],
    block: {
      kind: 'instructor-spotlight',
      eyebrow: 'Meet your educator',
      authorSlug: 'mara-chen',
      name: 'Dr. Mara Chen',
      credentials: 'RN, MSN, EdD',
      role: 'Lead item writer',
      specialty: 'NCLEX-RN strategy + the CAT engine',
      quote:
        'I write the questions I wish someone had given me before I sat my own boards. Not trick questions — *honest* questions, calibrated to where you actually sit.',
      cta: { label: 'Meet the educators', href: '/about' },
    },
  },
];
