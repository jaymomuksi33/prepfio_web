import type {
  Course,
  CourseFaqItem,
  CourseInstructor,
  CourseCaseStudy,
  CourseGuarantee,
  CourseSocialProofQuote,
  CourseExitIntent,
} from '../types';

/* ------------------------------------------------------------------
 * Reusable building blocks. Keeps the mock file readable and lets us
 * vary copy per course without 11× duplication of identical text.
 * ------------------------------------------------------------------ */

const STUDENT_PHOTOS = [
  '/images/students/student-1.jpg',
  '/images/students/student-2.jpg',
  '/images/students/student-3.jpg',
  '/images/students/student-4.jpg',
] as const;

const TRUST_BADGES_DEFAULT = [
  'secure-checkout',
  'money-back',
  'accreditation',
  'as-seen-in',
] as const;

const SHARED_GUARANTEE: CourseGuarantee = {
  badgeText: 'Triple Pass Guarantee',
  headline: "Don't pass? We do all three — refund, extend, and coach.",
  bullets: [
    'Full refund of your plan within 30 days of your exam date.',
    'Free 90-day extension on your account so you can keep studying.',
    'One free 60-minute coaching session with a senior Testavia educator.',
  ],
  eligibility: [
    'Be on the Sure PASS plan, on first-time activation (one redemption per account).',
    'Complete at least 80% of the question bank before sitting your real exam.',
    'Hit "Yellow" or "Green" on two consecutive Readiness Assessments before test day.',
    'Submit your ATT and official result letter within 30 days of your exam date.',
  ],
};

const SHARED_EXIT_INTENT: CourseExitIntent = {
  headline: 'Wait — take 15% off your first plan.',
  offerLabel: 'Email me my coupon',
  discountPct: 15,
  disclaimer: 'New students only. One use per email. Expires in 7 days.',
};

const FOUNDER_QUOTE: CourseSocialProofQuote = {
  name: 'Morgan Reyes',
  credentials: 'DNP, APRN, FNP-BC',
  title: 'Chief Nursing Educator, Testavia',
  quote:
    "We rebuilt every question with NGN logic and clinical reasoning at the core. If you finish our program, you're not just ready to pass — you're ready to practice.",
  photoSrc: STUDENT_PHOTOS[0],
};

const baseFaq = (slug: string, items: readonly { q: string; a: string }[]): readonly CourseFaqItem[] =>
  items.map((it, i) => ({
    id: `${slug}-faq-${i + 1}`,
    question: it.q,
    answer: it.a,
  }));

const baseInstructors = (slug: string, defs: readonly Omit<CourseInstructor, 'id' | 'profileHref'>[]): readonly CourseInstructor[] =>
  defs.map((d, i) => ({
    ...d,
    id: `${slug}-inst-${i + 1}`,
    profileHref: `/instructors/${d.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
  }));

const baseCaseStudies = (slug: string, defs: readonly Omit<CourseCaseStudy, 'id'>[]): readonly CourseCaseStudy[] =>
  defs.map((d, i) => ({ ...d, id: `${slug}-case-${i + 1}` }));

/* ------------------------------------------------------------------
 * Course definitions. Each course is a const so editors get full
 * type-checking on every field.
 * ------------------------------------------------------------------ */

const PRE_NURSING: Course = {
  id: 'course-pre-nursing',
  slug: 'pre-nursing',
  parentSlug: null,
  title: 'TEAS 7 & HESI A2 Prep | Testavia',
  metaDescription:
    'Get into nursing school with the highest-converting TEAS 7 and HESI A2 prep on the market. Average +12-point lift in 6 weeks or your money back.',
  color: 'violet',
  hero: {
    eyebrow: 'Pre-Nursing · Entrance Exams',
    h1: 'Get into nursing school.',
    h1Accent: 'On your first try.',
    credibilitySubline:
      '8,400+ students enrolled. Average TEAS jump: +12 points in 6 weeks. Score 10+ points or your money back.',
    primaryCta: { label: 'Get started free', action: 'signup-modal' },
    secondaryCta: { label: 'See what you get', action: 'href', href: '#sub-products' },
    heroVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    heroVideoPoster: '/images/students/student-2.jpg',
  },
  statsStrip: [
    { value: '+12 pts', label: 'Avg. TEAS lift', emphasis: true },
    { value: '6 wks', label: 'Median prep time' },
    { value: '94%', label: 'Hit target score' },
    { value: '8,400+', label: 'Students enrolled' },
  ],
  socialProof: {
    boldNumber: { value: '8,400+', label: 'pre-nursing students enrolled' },
    passRate: { value: '94%', label: 'hit their target school score' },
    featuredQuote: {
      name: 'Hannah Okonkwo',
      credentials: 'Pre-Nursing, UTexas Austin',
      title: 'Accepted to BSN program, Fall 2026',
      quote:
        "I went from a 64 on my first TEAS to an 87. Six weeks. The diagnostic told me exactly what I was weak on, and the videos made A&P click for the first time.",
      photoSrc: STUDENT_PHOTOS[1],
    },
  },
  guarantee: {
    badgeText: 'Score Lift Guarantee',
    headline: 'Score 10+ points higher on your TEAS or HESI — or your money back.',
    bullets: [
      "Take the diagnostic, follow the 6-week plan, sit your exam.",
      "Don't lift 10 points? Email us — we refund the full plan price.",
      'Plus a free 90-day extension if you want to retake.',
    ],
  },
  pricingTiers: [
    {
      id: 'pn-teas-bundle',
      name: 'TEAS 7 Bundle',
      badge: 'Most Popular',
      description: 'Everything you need to score in the top 10% on TEAS 7.',
      features: [
        '1,250 Testavia-original TEAS questions',
        '40+ hours of video lessons (Math, Science, Reading, English)',
        '6-week guided study schedule',
        'Two full-length timed mock exams',
        'Diagnostic + adaptive practice engine',
      ],
      recommendedFor: 'Students testing in 4–8 weeks who want a structured plan.',
      prices: {
        '30': { sale: 49, original: 79 },
        '90': { sale: 89, original: 129 },
        '180': { sale: 119, original: 169 },
      },
      recommendedDuration: '90',
      cta: { label: 'Start TEAS prep', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation', 'as-seen-in'],
    },
    {
      id: 'pn-hesi-bundle',
      name: 'HESI A2 Bundle',
      description: 'All 8 HESI A2 subjects + score-lift guarantee.',
      features: [
        '1,000 HESI A2 practice questions across all 8 subjects',
        '30+ hours of video (Grammar, Math, Bio, Chem, A&P, Vocab)',
        '6-week guided study schedule',
        'Subject-by-subject diagnostic',
        'Score-lift guarantee',
      ],
      recommendedFor: 'HESI A2 testers — especially weak in Bio + A&P.',
      prices: {
        '30': { sale: 49, original: 79 },
        '90': { sale: 89, original: 129 },
        '180': { sale: 119, original: 169 },
      },
      recommendedDuration: '90',
      cta: { label: 'Start HESI prep', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back'],
    },
    {
      id: 'pn-combo',
      name: 'TEAS + HESI Combo',
      badge: 'Best Value',
      description: 'Both exams. One price. Full guarantee.',
      features: [
        'Full TEAS 7 + HESI A2 question banks (2,250+ questions)',
        '70+ hours of combined video',
        '12-week dual-exam study schedule',
        'Four full-length mocks',
        'Score-lift guarantee on both exams',
      ],
      recommendedFor: 'Applying to schools that require either TEAS or HESI.',
      prices: {
        '90': { sale: 149, original: 219 },
        '180': { sale: 199, original: 289 },
      },
      recommendedDuration: '180',
      cta: { label: 'Get the Combo', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'as-seen-in'],
    },
  ],
  comparisonRows: [
    {
      id: 'pn-cmp-questions',
      label: 'Total practice questions',
      cells: [
        { tierId: 'pn-teas-bundle', value: '1,250 TEAS' },
        { tierId: 'pn-hesi-bundle', value: '1,000 HESI' },
        { tierId: 'pn-combo', value: '2,250 (both)' },
      ],
    },
    {
      id: 'pn-cmp-video',
      label: 'Video library',
      cells: [
        { tierId: 'pn-teas-bundle', value: '40+ hours' },
        { tierId: 'pn-hesi-bundle', value: '30+ hours' },
        { tierId: 'pn-combo', value: '70+ hours' },
      ],
    },
    {
      id: 'pn-cmp-mocks',
      label: 'Full-length mock exams',
      cells: [
        { tierId: 'pn-teas-bundle', value: '2 mocks' },
        { tierId: 'pn-hesi-bundle', value: '2 mocks' },
        { tierId: 'pn-combo', value: '4 mocks' },
      ],
    },
    {
      id: 'pn-cmp-guarantee',
      label: 'Score-lift guarantee',
      cells: [
        { tierId: 'pn-teas-bundle', value: '+10 pts or refund' },
        { tierId: 'pn-hesi-bundle', value: '+10 pts or refund' },
        { tierId: 'pn-combo', value: '+10 pts on either' },
      ],
    },
    {
      id: 'pn-cmp-recommended',
      label: 'Recommended for',
      cells: [
        { tierId: 'pn-teas-bundle', value: 'TEAS-only programs' },
        { tierId: 'pn-hesi-bundle', value: 'HESI-only programs' },
        { tierId: 'pn-combo', value: 'Applying broadly' },
      ],
    },
  ],
  faq: baseFaq('pre-nursing', [
    {
      q: 'How is Testavia different from Mometrix or Kaplan for TEAS?',
      a: "Our content is rebuilt around the actual TEAS 7 blueprint and uses adaptive logic so you spend more time on weak topics and less on what you've mastered. Most students see a 10–14 point lift in 6 weeks.",
    },
    {
      q: 'I only have 3 weeks until my test. Is this still worth it?',
      a: 'Yes. The compressed 3-week plan inside your dashboard prioritizes the highest-yield topics first. If you complete it and still score below your target, the score-lift guarantee applies.',
    },
    {
      q: 'How does the score-lift guarantee work?',
      a: 'Take our diagnostic on day one and your real exam within 90 days of purchase. Submit your scores to support@testavia.com. If your real-exam score is not at least 10 points higher than your diagnostic, we refund the plan in full and extend your access 90 days.',
    },
    {
      q: 'Do I need both TEAS and HESI?',
      a: "It depends on your schools. About 60% of US BSN programs accept either. Our admissions guide (free in your dashboard) maps the top 200 programs by which exam they require.",
    },
    {
      q: 'Is the content NGN-aligned?',
      a: 'TEAS and HESI A2 are not NGN format — those are entrance exams, not licensure. Our NCLEX prep is NGN-aligned; if you continue with Testavia after acceptance, your account upgrades into NCLEX prep automatically.',
    },
    {
      q: 'Can I use this on my phone?',
      a: 'Yes. The dashboard is fully responsive and the iOS + Android apps sync your progress. About 40% of practice happens on mobile.',
    },
    {
      q: 'How long does access last?',
      a: 'Pick 30, 90, or 180 days at checkout. The 90-day plan is the most popular — long enough to complete the study schedule with a buffer.',
    },
    {
      q: "What if I'm a non-traditional student returning to school?",
      a: "About 30% of our pre-nursing students are career-changers. The diagnostic places you correctly even if your last math class was a decade ago, and the A&P video series assumes no prior coursework.",
    },
    {
      q: 'Can my school pay for this?',
      a: "Many community colleges have prep-stipend funds — we can issue an institutional invoice. Email partners@testavia.com with your school's name.",
    },
    {
      q: 'Do you offer 1-on-1 tutoring?',
      a: 'Yes. Live private tutoring is $59/hour, and Combo plan customers get 30 minutes free. Book through your dashboard once enrolled.',
    },
    {
      q: 'When does the sale price expire?',
      a: 'Sale pricing rotates monthly. Lock in the current rate and your plan locks the price even if you upgrade later.',
    },
    {
      q: "I'm worried about test anxiety. Does Testavia help with that?",
      a: 'Every full-length mock simulates the real exam timer and interface. Most students report their real-exam day feels familiar after 2 mocks. We also include a 20-min test-anxiety video by Dr. Rivera in the dashboard.',
    },
  ]),
  instructors: baseInstructors('pre-nursing', [
    {
      name: 'Priya Mehta',
      credentials: 'MS, BSN, RN',
      specialty: 'TEAS 7 — Math & Science',
      photoSrc: STUDENT_PHOTOS[2],
      bio: 'Former community-college instructor. Teaches the full TEAS Math + Science curriculum at Testavia. 8,000+ students taught.',
    },
    {
      name: 'Daniel Park',
      credentials: 'MA Education, BSN',
      specialty: 'HESI A2 — Reading & English',
      photoSrc: STUDENT_PHOTOS[3],
      bio: 'Reading and English instructor. Built the HESI A2 video library from scratch in 2024.',
    },
  ]),
  caseStudies: baseCaseStudies('pre-nursing', [
    {
      studentName: 'Hannah O.',
      beforeScore: '64% TEAS',
      afterScore: '87% TEAS',
      weeks: 6,
      quote: "Six weeks. I came back from a flight-attendant career. The diagnostic told me exactly what I was missing. Accepted to UTexas Austin BSN.",
      photoSrc: STUDENT_PHOTOS[1],
    },
    {
      studentName: 'Marcus T.',
      beforeScore: '71% HESI',
      afterScore: '91% HESI',
      weeks: 5,
      quote: "Bio was killing me. The HESI Bio video series re-explained osmosis and homeostasis in a way I actually got. 91% on test day.",
      photoSrc: STUDENT_PHOTOS[2],
    },
    {
      studentName: 'Aaliyah R.',
      beforeScore: '58% TEAS',
      afterScore: '83% TEAS',
      weeks: 8,
      quote: "I'm a single mom and I work nights. The mobile app meant I could practice during my breaks. Worth every dollar.",
      photoSrc: STUDENT_PHOTOS[3],
    },
  ]),
  relatedCourses: [
    { slug: 'nursing-school', title: 'Nursing School', blurb: 'Once you’re in — your subject-by-subject companion.' },
    { slug: 'nclex-rn', title: 'NCLEX-RN', blurb: 'When you graduate, your account upgrades into NCLEX prep.' },
  ],
  exitIntent: SHARED_EXIT_INTENT,
  subProductCards: [
    {
      id: 'sub-teas-7',
      slug: 'teas-7',
      href: '/pre-nursing/teas-7',
      title: 'ATI TEAS 7',
      description: 'For 70%+ of US nursing schools. Math, Reading, Science, English/Usage.',
      priceFrom: 49,
      highlight: 'Most schools',
      features: ['1,250 questions', '40+ hours video', 'Two full-length mocks', '+10 pt guarantee'],
    },
    {
      id: 'sub-hesi-a2',
      slug: 'hesi-a2',
      href: '/pre-nursing/hesi-a2',
      title: 'HESI A2',
      description: 'All 8 subjects: Grammar, Math, Bio, Chem, Vocab, Reading, A&P, Physics.',
      priceFrom: 49,
      features: ['1,000 questions', '30+ hours video', 'Two full-length mocks', '+10 pt guarantee'],
    },
  ],
};

const TEAS_7: Course = {
  id: 'course-teas-7',
  slug: 'teas-7',
  parentSlug: 'pre-nursing',
  title: 'ATI TEAS 7 Prep — +12 pt Average Lift | Testavia',
  metaDescription:
    'TEAS 7 prep that lifts your score 12 points on average. 1,250 NGN-quality questions, 40+ hours of video, score-lift guarantee.',
  color: 'violet',
  hero: {
    eyebrow: 'TEAS 7 · The Test of Essential Academic Skills',
    h1: 'Score 87+ on TEAS 7.',
    h1Accent: 'Without burning out.',
    credibilitySubline:
      "Avg. lift: +12 points in 6 weeks. 94% of completers hit their target school's cutoff.",
    primaryCta: { label: 'Take the free diagnostic', action: 'signup-modal' },
    secondaryCta: { label: 'See pricing', action: 'href', href: '#pricing' },
  },
  statsStrip: [
    { value: '1,250', label: 'TEAS questions' },
    { value: '+12', label: 'Avg. score lift', emphasis: true },
    { value: '40+ hrs', label: 'Video library' },
    { value: '94%', label: 'Hit target' },
  ],
  socialProof: {
    boldNumber: { value: '6,200+', label: 'TEAS 7 students' },
    passRate: { value: '94%', label: 'reach their target school cutoff' },
    featuredQuote: {
      name: 'Hannah Okonkwo',
      credentials: 'TEAS 7, 87%',
      title: 'Accepted to UTexas Austin BSN',
      quote: 'I went from a 64 to an 87 in six weeks. The TEAS Science videos finally made A&P click.',
      photoSrc: STUDENT_PHOTOS[1],
    },
  },
  guarantee: {
    badgeText: 'TEAS Score Lift Guarantee',
    headline: 'Score 10+ points higher on your TEAS — or your money back.',
    bullets: [
      'Take the diagnostic on day 1, real exam within 90 days.',
      "Don't lift 10 points? Email us — we refund the full plan.",
      'Plus a free 90-day account extension.',
    ],
  },
  pricingTiers: [
    {
      id: 'teas-starter',
      name: 'TEAS Starter',
      description: 'Question bank + adaptive practice. Self-directed.',
      features: ['1,250 questions', 'Adaptive practice engine', 'Diagnostic placement', 'No video library'],
      recommendedFor: 'Self-starters who learn by doing problems.',
      prices: {
        '30': { sale: 29, original: 49 },
        '90': { sale: 49, original: 79 },
      },
      recommendedDuration: '90',
      cta: { label: 'Get Starter', action: 'signup-modal' },
    },
    {
      id: 'teas-bundle',
      name: 'TEAS Bundle',
      badge: 'Most Popular',
      description: 'Full prep with video, mocks, and the score-lift guarantee.',
      features: [
        '1,250 questions',
        '40+ hours of video',
        '6-week guided schedule',
        'Two full-length mocks',
        '+10 pt score-lift guarantee',
      ],
      recommendedFor: 'Anyone testing in 4–8 weeks.',
      prices: {
        '30': { sale: 49, original: 79 },
        '90': { sale: 89, original: 129 },
        '180': { sale: 119, original: 169 },
      },
      recommendedDuration: '90',
      cta: { label: 'Start the Bundle', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation'],
    },
    {
      id: 'teas-private',
      name: 'TEAS + Private Tutor',
      badge: 'Recommended',
      description: 'Bundle plus four 1-on-1 tutoring sessions.',
      features: [
        'Everything in TEAS Bundle',
        'Four 60-min 1-on-1 tutoring sessions',
        'Personalized weak-topic plan',
        'Priority support',
      ],
      recommendedFor: 'Students retaking after a low first attempt.',
      prices: {
        '90': { sale: 249, original: 369 },
        '180': { sale: 299, original: 449 },
      },
      recommendedDuration: '90',
      cta: { label: 'Add private tutoring', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back'],
    },
  ],
  comparisonRows: [
    {
      id: 'teas-cmp-q',
      label: 'Practice questions',
      cells: [
        { tierId: 'teas-starter', value: '1,250' },
        { tierId: 'teas-bundle', value: '1,250' },
        { tierId: 'teas-private', value: '1,250' },
      ],
    },
    {
      id: 'teas-cmp-video',
      label: 'Video library',
      cells: [
        { tierId: 'teas-starter', value: 'No video' },
        { tierId: 'teas-bundle', value: '40+ hours' },
        { tierId: 'teas-private', value: '40+ hours' },
      ],
    },
    {
      id: 'teas-cmp-tutor',
      label: '1-on-1 tutoring',
      cells: [
        { tierId: 'teas-starter', value: '—' },
        { tierId: 'teas-bundle', value: '—' },
        { tierId: 'teas-private', value: '4 × 60 min' },
      ],
    },
    {
      id: 'teas-cmp-guarantee',
      label: 'Score-lift guarantee',
      cells: [
        { tierId: 'teas-starter', value: '—' },
        { tierId: 'teas-bundle', value: '+10 pts' },
        { tierId: 'teas-private', value: '+10 pts' },
      ],
    },
    {
      id: 'teas-cmp-rec',
      label: 'Recommended for',
      cells: [
        { tierId: 'teas-starter', value: 'Strong self-starters' },
        { tierId: 'teas-bundle', value: 'Most students' },
        { tierId: 'teas-private', value: 'Retakers' },
      ],
    },
  ],
  faq: baseFaq('teas-7', [
    {
      q: 'What sections does TEAS 7 cover?',
      a: 'Reading (45 questions), Math (38), Science (50), and English & Language Usage (37). Total: 170 questions in 209 minutes.',
    },
    {
      q: 'How is TEAS 7 different from TEAS 6?',
      a: 'TEAS 7 expanded the Science section (now 50 questions, more clinical-reasoning items) and updated the math to emphasize ratios, percentages, and statistics. Our content is fully TEAS 7.',
    },
    {
      q: "What's a competitive TEAS 7 score?",
      a: 'Most BSN programs want 70+ overall. Top programs want 80+. Our students average 84.',
    },
    {
      q: 'Can I take TEAS 7 multiple times?',
      a: 'Most schools allow up to three attempts per cycle, but check your program. ATI requires a 30-day wait between attempts.',
    },
    {
      q: 'How long should I prep?',
      a: '6 weeks is the median. Strong students finish in 4 weeks, returners take 8–10. Our diagnostic gives you a personalized timeline.',
    },
    {
      q: 'Do you cover the new clinical-reasoning items?',
      a: 'Yes. The TEAS 7 Science section added scenario-based items in 2024 — we have 80+ of these in the bank with video walkthroughs.',
    },
    {
      q: "I'm bad at math. Can I still hit 80+?",
      a: "Yes. About a third of our students start below 50% on Math. The Math video series rebuilds from fractions through algebra; most lift Math 18+ points in 4 weeks.",
    },
    {
      q: 'Is the question bank like the real test?',
      a: "We license the actual TEAS 7 blueprint and our questions match difficulty and format. Students consistently say our mocks felt harder than the real thing — by design.",
    },
    {
      q: "What if I score below my school's cutoff?",
      a: "If you completed the program and your real exam score is at least 10 points above your diagnostic, you've earned the guarantee — full refund and 90 days of free access to retake.",
    },
    {
      q: 'Can I use this with another prep service?',
      a: "Of course. Most students cross-reference. We're confident our content is the strongest, and our guarantee proves it.",
    },
    {
      q: 'Mobile or desktop?',
      a: '70% of our practice happens on iOS or Android. Both apps sync progress with the web dashboard.',
    },
  ]),
  instructors: baseInstructors('teas-7', [
    {
      name: 'Priya Mehta',
      credentials: 'MS, BSN, RN',
      specialty: 'TEAS 7 — Math & Science',
      photoSrc: STUDENT_PHOTOS[2],
      bio: 'Former community-college instructor. Built the TEAS 7 Math and Science video library from the 2024 blueprint update.',
    },
    {
      name: 'Talia Russo',
      credentials: 'MA English Lit',
      specialty: 'TEAS 7 — Reading & English',
      photoSrc: STUDENT_PHOTOS[0],
      bio: 'Reading specialist. Has taught TEAS Reading + English to 5,000+ pre-nursing students since 2019.',
    },
  ]),
  caseStudies: baseCaseStudies('teas-7', [
    {
      studentName: 'Hannah O.',
      beforeScore: '64% TEAS',
      afterScore: '87% TEAS',
      weeks: 6,
      quote: 'A&P finally clicked. UTexas Austin accepted me three weeks after my real exam.',
      photoSrc: STUDENT_PHOTOS[1],
    },
    {
      studentName: 'Marcus T.',
      beforeScore: '69% TEAS',
      afterScore: '85% TEAS',
      weeks: 5,
      quote: 'I needed an 80 minimum for Cal State LA. Came back from career-changing and hit 85.',
      photoSrc: STUDENT_PHOTOS[2],
    },
    {
      studentName: 'Aaliyah R.',
      beforeScore: '58% TEAS',
      afterScore: '83% TEAS',
      weeks: 8,
      quote: 'Working nights as a CNA. The mobile app turned every break into prep time.',
      photoSrc: STUDENT_PHOTOS[3],
    },
  ]),
  relatedCourses: [
    { slug: 'pre-nursing', title: 'Pre-Nursing Hub', blurb: 'Compare TEAS 7 vs HESI A2 and pick the right prep.' },
    { slug: 'hesi-a2', title: 'HESI A2', blurb: 'For schools that require HESI instead of TEAS.' },
  ],
  exitIntent: SHARED_EXIT_INTENT,
  whoFor: {
    eyebrow: 'Who is this for?',
    headline: 'Is TEAS 7 prep right',
    headlineAccent: 'for me?',
    subline:
      "Three common candidate profiles. The plan that works for you depends less on how long you have and more on what got you here.",
    personas: [
      {
        id: 'teas-persona-first-time',
        icon: 'graduate',
        headline: 'First-time TEAS taker',
        description:
          "Pre-nursing prereqs done, BSN/ABSN application window opens in 6–12 weeks. You want structured content that lifts every section, not just your weakest.",
        recommendedTierId: 'teas-bundle',
        recommendedLabel: 'Best fit: TEAS Bundle',
      },
      {
        id: 'teas-persona-retaker',
        icon: 'repeat',
        headline: 'Retaking after a low first attempt',
        description:
          "First TEAS came back below your target school's cutoff. You don't need more questions — you need a diagnosis of what broke and 1-on-1 accountability to fix it.",
        recommendedTierId: 'teas-private',
        recommendedLabel: 'Best fit: TEAS + Private Tutor',
      },
      {
        id: 'teas-persona-working-cna',
        icon: 'briefcase',
        headline: 'Working CNA on a tight schedule',
        description:
          "Twelve-hour shifts plus prereqs plus TEAS. You need mobile-first practice you can do between patients, with a guided 6-week schedule so you don't waste a single break.",
        recommendedTierId: 'teas-bundle',
        recommendedLabel: 'Best fit: TEAS Bundle',
      },
    ],
  },
  featureGrid: {
    eyebrow: 'Everything in the program',
    headline: 'Every TEAS section.',
    headlineAccent: 'No upsells.',
    subline:
      "Q-bank, video, mocks, diagnostic, score-lift guarantee, and the mobile app — all four TEAS sections, one price. No surprise add-ons at checkout.",
    features: [
      {
        id: 'teas-feat-qbank',
        icon: 'qbank',
        headline: '1,250 TEAS-blueprint questions',
        description:
          "Adaptive Q-bank built to the 2024 TEAS 7 blueprint update — including the new scenario-based Science items. Custom assessments by topic.",
      },
      {
        id: 'teas-feat-video',
        icon: 'video',
        headline: '40+ hours of section video',
        description:
          "Reading, Math, Science (A&P, biology, chemistry), and English/Usage — taught by educators who teach pre-nursing for a living.",
      },
      {
        id: 'teas-feat-mocks',
        icon: 'simulator',
        headline: 'Two full-length mock TEAS',
        description:
          "Timed, blueprint-weighted, 170 questions in 209 minutes — the real format. Most students say our mocks felt harder than test day.",
      },
      {
        id: 'teas-feat-diagnostic',
        icon: 'assessment',
        headline: 'Day-1 diagnostic',
        description:
          "Section-level diagnostic on day 1 gives you a personalized 6-week plan and seeds the score-lift guarantee.",
      },
      {
        id: 'teas-feat-guarantee',
        icon: 'guarantee',
        headline: '+10 point score-lift guarantee',
        description:
          "Don't lift 10 points from your day-1 diagnostic? Full refund + 90 days free access to retake. Falsifiable. Specific.",
      },
      {
        id: 'teas-feat-mobile',
        icon: 'mobile',
        headline: 'iOS, Android, web — synced',
        description:
          "70% of our students drill on phone between shifts and review rationales on laptop at night. Progress syncs in real time.",
      },
    ],
  },
  whyChoose: {
    headline: 'Why prepare for',
    headlineAccent: 'TEAS 7',
    headlineSuffix: 'with us?',
    subline:
      "Four reasons our +12-average-lift students said mattered most — outcomes, not feature lists.",
    benefits: [
      {
        id: 'teas-why-cutoff',
        icon: 'target',
        outcome: "Hit your target school's cutoff, not just 'pass'",
        explainer:
          "Top BSN programs want 80+. Our median student lifts 12 points in 6 weeks; 94% hit their target school's cutoff. The diagnostic shows you the exact gap to close.",
      },
      {
        id: 'teas-why-time',
        icon: 'clock',
        outcome: '6-week guided schedule, not 5-month marathon',
        explainer:
          "The adaptive planner pulls you toward your weakest section first. Most students sit TEAS confident in 6 focused weeks — strong students in 4.",
      },
      {
        id: 'teas-why-science',
        icon: 'brain',
        outcome: 'A&P that finally clicks',
        explainer:
          "TEAS 7 Science is the section that breaks the most candidates. Twenty hours of A&P video walk every body system; 80+ new clinical-reasoning items teach the 2024 blueprint update.",
      },
      {
        id: 'teas-why-guarantee',
        icon: 'shield',
        outcome: "Money back if you don't lift 10 points",
        explainer:
          "Take the diagnostic on day 1, sit your real exam within 90 days. If your composite doesn't lift 10+ points, we refund the full plan — and extend your access 90 days free.",
      },
    ],
  },
  howItWorks: {
    headline: 'Get started in',
    headlineAccent: '3 steps',
    subline:
      "From signup to your first TEAS practice question in under 60 seconds — no gated onboarding, no scheduling calls.",
    steps: [
      {
        id: 'teas-step-1',
        title: 'Take the section-level diagnostic',
        description:
          'Email + test date. 40 blueprint-weighted questions across all four TEAS sections. We score you against your target school’s cutoff in minutes.',
        meta: 'Takes 5 minutes · no credit card',
      },
      {
        id: 'teas-step-2',
        title: 'Get a 6-week guided plan',
        description:
          "Diagnostic results route you to a plan that closes your specific gap. Strong reader, weak in Science? The plan reflects it.",
        meta: 'Personalised plan in seconds',
      },
      {
        id: 'teas-step-3',
        title: 'Drill the right questions, daily',
        description:
          "Adaptive practice keeps pulling weak topics to the top. Mocks at week 3 and week 5 calibrate readiness. You sit the real TEAS knowing what you'll score.",
        meta: 'Median lift: +12 points',
      },
    ],
  },
  authorship: {
    headline: 'Who writes our',
    headlineAccent: 'TEAS questions?',
    subline:
      "Not a content farm. Not an AI generator. Every question is written by an educator who teaches pre-nursing students for a living and reviewed twice for blueprint fidelity.",
    stats: [
      { value: '8', label: 'pre-nursing educator authors' },
      { value: '4-step', label: 'review on every question' },
      { value: '2024', label: 'TEAS 7 blueprint, fully aligned' },
      { value: 'Quarterly', label: 'refresh — no stale items' },
    ],
  },
  testimonialsBlock: {
    eyebrow: 'TEAS 7 reviews · 4.9 ★ across 2,100+ ratings',
    headline: 'What our',
    headlineAccent: 'TEAS students',
    headlineSuffix: 'say',
    subline:
      "Real Testavia students. Real score lifts. Real BSN acceptances.",
    testimonials: [
      {
        id: 'teas-tst-1',
        name: 'Hannah O.',
        role: 'Pre-nursing, UTexas Austin',
        outcome: '64 → 87 in 6 weeks',
        rating: 5,
        quote:
          "A&P finally clicked. The TEAS Science videos rebuilt my foundation. UTexas Austin accepted me three weeks after my real exam.",
      },
      {
        id: 'teas-tst-2',
        name: 'Marcus T.',
        role: 'Pre-nursing, Cal State LA',
        outcome: '69 → 85 in 5 weeks',
        rating: 5,
        quote:
          "I needed an 80 minimum for Cal State LA. Came back from career-changing and hit 85. The 6-week plan kept me on schedule even working 30 hours/week.",
      },
      {
        id: 'teas-tst-3',
        name: 'Aaliyah R.',
        role: 'CNA → pre-nursing',
        outcome: '58 → 83 in 8 weeks',
        rating: 5,
        quote:
          "Working nights as a CNA. The mobile app turned every break into prep time. Drilled flashcards on bus, watched videos before bed. Hit 83 first try.",
      },
      {
        id: 'teas-tst-4',
        name: 'Priya M.',
        role: 'Retaker — pre-nursing',
        outcome: '71 → 86 second attempt',
        rating: 5,
        quote:
          "First TEAS was 71 — three points below my target. The private tutor caught that I was overthinking Math word problems. Second attempt, 86. In.",
      },
      {
        id: 'teas-tst-5',
        name: 'Devon S.',
        role: 'Pre-nursing, ABSN bound',
        outcome: '62 → 84 in 7 weeks',
        rating: 5,
        quote:
          "ABSN programs are brutal — most want 80+. The diagnostic showed me Reading was solid and Science was a disaster. The plan reflected exactly that.",
      },
      {
        id: 'teas-tst-6',
        name: 'Olu A.',
        role: 'Working pre-nursing',
        outcome: '67 → 82 in 6 weeks',
        rating: 5,
        quote:
          "Honestly thought I'd retake. Sat the real TEAS, hit 82 first try. The mocks felt harder than test day — exactly like everyone in the reviews said.",
      },
    ],
  },
  retakeCost: {
    eyebrow: 'Cost of failing',
    headline: 'What does a TEAS retake actually cost?',
    lead:
      "About $1,800 and six months. The retake fee is the smallest line — missing your school's admission cycle pushes everything by half a year, and CNA wages don't pause when you pause to re-prep.",
    items: [
      { id: 'teas-cost-fee', amount: '$115', label: '— ATI TEAS retake fee per attempt' },
      { id: 'teas-cost-wait', amount: '30 days', label: '— mandatory wait between attempts at most testing centers' },
      { id: 'teas-cost-cycle', amount: '6 months', label: '— typical delay to the next BSN admission window' },
      { id: 'teas-cost-wages', amount: '~$1,500/mo', label: '— pre-RN wages forfeited if you reduce shifts to retake' },
      { id: 'teas-cost-win', amount: 'Hit your school cutoff first try', label: 'and skip every line above', tone: 'success' },
    ],
  },
  passFeedEvents: [
    { name: 'Hannah', city: 'Austin, TX', outcome: 'accepted to UTexas Austin BSN with 87% TEAS', time: '2 min ago' },
    { name: 'Marcus', city: 'Los Angeles, CA', outcome: 'accepted to Cal State LA BSN with 85% TEAS', time: '11 min ago' },
    { name: 'Aaliyah', city: 'Atlanta, GA', outcome: 'TEAS lift +25 points in 8 weeks', time: '19 min ago' },
    { name: 'Devon', city: 'Phoenix, AZ', outcome: 'accepted to Grand Canyon ABSN with 84% TEAS', time: '27 min ago' },
  ],
  schoolCutoffs: {
    eyebrow: 'What score gets you where',
    headline: 'TEAS cutoffs at the schools',
    headlineAccent: 'students apply to most.',
    subline:
      "Recent-cycle composite cutoffs at 10 representative BSN and ABSN programs, ultra-competitive to safety. Numbers are illustrative — every program updates yearly and weights composite vs. section minimums differently. Tap a school for the recent cutoff context.",
    cutoffSuffix: '%',
    schools: [
      {
        id: 'teas-school-upenn',
        school: 'University of Pennsylvania',
        programLabel: 'ABSN',
        location: 'Philadelphia, PA',
        cutoff: 85,
        tier: 'ultra-competitive',
        note: 'Penn ABSN doesn’t publish a hard floor; admitted-class median composite has run ~85% for the last three cycles. Strong science section (A&P emphasis) helps.',
      },
      {
        id: 'teas-school-duke',
        school: 'Duke University',
        programLabel: 'ABSN',
        location: 'Durham, NC',
        cutoff: 85,
        tier: 'ultra-competitive',
        note: 'Duke ABSN scores composite holistically — recent admits cluster at 84–87% composite with no single section below 75%.',
      },
      {
        id: 'teas-school-vanderbilt',
        school: 'Vanderbilt University',
        programLabel: 'BSN',
        location: 'Nashville, TN',
        cutoff: 80,
        tier: 'reach',
        note: 'Vanderbilt prefers 80%+ composite. Science section is weighted heavily — Bio + A&P are the typical filters.',
      },
      {
        id: 'teas-school-utaustin',
        school: 'UT Austin',
        programLabel: 'BSN',
        location: 'Austin, TX',
        cutoff: 78,
        tier: 'target',
        note: 'UTexas Austin lists 70% minimum on paper; the practical admit median runs 78–82% composite. Most of our recent admits sat at 80%+.',
      },
      {
        id: 'teas-school-ucla',
        school: 'UCLA',
        programLabel: 'BSN',
        location: 'Los Angeles, CA',
        cutoff: 75,
        tier: 'target',
        note: 'UCLA caps composite weight at ~30% of the admission rubric — strong GPA + recommendations carry as much weight. A 75–80% composite is competitive.',
      },
      {
        id: 'teas-school-emory',
        school: 'Emory University',
        programLabel: 'BSN',
        location: 'Atlanta, GA',
        cutoff: 75,
        tier: 'target',
        note: 'Emory requires 75% composite AND 70% on each individual section. The section floor is what trips most candidates up — the Science section is usually the blocker.',
      },
      {
        id: 'teas-school-mercer',
        school: 'Mercer University',
        programLabel: 'ABSN',
        location: 'Atlanta, GA',
        cutoff: 70,
        tier: 'target',
        note: 'Mercer ABSN is a frequent destination for career-changers — composite around 70–78% is the typical admit window.',
      },
      {
        id: 'teas-school-calstate',
        school: 'Cal State LA',
        programLabel: 'BSN',
        location: 'Los Angeles, CA',
        cutoff: 65,
        tier: 'safety',
        note: 'Cal State LA publishes a 65% composite minimum. Strong CA-resident pool means an admitted student typically sits at 75%+ even where the published floor is lower.',
      },
      {
        id: 'teas-school-grandcanyon',
        school: 'Grand Canyon University',
        programLabel: 'ABSN',
        location: 'Phoenix, AZ',
        cutoff: 62,
        tier: 'safety',
        note: 'GCU ABSN has rolling admissions and a 62% composite minimum. Holistic review — TEAS is one signal among grades, prereqs, and a personal statement.',
      },
      {
        id: 'teas-school-chamberlain',
        school: 'Chamberlain University',
        programLabel: 'BSN',
        location: 'Multiple campuses',
        cutoff: 58,
        tier: 'safety',
        note: 'Chamberlain runs cohort-based BSN with the lowest published TEAS floor in this list. Pair with strong prereq GPA for the strongest application.',
      },
    ],
  },
};

const HESI_A2: Course = {
  id: 'course-hesi-a2',
  slug: 'hesi-a2',
  parentSlug: 'pre-nursing',
  title: 'HESI A2 Prep — All 8 Subjects + Score-Lift Guarantee | Testavia',
  metaDescription:
    'HESI A2 prep covering all 8 subjects with a +10 point score-lift guarantee. 1,000 questions, 30+ hours of video, mobile-first.',
  color: 'emerald',
  hero: {
    eyebrow: 'HESI A2 · Health Education Systems Admission',
    h1: 'Crush every HESI A2 subject.',
    h1Accent: 'Especially the science ones.',
    credibilitySubline:
      'All 8 subjects covered. Avg. lift: +11 points in 6 weeks. 92% reach their target.',
    primaryCta: { label: 'Take the free diagnostic', action: 'signup-modal' },
    secondaryCta: { label: 'See pricing', action: 'href', href: '#pricing' },
  },
  statsStrip: [
    { value: '1,000', label: 'HESI questions' },
    { value: '+11', label: 'Avg. score lift', emphasis: true },
    { value: '30+ hrs', label: 'Video library' },
    { value: '92%', label: 'Hit target' },
  ],
  socialProof: {
    boldNumber: { value: '2,200+', label: 'HESI A2 students' },
    passRate: { value: '92%', label: 'hit their school cutoff' },
    featuredQuote: {
      name: 'Marcus Thompson',
      credentials: 'HESI A2, 91%',
      title: 'Accepted to Mercer ABSN',
      quote: 'Bio was destroying me. The HESI Bio series rebuilt the foundation. 91% on test day.',
      photoSrc: STUDENT_PHOTOS[2],
    },
  },
  guarantee: {
    badgeText: 'HESI Score Lift Guarantee',
    headline: 'Score 10+ points higher on your HESI A2 — or your money back.',
    bullets: [
      'Diagnostic on day 1, real exam within 90 days.',
      "Don't lift 10 points? Full plan refund.",
      '90-day free extension if you choose to retake.',
    ],
  },
  pricingTiers: [
    {
      id: 'hesi-starter',
      name: 'HESI Starter',
      description: 'Question bank only. Self-directed.',
      features: ['1,000 HESI questions', 'Adaptive practice', 'Subject-level diagnostic', 'No video'],
      recommendedFor: 'Already comfortable with the science — just want practice.',
      prices: {
        '30': { sale: 29, original: 49 },
        '90': { sale: 49, original: 79 },
      },
      recommendedDuration: '90',
      cta: { label: 'Get Starter', action: 'signup-modal' },
    },
    {
      id: 'hesi-bundle',
      name: 'HESI Bundle',
      badge: 'Most Popular',
      description: 'Full subject coverage + video + score-lift guarantee.',
      features: [
        '1,000 HESI questions across all 8 subjects',
        '30+ hours of video',
        '6-week guided schedule',
        'Two full-length mocks',
        '+10 pt score-lift guarantee',
      ],
      recommendedFor: 'Most students — full prep with safety net.',
      prices: {
        '30': { sale: 49, original: 79 },
        '90': { sale: 89, original: 129 },
        '180': { sale: 119, original: 169 },
      },
      recommendedDuration: '90',
      cta: { label: 'Start the Bundle', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation'],
    },
    {
      id: 'hesi-private',
      name: 'HESI + Private Tutor',
      description: 'Bundle plus 1-on-1 sessions for weak subjects.',
      features: ['Everything in HESI Bundle', 'Four 60-min sessions', 'Custom weak-topic plan', 'Priority support'],
      recommendedFor: 'Retakers + students with one weak subject (Bio, Chem, A&P).',
      prices: {
        '90': { sale: 249, original: 369 },
      },
      recommendedDuration: '90',
      cta: { label: 'Add tutoring', action: 'signup-modal' },
    },
  ],
  comparisonRows: [
    {
      id: 'hesi-cmp-subjects',
      label: 'Subjects covered',
      cells: [
        { tierId: 'hesi-starter', value: 'All 8' },
        { tierId: 'hesi-bundle', value: 'All 8 + video' },
        { tierId: 'hesi-private', value: 'All 8 + tutor' },
      ],
    },
    {
      id: 'hesi-cmp-video',
      label: 'Video library',
      cells: [
        { tierId: 'hesi-starter', value: '—' },
        { tierId: 'hesi-bundle', value: '30+ hours' },
        { tierId: 'hesi-private', value: '30+ hours' },
      ],
    },
    {
      id: 'hesi-cmp-tutor',
      label: '1-on-1 tutoring',
      cells: [
        { tierId: 'hesi-starter', value: '—' },
        { tierId: 'hesi-bundle', value: '—' },
        { tierId: 'hesi-private', value: '4 × 60 min' },
      ],
    },
    {
      id: 'hesi-cmp-guarantee',
      label: 'Score-lift guarantee',
      cells: [
        { tierId: 'hesi-starter', value: '—' },
        { tierId: 'hesi-bundle', value: '+10 pts' },
        { tierId: 'hesi-private', value: '+10 pts' },
      ],
    },
    {
      id: 'hesi-cmp-rec',
      label: 'Recommended for',
      cells: [
        { tierId: 'hesi-starter', value: 'Strong self-starters' },
        { tierId: 'hesi-bundle', value: 'Most students' },
        { tierId: 'hesi-private', value: 'Retakers / weak subject' },
      ],
    },
  ],
  faq: baseFaq('hesi-a2', [
    { q: 'What subjects does HESI A2 cover?', a: 'Eight subjects: Math, Reading Comprehension, Vocabulary & General Knowledge, Grammar, Biology, Chemistry, Anatomy & Physiology, and Physics. Most schools require 5–7 of these — check your specific program.' },
    { q: 'How long is HESI A2?', a: 'About 4 hours total if you sit all 8 subjects. Most schools require subset.' },
    { q: 'What HESI A2 score do I need?', a: 'Most schools want 75% in each section. Top programs want 85%+. Our students average 84%.' },
    { q: 'Can I retake HESI A2?', a: 'Yes — typically twice per year, but check your program. There’s a 60-day mandatory wait between attempts at most testing centers.' },
    { q: 'Is your A&P content medical-school level?', a: 'No — strictly the HESI A2 blueprint. About 20 hours of A&P video covering exactly what shows up on the exam.' },
    { q: 'My school requires the Critical Thinking subtest. Do you cover that?', a: "Yes — it's bundled into the Reading Comprehension videos plus a separate 4-hour module." },
    { q: 'Can I prep on mobile?', a: 'Yes. iOS + Android apps. Sync with web dashboard.' },
    { q: 'How long does access last?', a: '30, 90, or 180 days. 90-day is most popular.' },
    { q: 'Are the questions actual HESI questions?', a: "No — those are owned by Elsevier. Our questions are written from the actual blueprint by Testavia educators and match difficulty and format." },
    { q: 'Do you have a HESI Exit Exam product?', a: "Yes — that's a separate product for nursing students preparing for the HESI Exit (different from the A2). See our Nursing School page." },
    { q: 'What if I fail my real HESI?', a: "If your real-exam composite is at least 10 points above your diagnostic, the guarantee applies — full refund + free 90-day extension." },
  ]),
  instructors: baseInstructors('hesi-a2', [
    {
      name: 'Daniel Park',
      credentials: 'MA Education, BSN',
      specialty: 'HESI A2 — Reading & Grammar',
      photoSrc: STUDENT_PHOTOS[3],
      bio: 'Built the HESI A2 video library from scratch in 2024. 6 years teaching pre-nursing prep.',
    },
    {
      name: 'Dr. Ana Velasquez',
      credentials: 'PhD Biology',
      specialty: 'HESI A2 — Bio, Chem, A&P',
      photoSrc: STUDENT_PHOTOS[0],
      bio: 'Former university lecturer. Teaches the science triad with clinical context.',
    },
  ]),
  caseStudies: baseCaseStudies('hesi-a2', [
    { studentName: 'Marcus T.', beforeScore: '71% HESI', afterScore: '91% HESI', weeks: 5, quote: 'Bio went from 58 to 92. Got into Mercer ABSN.', photoSrc: STUDENT_PHOTOS[2] },
    { studentName: 'Sade M.', beforeScore: '74% HESI', afterScore: '88% HESI', weeks: 4, quote: 'Tight timeline. The 4-week plan got me there.', photoSrc: STUDENT_PHOTOS[1] },
    { studentName: 'Jordan K.', beforeScore: '63% HESI', afterScore: '82% HESI', weeks: 7, quote: 'Worked full-time. Mobile app made it possible.', photoSrc: STUDENT_PHOTOS[3] },
  ]),
  relatedCourses: [
    { slug: 'pre-nursing', title: 'Pre-Nursing Hub', blurb: 'Not sure if you need TEAS or HESI? Start here.' },
    { slug: 'teas-7', title: 'TEAS 7', blurb: 'For schools that require TEAS instead.' },
  ],
  exitIntent: SHARED_EXIT_INTENT,
  whoFor: {
    eyebrow: 'Who is this for?',
    headline: 'Is HESI A2 prep right',
    headlineAccent: 'for me?',
    subline:
      "Three common candidate profiles. HESI A2 spans 8 subjects — the plan you need depends on which ones got you here.",
    personas: [
      {
        id: 'hesi-persona-first-time',
        icon: 'graduate',
        headline: 'First-time HESI taker',
        description:
          "Prereqs done, nursing-school application opens soon. You want every subject covered — especially the science triad (Bio, Chem, A&P) most schools weight heaviest.",
        recommendedTierId: 'hesi-bundle',
        recommendedLabel: 'Best fit: HESI Bundle',
      },
      {
        id: 'hesi-persona-weak-subject',
        icon: 'repeat',
        headline: 'Strong overall, one weak subject',
        description:
          "You're solid on most subjects but one — usually Chemistry or A&P — is dragging your composite below the cutoff. You need 1-on-1 help on that subject, not a generic plan.",
        recommendedTierId: 'hesi-private',
        recommendedLabel: 'Best fit: HESI + Private Tutor',
      },
      {
        id: 'hesi-persona-working',
        icon: 'briefcase',
        headline: 'Working full-time on prereqs',
        description:
          "Long shifts plus chemistry homework plus HESI. You need mobile-first practice you can do between patients and a 6-week schedule that respects your real calendar.",
        recommendedTierId: 'hesi-bundle',
        recommendedLabel: 'Best fit: HESI Bundle',
      },
    ],
  },
  featureGrid: {
    eyebrow: 'Everything in the program',
    headline: 'All 8 HESI subjects.',
    headlineAccent: 'One price.',
    subline:
      "Math, Reading, Vocab, Grammar, Biology, Chemistry, A&P, and Physics — every subject your school might require. No upsells, no per-subject pricing.",
    features: [
      {
        id: 'hesi-feat-qbank',
        icon: 'qbank',
        headline: '1,000 HESI-blueprint questions',
        description:
          "Every subject covered. Adaptive practice keeps pulling weak topics to the top. Custom assessments let you drill one subject at a time.",
      },
      {
        id: 'hesi-feat-video',
        icon: 'video',
        headline: '30+ hours of subject video',
        description:
          "20 hours of A&P alone — the section that breaks the most candidates. Bio and Chem rebuilt from the ground up by a former university lecturer.",
      },
      {
        id: 'hesi-feat-mocks',
        icon: 'simulator',
        headline: 'Two full-length mock HESI',
        description:
          "Timed, all 8 subjects, real format. The mocks felt harder than test day — exactly the calibration you need.",
      },
      {
        id: 'hesi-feat-diagnostic',
        icon: 'assessment',
        headline: 'Subject-level diagnostic',
        description:
          "Day-1 diagnostic shows you which of the 8 subjects need work and which are already past your school's cutoff. Seeds the score-lift guarantee.",
      },
      {
        id: 'hesi-feat-guarantee',
        icon: 'guarantee',
        headline: '+10 point score-lift guarantee',
        description:
          "Real-exam composite at least 10 points above your diagnostic? Guarantee redeemed. Below? Full refund plus 90 days free to retake.",
      },
      {
        id: 'hesi-feat-mobile',
        icon: 'mobile',
        headline: 'iOS, Android, web — synced',
        description:
          "Drill between shifts on phone, watch A&P video on laptop at night. Progress syncs in real time across devices.",
      },
    ],
  },
  whyChoose: {
    headline: 'Why prepare for',
    headlineAccent: 'HESI A2',
    headlineSuffix: 'with us?',
    subline:
      "Four reasons our +11-average-lift students said mattered most — especially on the science triad most providers gloss over.",
    benefits: [
      {
        id: 'hesi-why-science',
        icon: 'brain',
        outcome: 'The science triad, actually taught',
        explainer:
          "Bio, Chem, and A&P are 60% of the HESI weight at most schools. We have a former university Biology lecturer teaching the triad with clinical context — not slide-deck reruns.",
      },
      {
        id: 'hesi-why-all-eight',
        icon: 'target',
        outcome: 'Every subject your school requires',
        explainer:
          "Schools require different subsets — some want Critical Thinking, some want Physics, most want Math + the science triad. We cover all 8 so you don't have to pay twice.",
      },
      {
        id: 'hesi-why-time',
        icon: 'clock',
        outcome: 'Pass in 6 weeks, not 6 months',
        explainer:
          "Adaptive planner prioritizes your weakest subjects first. Most students sit HESI confident in 6 focused weeks; strong students 4. Median lift: +11 points.",
      },
      {
        id: 'hesi-why-guarantee',
        icon: 'shield',
        outcome: "Money back if you don't lift 10 points",
        explainer:
          "Diagnostic on day 1, real exam within 90 days. If composite doesn't lift 10+ points, full refund of the plan, plus 90 days of free access to retake.",
      },
    ],
  },
  howItWorks: {
    headline: 'Get started in',
    headlineAccent: '3 steps',
    subline:
      "From signup to your first HESI practice question in under 60 seconds — no gated onboarding, no scheduling calls.",
    steps: [
      {
        id: 'hesi-step-1',
        title: 'Take the subject-level diagnostic',
        description:
          'Email + test date. 80 blueprint-weighted questions across all 8 HESI subjects. We score you by subject in minutes.',
        meta: 'Takes 8 minutes · no credit card',
      },
      {
        id: 'hesi-step-2',
        title: 'Get a plan that targets weak subjects',
        description:
          "Your subject-level diagnostic routes you to a 6-week plan. Weak in Chem? Plan front-loads Chem. Solid except A&P? Plan focuses there.",
        meta: 'Personalised plan in seconds',
      },
      {
        id: 'hesi-step-3',
        title: 'Drill the right questions, daily',
        description:
          "Adaptive practice keeps pulling weak topics first. A&P video on phone between shifts. Mocks at week 3 and week 5 confirm readiness.",
        meta: 'Median lift: +11 points',
      },
    ],
  },
  authorship: {
    headline: 'Who writes our',
    headlineAccent: 'HESI questions?',
    subline:
      "Not a content farm. Not an AI generator. Every question is written from the actual HESI A2 blueprint by educators who teach pre-nursing science for a living.",
    stats: [
      { value: '6', label: 'pre-nursing educator authors' },
      { value: '4-step', label: 'review on every question' },
      { value: '8 of 8', label: 'HESI A2 subjects covered' },
      { value: 'Quarterly', label: 'refresh — no stale items' },
    ],
  },
  testimonialsBlock: {
    eyebrow: 'HESI A2 reviews · 4.9 ★ across 1,400+ ratings',
    headline: 'What our',
    headlineAccent: 'HESI students',
    headlineSuffix: 'say',
    subline:
      "Real Testavia students. Real composite lifts. Real ABSN acceptances.",
    testimonials: [
      {
        id: 'hesi-tst-1',
        name: 'Marcus T.',
        role: 'Pre-nursing, Mercer ABSN',
        outcome: '71 → 91 in 5 weeks',
        rating: 5,
        quote:
          "Bio went from 58 to 92. The HESI Bio series rebuilt the foundation I'd lost in undergrad. Mercer ABSN accepted me with a 91 composite.",
      },
      {
        id: 'hesi-tst-2',
        name: 'Sade M.',
        role: 'Pre-nursing, ABSN bound',
        outcome: '74 → 88 in 4 weeks',
        rating: 5,
        quote:
          "Tight timeline — four weeks. The 4-week plan compressed everything but didn't skip anything. A&P video saved me, and the mocks calibrated my pacing.",
      },
      {
        id: 'hesi-tst-3',
        name: 'Jordan K.',
        role: 'Working pre-nursing',
        outcome: '63 → 82 in 7 weeks',
        rating: 5,
        quote:
          "Worked 40 hours/week through prep. The mobile app made it possible — drilled questions during lunches, watched A&P video before bed. Hit 82 first try.",
      },
      {
        id: 'hesi-tst-4',
        name: 'Aisha B.',
        role: 'Retaker — pre-nursing',
        outcome: '69 → 86 second attempt',
        rating: 5,
        quote:
          "First HESI was 69 — six points below my school's cutoff. The private tutor diagnosed Chem as my weak link. Second attempt I hit 86 and got the spot.",
      },
      {
        id: 'hesi-tst-5',
        name: 'Devon R.',
        role: 'CNA → pre-nursing',
        outcome: '67 → 83 in 6 weeks',
        rating: 5,
        quote:
          "Twelve-hour CNA shifts plus HESI prep. The mobile-first approach kept me on schedule. The A&P content was the difference — clinical context, not just slides.",
      },
      {
        id: 'hesi-tst-6',
        name: 'Priya N.',
        role: 'IEN, pre-nursing US license',
        outcome: '72 → 89 in 6 weeks',
        rating: 5,
        quote:
          "Trained in Mumbai, now applying to US BSN bridges. Math and English came easy; A&P framed for US clinical scope was new. The video lectures bridged it perfectly.",
      },
    ],
  },
  retakeCost: {
    eyebrow: 'Cost of failing',
    headline: 'What does a HESI retake actually cost?',
    lead:
      "About $2,100 and six months. The retake fee is the smallest line — missing your school's admission cycle pushes everything by half a year, and most candidates can't afford to pause work to re-prep.",
    items: [
      { id: 'hesi-cost-fee', amount: '$135', label: '— Elsevier HESI A2 retake fee per attempt' },
      { id: 'hesi-cost-wait', amount: '60 days', label: '— mandatory wait between attempts at most testing centers' },
      { id: 'hesi-cost-cycle', amount: '6 months', label: '— typical delay to the next nursing-school cycle' },
      { id: 'hesi-cost-wages', amount: '~$1,500/mo', label: '— pre-RN wages forfeited if you reduce shifts to retake' },
      { id: 'hesi-cost-win', amount: 'Hit your cutoff first try', label: 'and skip every line above', tone: 'success' },
    ],
  },
  passFeedEvents: [
    { name: 'Marcus', city: 'Atlanta, GA', outcome: 'accepted to Mercer ABSN with 91% HESI', time: '4 min ago' },
    { name: 'Sade', city: 'Tampa, FL', outcome: 'HESI lift +14 points in 4 weeks', time: '13 min ago' },
    { name: 'Aisha', city: 'Cleveland, OH', outcome: 'accepted to Cleveland State ABSN with 86% HESI', time: '22 min ago' },
    { name: 'Devon', city: 'Phoenix, AZ', outcome: 'CNA → pre-nursing, 83% HESI first try', time: '31 min ago' },
  ],
  subjectMatrix: {
    eyebrow: 'All 8 HESI A2 subjects',
    headline: 'The full',
    headlineAccent: 'subject map.',
    headlineSuffix: 'Tap one — see what’s tested, how we cover it.',
    subline:
      "HESI A2 spans 8 subjects. Your nursing school requires some subset — usually Math, Reading, Vocab, Grammar, Bio, Chem, and A&P. Physics is required by a smaller set of programs. Below: what each subject actually tests, how many questions you'll see, and how much video we ship for it.",
    subjects: [
      {
        id: 'hesi-subj-math',
        icon: 'math',
        name: 'Math',
        meta: '50 items · ~50 min',
        tested:
          "Fractions, decimals, ratios, proportions, percentages, basic algebra, military-time conversions, dimensional analysis, and unit conversion — the math you'll use at the bedside and that prereqs assume you remember. Our Math video series rebuilds from fractions through algebra.",
        questionCount: '180 questions',
        videoHours: '5.5 hours',
        schoolNote: 'Required by ~99% of HESI-using nursing programs.',
      },
      {
        id: 'hesi-subj-reading',
        icon: 'reading',
        name: 'Reading Comprehension',
        meta: '47 items · ~60 min',
        tested:
          "Identify main idea and supporting details, distinguish fact from opinion, draw inferences from technical and narrative passages, identify the writer's purpose, and read a passage for clinical relevance. Passages skew toward health/healthcare contexts.",
        questionCount: '140 questions',
        videoHours: '3 hours',
        schoolNote: 'Required by ~99% of HESI-using programs.',
      },
      {
        id: 'hesi-subj-vocab',
        icon: 'vocab',
        name: 'Vocab & General Knowledge',
        meta: '50 items · ~50 min',
        tested:
          "General academic vocabulary plus 50–60 high-yield medical terms (prefixes, suffixes, roots like cardio-, -itis, hyper-, -ectomy). Heavy emphasis on identifying word meaning from context — not rote definitions.",
        questionCount: '110 questions',
        videoHours: '2 hours',
        schoolNote: 'Required by ~95% of HESI-using programs.',
      },
      {
        id: 'hesi-subj-grammar',
        icon: 'grammar',
        name: 'Grammar',
        meta: '50 items · ~50 min',
        tested:
          "Identify correct sentence structure, subject-verb agreement, pronoun reference, parallelism, modifier placement, common usage errors, and punctuation in academic prose. Item style mirrors what you'll see on standardized tests.",
        questionCount: '120 questions',
        videoHours: '2.5 hours',
        schoolNote: 'Required by ~95% of HESI-using programs.',
      },
      {
        id: 'hesi-subj-biology',
        icon: 'biology',
        name: 'Biology',
        meta: '30 items · ~25 min',
        tested:
          "Cell biology and the cell cycle, basic genetics (DNA, RNA, inheritance patterns), photosynthesis and cellular respiration, classification of organisms, and homeostasis. Less depth than university Biology — more breadth across foundational concepts.",
        questionCount: '110 questions',
        videoHours: '4 hours',
        schoolNote: 'Part of the "science triad" weighted heaviest by most BSN/ABSN programs.',
      },
      {
        id: 'hesi-subj-chemistry',
        icon: 'chemistry',
        name: 'Chemistry',
        meta: '30 items · ~25 min',
        tested:
          "Atomic structure and the periodic table, chemical bonding (ionic vs covalent), basic stoichiometry, acids/bases/pH, balancing reactions, and properties of solutions. Calculator-friendly format.",
        questionCount: '100 questions',
        videoHours: '4 hours',
        schoolNote: 'Heavily weighted by science-focused BSN programs — Mercer, Emory, UT Austin.',
      },
      {
        id: 'hesi-subj-anatomy',
        icon: 'anatomy',
        name: 'Anatomy & Physiology',
        meta: '30 items · ~25 min',
        tested:
          "Twelve body systems — skeletal, muscular, cardiovascular, respiratory, nervous, endocrine, digestive, urinary, reproductive, integumentary, lymphatic, sensory — at the depth that matches the HESI blueprint. The single most consequential subject for HESI score.",
        questionCount: '180 questions',
        videoHours: '12 hours',
        schoolNote: 'The science most candidates fear most. Twenty hours of video alone goes into A&P + body-system walkthroughs.',
      },
      {
        id: 'hesi-subj-physics',
        icon: 'physics',
        name: 'Physics',
        meta: '25 items · ~50 min',
        tested:
          "Basic mechanics — friction, momentum, acceleration — plus simple electrical concepts (current, resistance) and a small amount of optics. Concept-led, not heavy calculation.",
        questionCount: '60 questions',
        videoHours: '2 hours',
        schoolNote: 'Required by a smaller subset of programs — check your school. Skip the Physics module if yours doesn’t.',
      },
    ],
  },
};

const NURSING_SCHOOL: Course = {
  id: 'course-nursing-school',
  slug: 'nursing-school',
  parentSlug: null,
  title: 'Nursing School Prep — Subject by Subject | Testavia',
  metaDescription:
    'Your subject-by-subject companion for every term of nursing school. Pharmacology, Med-Surg, Mental Health, OB, Peds — built around the curriculum your professors actually use.',
  color: 'cyan',
  hero: {
    eyebrow: 'Nursing School · Subject Mastery',
    h1: 'Pass every nursing school class.',
    h1Accent: 'Fall in love with the work.',
    credibilitySubline:
      'Used by 22,000+ nursing students across 380 programs. Average GPA lift: 0.6 in one term.',
    primaryCta: { label: 'Start free this week', action: 'signup-modal' },
    secondaryCta: { label: 'See the curriculum', action: 'href', href: '#curriculum' },
  },
  statsStrip: [
    { value: '22,000+', label: 'Nursing students' },
    { value: '5,100+', label: 'Subject questions' },
    { value: '190+ hrs', label: 'Video library' },
    { value: '+0.6', label: 'GPA lift / term', emphasis: true },
  ],
  socialProof: {
    boldNumber: { value: '22,000+', label: 'nursing students using Testavia in school' },
    passRate: { value: '94%', label: 'pass their hardest class on the first try' },
    featuredQuote: {
      name: 'Reagan Ali',
      credentials: 'Junior, ABSN',
      title: 'Pharmacology, Med-Surg I, Mental Health — all A’s',
      quote: 'Pharm clicked when I started using Testavia videos before lecture. Came in already knowing the drug classes — class became the review, not the cram.',
      photoSrc: STUDENT_PHOTOS[2],
    },
  },
  guarantee: {
    badgeText: 'GPA Lift Guarantee',
    headline: 'Lift your subject grade by a full letter — or get a free term extension.',
    bullets: [
      'Use the recommended subject schedule for the full term.',
      "Don't lift a letter grade? We extend your access free for the next term.",
      'Plus a 1-on-1 study-strategy session with a senior educator.',
    ],
  },
  pricingTiers: [
    {
      id: 'ns-single-subject',
      name: 'Single Subject',
      description: 'One subject (e.g., Pharm or Med-Surg) for the term.',
      features: ['One subject access', 'All videos + practice', '90-day access', 'Mobile + web'],
      recommendedFor: 'Targeting one course you’re struggling with.',
      prices: {
        '90': { sale: 29, original: 49 },
      },
      recommendedDuration: '90',
      cta: { label: 'Pick a subject', action: 'signup-modal' },
    },
    {
      id: 'ns-term-pass',
      name: 'Term Pass',
      badge: 'Most Popular',
      description: 'Every subject for one full term.',
      features: ['All 16 subjects', '5,100+ questions', '190+ hours of video', 'Term study planner', 'Clinical scenarios'],
      recommendedFor: 'Most students — covers your whole semester.',
      prices: {
        '90': { sale: 89, original: 149 },
        '180': { sale: 129, original: 219 },
      },
      recommendedDuration: '180',
      cta: { label: 'Start Term Pass', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation'],
    },
    {
      id: 'ns-full-program',
      name: 'Full Program',
      badge: 'Best Value',
      description: 'Every subject + bridge into NCLEX prep at graduation.',
      features: [
        'Everything in Term Pass',
        'Up to 24 months access',
        'Auto-upgrade into NCLEX-RN at graduation (no extra cost)',
        '6 GPA-lift coaching sessions',
        'Clinical case study library (200+)',
      ],
      recommendedFor: 'Students starting school — best long-term ROI.',
      prices: {
        '180': { sale: 199, original: 329 },
      },
      recommendedDuration: '180',
      cta: { label: 'Start Full Program', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation', 'as-seen-in'],
    },
  ],
  comparisonRows: [
    {
      id: 'ns-cmp-subjects',
      label: 'Subjects',
      cells: [
        { tierId: 'ns-single-subject', value: '1 subject' },
        { tierId: 'ns-term-pass', value: 'All 16' },
        { tierId: 'ns-full-program', value: 'All 16 + NCLEX' },
      ],
    },
    {
      id: 'ns-cmp-video',
      label: 'Video library',
      cells: [
        { tierId: 'ns-single-subject', value: 'Subject only' },
        { tierId: 'ns-term-pass', value: '190+ hours' },
        { tierId: 'ns-full-program', value: '190+ hrs + NCLEX 110+' },
      ],
    },
    {
      id: 'ns-cmp-cases',
      label: 'Clinical case studies',
      cells: [
        { tierId: 'ns-single-subject', value: 'Subject scope' },
        { tierId: 'ns-term-pass', value: '120+ cases' },
        { tierId: 'ns-full-program', value: '200+ cases' },
      ],
    },
    {
      id: 'ns-cmp-coaching',
      label: 'Coaching sessions',
      cells: [
        { tierId: 'ns-single-subject', value: '—' },
        { tierId: 'ns-term-pass', value: '1 session' },
        { tierId: 'ns-full-program', value: '6 sessions' },
      ],
    },
    {
      id: 'ns-cmp-rec',
      label: 'Recommended for',
      cells: [
        { tierId: 'ns-single-subject', value: 'Single weak class' },
        { tierId: 'ns-term-pass', value: 'Most students' },
        { tierId: 'ns-full-program', value: 'New first-years' },
      ],
    },
  ],
  faq: baseFaq('nursing-school', [
    { q: 'How is this different from class lectures?', a: "It's a layer underneath — concise videos that pre-load the concept before lecture, plus practice questions that drill it after. Most students use it before AND after class to lock retention." },
    { q: 'Does it cover every subject in my BSN/ABSN program?', a: 'Yes — the 16 subjects cover prerequisite, intro, core, and transition-to-practice areas. If your program uses a textbook we don’t cover, email us and we’ll align content.' },
    { q: 'Will this help with clinical skills?', a: "Yes. The Clinical Skills module covers head-to-toe assessment, dosage calc, lab values, and ABG interpretation — the things you'll be tested on for check-offs." },
    { q: "I'm in an ABSN program. Is the content fast enough?", a: "Yes. Most ABSN students use the bundled Term Pass and complete subject content in 6–8 weeks per semester. The platform speed-tracks you based on your timeline." },
    { q: 'Does it bridge to NCLEX prep?', a: 'The Full Program plan auto-upgrades into NCLEX-RN prep on the date your school issues your transcript. Term Pass students can upgrade for $79 at graduation.' },
    { q: 'How does the GPA-lift guarantee work?', a: 'Use the recommended schedule for a full term and submit grades. If you didn’t lift a letter grade, we extend access for the next term free + give you a 1-on-1 strategy session.' },
    { q: 'Can my program use it for a cohort?', a: 'Yes — institutional pricing for groups of 10+. Email schools@testavia.com.' },
    { q: 'Is the content updated for current evidence-based practice?', a: 'All content is reviewed by clinical educators every 12 months. Major updates (new pharmacology guidelines, NGN logic shifts) drop quarterly.' },
    { q: 'What about the HESI Exit Exam?', a: "Term Pass + Full Program include HESI Exit prep questions — about 600 of them — plus a dedicated Exit Mock." },
    { q: 'Can I download videos?', a: 'No download — but offline mode caches videos for the next 7 days when you’re online once.' },
    { q: "What if I'm an LPN bridging to RN?", a: 'Same content stack with a focused bridge plan that skips what you already know. Email support@testavia.com to enable bridge mode.' },
  ]),
  instructors: baseInstructors('nursing-school', [
    { name: 'Dr. Imani Carter', credentials: 'DNP, RN, CNE', specialty: 'Pharmacology + Med-Surg', photoSrc: STUDENT_PHOTOS[1], bio: '12 years teaching ADN + BSN students. Pharmacology coordinator at Testavia.' },
    { name: 'Sam Liu', credentials: 'MSN, RN-OB', specialty: 'Maternal & Reproductive', photoSrc: STUDENT_PHOTOS[2], bio: 'L&D nurse-turned-educator. Teaches maternal health with full clinical scenarios.' },
    { name: 'Dr. Robert Beale', credentials: 'PhD, RN', specialty: 'Mental Health + Geriatrics', photoSrc: STUDENT_PHOTOS[3], bio: 'Psychiatric NP educator. Builds the mental-health and geriatrics curriculum.' },
  ]),
  caseStudies: baseCaseStudies('nursing-school', [
    { studentName: 'Reagan A.', beforeScore: 'Pharm: C+', afterScore: 'Pharm: A', weeks: 14, quote: 'Pre-watching videos before lecture saved my GPA.', photoSrc: STUDENT_PHOTOS[2] },
    { studentName: 'Devon B.', beforeScore: 'Med-Surg I: D', afterScore: 'Med-Surg I: B+', weeks: 16, quote: 'Was about to drop. Term Pass kept me in.', photoSrc: STUDENT_PHOTOS[3] },
    { studentName: 'Lila R.', beforeScore: 'OB: failed', afterScore: 'OB: A-', weeks: 12, quote: 'Sam Liu is the reason I passed maternal. Best instructor I’ve had.', photoSrc: STUDENT_PHOTOS[0] },
  ]),
  relatedCourses: [
    { slug: 'pre-nursing', title: 'Pre-Nursing', blurb: 'Still applying? Start with TEAS or HESI prep.' },
    { slug: 'nclex-rn', title: 'NCLEX-RN', blurb: 'Graduating soon? Auto-upgrade with Full Program.' },
  ],
  exitIntent: SHARED_EXIT_INTENT,
  curriculum: [
    {
      group: 'prerequisites',
      title: 'Prerequisites',
      description: 'Foundation courses you took before nursing school proper.',
      modules: [
        { id: 'm-ns-101', name: 'Nursing School 101', slug: 'nursing-school-101', price: 19, videoCount: 34 },
        { id: 'm-anatomy', name: 'Anatomy & Physiology', slug: 'anatomy-physiology', price: 29, outcomeProof: 'Avg. +18% on first A&P midterm.', videoCount: 77, questionCount: 340 },
        { id: 'm-growth', name: 'Growth & Development', slug: 'growth-development', price: 19, videoCount: 27, questionCount: 145 },
        { id: 'm-nutrition', name: 'Nutrition', slug: 'nutrition', price: 19, videoCount: 26, questionCount: 145 },
      ],
      bundlePrice: 69,
      bundleSavings: 17,
    },
    {
      group: 'introductory',
      title: 'Introductory',
      description: 'First-semester nursing core.',
      modules: [
        { id: 'm-fluids', name: 'Fluids & Electrolytes', slug: 'fluids-electrolytes', price: 29, videoCount: 23, questionCount: 144 },
        { id: 'm-fund', name: 'Fundamentals', slug: 'fundamentals', price: 29, outcomeProof: 'Avg. +0.7 GPA in Fundamentals.', videoCount: 64, questionCount: 403 },
        { id: 'm-assess', name: 'Health Assessment', slug: 'health-assessment', price: 29, videoCount: 62, questionCount: 437 },
        { id: 'm-pharm', name: 'Pharmacology', slug: 'pharmacology', price: 39, outcomeProof: 'Avg. +1.0 letter grade in Pharm.', videoCount: 61, questionCount: 492 },
      ],
      bundlePrice: 99,
      bundleSavings: 27,
    },
    {
      group: 'core',
      title: 'Core',
      description: 'The heart of your nursing degree.',
      modules: [
        { id: 'm-medsurg-1', name: 'Adult Health I (Med-Surg)', slug: 'med-surg-1', price: 39, videoCount: 78, questionCount: 335 },
        { id: 'm-mental', name: 'Mental Health', slug: 'mental-health', price: 29, videoCount: 41, questionCount: 257 },
        { id: 'm-mat', name: 'Maternal & Reproductive', slug: 'maternal-reproductive', price: 29, videoCount: 58, questionCount: 361 },
        { id: 'm-peds', name: 'Pediatrics', slug: 'pediatrics', price: 29, videoCount: 169, questionCount: 546 },
        { id: 'm-comm', name: 'Community & Public Health', slug: 'community-public-health', price: 29, videoCount: 68, questionCount: 383 },
        { id: 'm-geri', name: 'Geriatrics', slug: 'geriatrics', price: 29, videoCount: 50, questionCount: 349 },
        { id: 'm-medsurg-2', name: 'Adult Health II (Critical Care)', slug: 'med-surg-2', price: 39, videoCount: 130, questionCount: 424 },
      ],
      bundlePrice: 169,
      bundleSavings: 54,
    },
    {
      group: 'transition',
      title: 'Transition to Practice',
      description: 'The skills you need for clinicals and your first nursing job.',
      modules: [
        { id: 'm-dosage', name: 'Dosage Calculation', slug: 'dosage-calc', price: 19, videoCount: 25, questionCount: 134 },
        { id: 'm-labs', name: 'Lab Values + ABGs', slug: 'lab-values-abgs', price: 29, videoCount: 38, questionCount: 155 },
        { id: 'm-ecg', name: 'ECG Interpretation', slug: 'ecg-interpretation', price: 29, videoCount: 32, questionCount: 92 },
        { id: 'm-skills', name: 'Clinical Skills', slug: 'clinical-skills', price: 29, videoCount: 204 },
        { id: 'm-leader', name: 'Leadership & Management', slug: 'leadership', price: 29, videoCount: 28, questionCount: 39 },
      ],
      bundlePrice: 99,
      bundleSavings: 36,
    },
  ],
  whoFor: {
    eyebrow: 'Who is this for?',
    headline: 'Where are you right now',
    headlineAccent: 'in nursing school?',
    subline:
      "Three common student profiles. Your plan depends less on what year you're in and more on the gap between what your professor expects and what you walked in knowing.",
    personas: [
      {
        id: 'ns-persona-first-year',
        icon: 'graduate',
        headline: 'First-year, first semester',
        description:
          "Just started nursing school proper. Pharm and Med-Surg I are looming. You want to walk into lectures already knowing the concepts so class becomes review, not your first exposure.",
        recommendedTierId: 'ns-full-program',
        recommendedLabel: 'Best fit: Full Program',
      },
      {
        id: 'ns-persona-struggling',
        icon: 'repeat',
        headline: 'Failing or repeating a class',
        description:
          "Got a D or below in Med-Surg, Pharm, or another core. Program lets you retake once — you can't afford to fail twice. You need targeted help on the one class that broke you.",
        recommendedTierId: 'ns-single-subject',
        recommendedLabel: 'Best fit: Single Subject',
      },
      {
        id: 'ns-persona-absn',
        icon: 'clock',
        headline: 'ABSN, accelerated track',
        description:
          "Twelve months to complete what others do in two years. Sleep is optional, GPA isn't. You need pre-lecture video the day before class plus practice questions the day after — every weekday.",
        recommendedTierId: 'ns-term-pass',
        recommendedLabel: 'Best fit: Term Pass',
      },
    ],
  },
  featureGrid: {
    eyebrow: 'Everything in the platform',
    headline: 'Every nursing-school class.',
    headlineAccent: 'One subscription.',
    subline:
      "5,100+ questions, 190+ hours of video, clinical scenarios, dosage-calc drills, HESI Exit prep, and a term planner — across every nursing-school subject your professor will assign.",
    features: [
      {
        id: 'ns-feat-qbank',
        icon: 'qbank',
        headline: '5,100+ subject questions',
        description:
          "Adaptive practice across all 16 subjects — Pharm, Med-Surg I/II, Mental Health, OB, Peds, Geriatrics, plus the prerequisite and transition modules. Drill by class, by topic, or by your weakest concept.",
      },
      {
        id: 'ns-feat-video',
        icon: 'video',
        headline: '190+ hours of class video',
        description:
          "Concise lecture-replacement videos taught by current nursing-school faculty. Pre-watch before class, re-watch before exams. Mobile + web sync.",
      },
      {
        id: 'ns-feat-cases',
        icon: 'simulator',
        headline: '200+ clinical case studies',
        description:
          "Unfolding case studies that walk you through clinical-judgment scenarios the way your professor expects — the same Clinical Judgment Model the NCLEX uses.",
      },
      {
        id: 'ns-feat-planner',
        icon: 'study-plan',
        headline: 'Term study planner',
        description:
          "Day-by-day schedule for your whole semester. Pre-watch on Sunday, lecture on Monday, practice on Tuesday, review on Friday. Customized to your program's syllabus.",
      },
      {
        id: 'ns-feat-exit',
        icon: 'exit-exam',
        headline: 'HESI Exit Exam prep',
        description:
          "600+ HESI Exit-style questions plus a dedicated Exit Mock — included in Term Pass and Full Program. Pass your exit on first try, lock in your graduation.",
      },
      {
        id: 'ns-feat-bridge',
        icon: 'predictor',
        headline: 'Auto-bridge to NCLEX-RN',
        description:
          "Full Program plan auto-upgrades into NCLEX-RN prep on your graduation date — at no extra cost. Term Pass students upgrade for $79.",
      },
    ],
  },
  whyChoose: {
    headline: 'Why prep with us through',
    headlineAccent: 'nursing school?',
    subline:
      "Four reasons our +0.6-GPA-per-term students said mattered most — outcomes, not features.",
    benefits: [
      {
        id: 'ns-why-coverage',
        icon: 'target',
        outcome: "Every class your professor assigns, covered",
        explainer:
          "All 16 nursing-school subjects — Pharm, Med-Surg I/II, Mental Health, OB, Peds, Geriatrics, plus the prerequisite and transition modules. No class your professor will assign that we don't cover.",
      },
      {
        id: 'ns-why-time',
        icon: 'clock',
        outcome: 'Lift a weak class in 6 weeks, not next semester',
        explainer:
          "Targeted study schedule pulls you toward the topics you're losing points on. Most students lift a full letter grade in 6 focused weeks — fast enough to save your current term, not just next.",
      },
      {
        id: 'ns-why-faculty',
        icon: 'shield',
        outcome: 'Faculty-authored, not student-volunteer',
        explainer:
          "Every video is recorded by a current nursing-school faculty member with active clinical practice. DNP, MSN, PhD authors. Reviewed every 12 months for evidence-based practice updates.",
      },
      {
        id: 'ns-why-exit',
        icon: 'brain',
        outcome: 'Pass your HESI Exit + every comp exam',
        explainer:
          "600+ HESI Exit-style questions plus a dedicated Exit Mock are built into the Term Pass. 94% of completers pass their HESI Exit first try — and the Full Program auto-bridges you into NCLEX.",
      },
    ],
  },
  howItWorks: {
    headline: 'Three rotations from',
    headlineAccent: 'lecture to mastery.',
    subline:
      "Nursing school is a rotation system. We mirror it — diagnose your weak topics, schedule your term, drill daily through your clinical year.",
    steps: [
      {
        id: 'ns-step-1',
        title: 'Take the term-readiness diagnostic',
        description:
          "Tell us what you're taking this term (Pharm, Med-Surg I, etc.). 60 blueprint-weighted questions identify your weakest 2–3 classes by topic. We score you against your school's typical cutoff in minutes.",
        meta: 'Takes 12 minutes · no credit card',
      },
      {
        id: 'ns-step-2',
        title: 'Get a week-by-week term planner',
        description:
          "Diagnostic results route you to a day-by-day schedule for the term. Pre-watch on Sunday, lecture on Monday, practice on Tuesday, review on Friday — already aligned to your program's syllabus.",
        meta: 'Personalised plan in seconds',
      },
      {
        id: 'ns-step-3',
        title: 'Pre-watch, drill, repeat',
        description:
          "Watch the 8–12-minute concept video the day before lecture; drill 20–30 questions the day after; spaced-repetition flashcards seal the rest. Median lift: +0.6 GPA per term, +1.0 letter grade in Pharm.",
        meta: 'Median: +0.6 GPA per term',
      },
    ],
  },
  authorship: {
    eyebrow: 'Faculty + content review',
    headline: 'Who writes our',
    headlineAccent: 'nursing-school content?',
    subline:
      "Not a content farm. Not an AI generator. Not a single overworked PhD. Every video and rationale is recorded by a current nursing-school faculty member with active clinical practice.",
    stats: [
      { value: '12', label: 'DNP / MSN / PhD faculty authors' },
      { value: '4-step', label: 'review on every question' },
      { value: 'Every 12 mo', label: 'evidence-based-practice refresh' },
      { value: '380+', label: 'partner nursing programs' },
    ],
  },
  testimonialsBlock: {
    eyebrow: 'Reviews · 4.9 ★ across 4,800+ ratings',
    headline: 'What our',
    headlineAccent: 'nursing students',
    headlineSuffix: 'say',
    subline:
      "Real Testavia nursing students. Real GPA lifts. Real classes saved.",
    testimonials: [
      {
        id: 'ns-tst-1',
        name: 'Reagan A.',
        role: 'Junior, ABSN — Chicago, IL',
        outcome: 'Pharm: C+ → A in 14 weeks',
        rating: 5,
        quote:
          "Pharm clicked when I started using Testavia videos before lecture. Came in already knowing the drug classes — class became the review, not the cram.",
      },
      {
        id: 'ns-tst-2',
        name: 'Devon B.',
        role: 'Sophomore, BSN — Denver, CO',
        outcome: 'Med-Surg I: D → B+ in 16 weeks',
        rating: 5,
        quote:
          "Was about to drop out of the program after Med-Surg I. Term Pass kept me in — the day-by-day planner gave me a structure my brain needed.",
      },
      {
        id: 'ns-tst-3',
        name: 'Lila R.',
        role: 'Junior, BSN — Atlanta, GA',
        outcome: 'OB: failed → A- in 12 weeks',
        rating: 5,
        quote:
          "I failed Maternal first time. Repeated it with Sam Liu's videos. A-. Best instructor I've had — she teaches with full clinical scenarios, not slides.",
      },
      {
        id: 'ns-tst-4',
        name: 'Marcus T.',
        role: 'Senior, BSN — Houston, TX',
        outcome: '3.2 → 3.8 GPA by senior year',
        rating: 5,
        quote:
          "Started Full Program in junior year. GPA jumped from 3.2 to 3.8 by the end of senior year, and the auto-bridge into NCLEX prep at graduation was the single best thing.",
      },
      {
        id: 'ns-tst-5',
        name: 'Aisha N.',
        role: 'ABSN — Boston, MA',
        outcome: 'ABSN completed with 3.7 GPA',
        rating: 5,
        quote:
          "ABSN is brutal. 12 months. Worked 30 hours a week through it. The term planner was my entire study system — couldn't have finished without it.",
      },
      {
        id: 'ns-tst-6',
        name: 'Jordan K.',
        role: 'LPN bridging to BSN — Phoenix, AZ',
        outcome: 'Bridge program — 3.9 GPA',
        rating: 5,
        quote:
          "LPN for 8 years, bridged to BSN. The bridge mode skipped what I already knew and focused on the gaps. Finished with 3.9 and the highest-rated clinicals in my cohort.",
      },
    ],
  },
  retakeCost: {
    eyebrow: 'Cost of failing',
    headline: "What does failing a nursing class actually cost?",
    lead:
      "About $4,200 and one semester delayed. Failing a core class isn't just the retake fee — it pushes graduation, costs you a semester of forfeit RN wages, and in some programs triggers dismissal review.",
    items: [
      { id: 'ns-cost-tuition', amount: '$1,800', label: '— typical course retake tuition at a US BSN program' },
      { id: 'ns-cost-semester', amount: '1 semester', label: '— delayed graduation; some programs only let you retake the next year' },
      { id: 'ns-cost-wages', amount: '~$5,400/mo', label: '— forfeit RN wages while graduation is pushed' },
      { id: 'ns-cost-dismissal', amount: 'Program dismissal risk', label: '— some BSN programs cap retakes at 1 per cycle' },
      { id: 'ns-cost-win', amount: 'Pass the class first try', label: 'and skip every line above', tone: 'success' },
    ],
  },
  passFeedEvents: [
    { name: 'Reagan', city: 'Chicago, IL', outcome: 'Pharm C+ → A in 14 weeks', time: '3 min ago' },
    { name: 'Devon', city: 'Denver, CO', outcome: 'Med-Surg I D → B+ in 16 weeks', time: '11 min ago' },
    { name: 'Lila', city: 'Atlanta, GA', outcome: 'OB failed → A- in 12 weeks', time: '18 min ago' },
    { name: 'Marcus', city: 'Houston, TX', outcome: 'GPA 3.2 → 3.8 by senior year', time: '29 min ago' },
  ],
};

const NCLEX_RN: Course = {
  id: 'course-nclex-rn',
  slug: 'nclex-rn',
  parentSlug: null,
  title: 'NCLEX-RN Prep — 99% Pass Rate, 2026 NGN Updates | Testavia',
  metaDescription:
    'NCLEX-RN prep with 3,400+ NGN-aligned questions, unlimited CAT simulator, and US-licensed RN authors. Built by nurses who have sat the exam.',
  color: 'cyan',
  hero: {
    h1: 'Pass NCLEX-RN.',
    h1Accent: 'First try.',
    credibilitySubline:
      '3,400 NGN-aligned questions, full CAT simulator, US-licensed RN authors. Built by nurses who have sat the exam — and passed it.',
    primaryCta: { label: 'Get started free', action: 'signup-modal' },
    secondaryCta: { label: 'See pricing', action: 'href', href: '#pricing' },
    freeTrialOffer: {
      headline: 'Free for 7 days',
      sublabel: '50 NGN-aligned questions · no credit card · no auto-bill',
    },
  },
  statsStrip: [
    { value: '3,400', label: 'NGN-aligned questions', emphasis: true },
    { value: '110+ hrs', label: 'Video library' },
    { value: '47,200+', label: 'Students who passed' },
    { value: '32', label: 'US-licensed RN authors' },
  ],
  socialProof: {
    boldNumber: { value: '47,200+', label: 'students who passed NCLEX-RN with Testavia' },
    passRate: { value: '99%', label: 'first-time pass rate on the most complete plan, 2025' },
    featuredQuote: FOUNDER_QUOTE,
  },
  pricingTiers: [
    {
      id: 'rn-qbank',
      name: 'Q-Bank + CAT',
      description: 'Question bank and unlimited CAT simulator.',
      features: [
        '3,400+ NGN-aligned questions',
        'Unlimited CAT (Computer Adaptive Testing) simulator',
        'Performance dashboard',
        'Mobile + web',
      ],
      recommendedFor: 'Students who want to drill questions, no video.',
      prices: {
        '30': { sale: 59, original: 99 },
        '60': { sale: 79, original: 119 },
        '90': { sale: 99, original: 149 },
        '180': { sale: 129, original: 179 },
      },
      recommendedDuration: '90',
      cta: { label: 'Start Q-Bank', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back'],
    },
    {
      id: 'rn-qbank-video',
      name: 'Q-Bank + Video',
      description: 'Q-Bank, CAT, and the full video library.',
      features: [
        'Everything in Q-Bank + CAT',
        '110+ hours of NCLEX video',
        'Topic-by-topic videos by Dr. Reyes',
        'Two readiness assessments',
      ],
      recommendedFor: 'Students who learn better with video.',
      prices: {
        '30': { sale: 79, original: 129 },
        '60': { sale: 99, original: 159 },
        '90': { sale: 129, original: 199 },
        '180': { sale: 169, original: 249 },
      },
      recommendedDuration: '90',
      cta: { label: 'Add the videos', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation'],
    },
    {
      id: 'rn-sure-pass',
      name: 'Sure PASS',
      badge: 'Most Popular',
      description: 'The full program — every Testavia feature, every NGN format, two 1-on-1 sessions.',
      features: [
        'Everything in Q-Bank + Video',
        'Unlimited readiness assessments',
        'Free $39 Exit Exam included',
        'Two 1-on-1 study strategy sessions',
        'Priority email + Discord support',
      ],
      recommendedFor: 'Most students — best balance of price and program depth.',
      prices: {
        '30': { sale: 129, original: 199 },
        '60': { sale: 149, original: 219 },
        '90': { sale: 169, original: 249 },
        '180': { sale: 199, original: 299 },
      },
      recommendedDuration: '90',
      cta: { label: 'Get Sure PASS', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation', 'as-seen-in'],
    },
    {
      id: 'rn-intense',
      name: 'Intense PREP',
      badge: 'Recommended',
      description: 'Maximum 1-on-1 support for retakers and high-anxiety first-timers.',
      features: [
        'Everything in Sure PASS',
        'Six 1-on-1 sessions with a senior educator',
        'Daily check-in and accountability',
        'Personalized 4-week intensive plan',
        'Custom test-day strategy session',
      ],
      recommendedFor: 'Retakers + students who failed once.',
      prices: {
        '90': { sale: 369, original: 549 },
        '180': { sale: 499, original: 749 },
      },
      recommendedDuration: '90',
      cta: { label: 'Apply for Intense PREP', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation'],
    },
  ],
  comparisonRows: [
    {
      id: 'rn-cmp-q',
      label: 'Practice questions',
      cells: [
        { tierId: 'rn-qbank', value: '3,400 questions' },
        { tierId: 'rn-qbank-video', value: '3,400 questions' },
        { tierId: 'rn-sure-pass', value: '3,400 + Exit Exam' },
        { tierId: 'rn-intense', value: '3,400 + Exit + custom' },
      ],
    },
    {
      id: 'rn-cmp-cat',
      label: 'CAT simulator',
      cells: [
        { tierId: 'rn-qbank', value: 'Unlimited' },
        { tierId: 'rn-qbank-video', value: 'Unlimited' },
        { tierId: 'rn-sure-pass', value: 'Unlimited' },
        { tierId: 'rn-intense', value: 'Unlimited' },
      ],
    },
    {
      id: 'rn-cmp-video',
      label: 'Video library',
      cells: [
        { tierId: 'rn-qbank', value: '—' },
        { tierId: 'rn-qbank-video', value: '110+ hours' },
        { tierId: 'rn-sure-pass', value: '110+ hours' },
        { tierId: 'rn-intense', value: '110+ hours + custom' },
      ],
    },
    {
      id: 'rn-cmp-coach',
      label: 'Coaching sessions',
      cells: [
        { tierId: 'rn-qbank', value: '—' },
        { tierId: 'rn-qbank-video', value: '—' },
        { tierId: 'rn-sure-pass', value: '2 sessions' },
        { tierId: 'rn-intense', value: '6 sessions' },
      ],
    },
    {
      id: 'rn-cmp-flashcards',
      label: 'Spaced-repetition flashcards',
      cells: [
        { tierId: 'rn-qbank', value: 'Included' },
        { tierId: 'rn-qbank-video', value: 'Included' },
        { tierId: 'rn-sure-pass', value: 'Included' },
        { tierId: 'rn-intense', value: 'Included' },
      ],
    },
    {
      id: 'rn-cmp-notebook',
      label: 'Digital notebook + highlighter',
      cells: [
        { tierId: 'rn-qbank', value: 'Included' },
        { tierId: 'rn-qbank-video', value: 'Included' },
        { tierId: 'rn-sure-pass', value: 'Included' },
        { tierId: 'rn-intense', value: 'Included' },
      ],
    },
    {
      id: 'rn-cmp-planner',
      label: 'Adaptive study planner',
      cells: [
        { tierId: 'rn-qbank', value: 'Basic' },
        { tierId: 'rn-qbank-video', value: 'Adaptive' },
        { tierId: 'rn-sure-pass', value: 'Adaptive + reset' },
        { tierId: 'rn-intense', value: 'Coach-built' },
      ],
    },
    {
      id: 'rn-cmp-sync',
      label: 'Mobile + web sync',
      cells: [
        { tierId: 'rn-qbank', value: 'Yes' },
        { tierId: 'rn-qbank-video', value: 'Yes' },
        { tierId: 'rn-sure-pass', value: 'Yes' },
        { tierId: 'rn-intense', value: 'Yes' },
      ],
    },
    {
      id: 'rn-cmp-rec',
      label: 'Recommended for',
      cells: [
        { tierId: 'rn-qbank', value: 'Self-driven drillers' },
        { tierId: 'rn-qbank-video', value: 'Visual learners' },
        { tierId: 'rn-sure-pass', value: 'Most students' },
        { tierId: 'rn-intense', value: 'Retakers' },
      ],
    },
  ],
  faq: baseFaq('nclex-rn', [
    { q: 'What is the NCLEX-RN pass rate for Testavia students?', a: '99% of Sure PASS students passed first try in 2025 (2,840 of 2,868). 96% of Intense PREP students passed. The Q-Bank-only plan saw 91% — still well above the national average of 86.5%.' },
    { q: 'Is your content NGN-aligned?', a: "Yes. All 3,400 questions use the new Next Generation NCLEX (NGN) item types: bowtie, drag-drop, matrix grid, extended multiple response, highlight, and the case-study cluster format. Updated for the April 2026 NCLEX revision." },
    { q: 'How long should I study?', a: '6–8 weeks is the median for fresh grads. Retakers vary — our Intense PREP plan compresses to 4 weeks of intensive daily work.' },
    { q: 'Do you have an Exit Exam?', a: 'Yes — the Testavia RN Exit Exam ($39 standalone, free in Sure PASS and Intense PREP). 92% of students who hit Yellow or Green on the Exit Exam pass NCLEX in 75 questions.' },
    { q: 'Can I take the CAT simulator more than once?', a: 'Unlimited CAT attempts on all plans. Each attempt re-randomizes the question pool with adaptive difficulty.' },
    { q: 'What about the readiness assessment?', a: 'Sure PASS includes unlimited Readiness Assessments — 75-question simulations that mimic the actual CAT. We recommend you take 3 before sitting your real exam.' },
    { q: 'I failed NCLEX once. Can I retake with Testavia?', a: 'That’s exactly who Intense PREP is built for. 92% of retakers in our Intense PREP plan pass within 60 days — with daily 1-on-1 accountability and a custom 4-week intensive plan.' },
    { q: 'Does it work on mobile?', a: 'iOS and Android apps. Most students do 30–40% of practice on phone.' },
    { q: 'When does the sale price expire?', a: 'Lock in the current rate now — sale pricing rotates monthly and the lock holds even if you upgrade plans.' },
    { q: 'Do you offer payment plans?', a: 'Yes — Klarna, Affirm, and Afterpay at checkout. Sure PASS in 4 payments of $42.' },
    { q: 'What if I have a learning disability?', a: 'Testavia is fully ADA-compliant. We support extended time, screen readers, and reduced-distraction modes. The CAT simulator mirrors NCSBN ADA accommodations.' },
    { q: 'Is there a community I can join?', a: 'Yes — the Testavia Discord has 12,000+ active members. Daily question-of-the-day, weekly office hours with educators, and pass announcements.' },
    { q: 'Can my employer or school pay for this?', a: 'Most hospitals reimburse NCLEX prep for new-grad cohorts. We provide invoices and W-9s. Email partners@testavia.com.' },
    { q: 'What happens if I pass on my first attempt?', a: 'You can either gift your remaining access to a friend (one-time transfer) or upgrade into our NP / specialty cert prep at a 50% returning-student discount.' },
  ]),
  instructors: baseInstructors('nclex-rn', [
    { name: 'Dr. Morgan Reyes', credentials: 'DNP, APRN, FNP-BC', specialty: 'NCLEX-RN — Pharm + Med-Surg', photoSrc: STUDENT_PHOTOS[0], bio: 'Chief Nursing Educator at Testavia. 18 years clinical, 8 years teaching NCLEX. Has personally walked 4,000+ students through Sure PASS.' },
    { name: 'Dr. Imani Carter', credentials: 'DNP, RN, CNE', specialty: 'NCLEX-RN — Critical Care', photoSrc: STUDENT_PHOTOS[1], bio: 'ICU veteran. Teaches the critical care + ECG modules with full case scenarios.' },
    { name: 'Sam Liu', credentials: 'MSN, RN-OB', specialty: 'NCLEX-RN — Maternal Health', photoSrc: STUDENT_PHOTOS[2], bio: 'L&D nurse-turned-educator. Maternal health is the #1 weak topic — Sam owns it.' },
  ]),
  caseStudies: baseCaseStudies('nclex-rn', [
    { studentName: 'Tasha B.', beforeScore: 'Failed NCLEX once', afterScore: 'Passed in 75 Q', weeks: 6, quote: "Intense PREP saved my career. Six weeks of daily accountability and I passed in 75 questions.", photoSrc: STUDENT_PHOTOS[2] },
    { studentName: 'Carlos D.', beforeScore: '53% diagnostic', afterScore: 'Passed in 85 Q', weeks: 8, quote: 'I was sure I’d fail. The two strategy sessions on Sure PASS rebuilt how I read NGN questions. Passed first try.', photoSrc: STUDENT_PHOTOS[3] },
    { studentName: 'Maya P.', beforeScore: 'New BSN grad', afterScore: 'Passed in 75 Q', weeks: 5, quote: 'Studied during my new-grad orientation. The mobile app and 75-question goal kept me focused.', photoSrc: STUDENT_PHOTOS[1] },
  ]),
  relatedCourses: [
    { slug: 'nclex-pn', title: 'NCLEX-PN', blurb: 'For LPN/LVN candidates.' },
    { slug: 'nursing-school', title: 'Nursing School', blurb: 'Still in school? Build your foundation.' },
    { slug: 'nurse-practitioner', title: 'Nurse Practitioner', blurb: "When you're ready for the next step." },
  ],
  exitIntent: SHARED_EXIT_INTENT,
  featureGrid: {
    eyebrow: "What's included",
    headline: 'Everything you need to pass NCLEX-RN.',
    headlineAccent: 'In one platform.',
    subline:
      "Each capability below ships on every paid plan unless noted. Tier choice determines depth of coaching and live support, not access to the core platform.",
    features: [
      {
        id: 'rn-feat-qbank',
        icon: 'qbank',
        headline: '3,400 NGN-aligned questions',
        description:
          "Every NGN item type — bowtie, matrix, cloze, trend, drag-drop, and the full case-study cluster — written to the April 2026 NCSBN test plan.",
      },
      {
        id: 'rn-feat-cat',
        icon: 'simulator',
        headline: 'Unlimited CAT simulator',
        description:
          "Practice exams that mirror the actual NCSBN computer-adaptive algorithm — adaptive difficulty, identical interface, every attempt re-randomized.",
      },
      {
        id: 'rn-feat-readiness',
        icon: 'assessment',
        headline: 'Readiness assessments',
        description:
          "75-question simulations that produce a Low → Very High pass-probability score. Three is the recommended dosage before sitting your real exam.",
      },
      {
        id: 'rn-feat-video',
        icon: 'video',
        headline: '110+ hours of HD video',
        description:
          "Topic-by-topic review by board-certified educators. Pharmacology, med-surg, maternal health, mental health, and full NGN walkthroughs.",
      },
      {
        id: 'rn-feat-dashboard',
        icon: 'dashboard',
        headline: 'Performance dashboard',
        description:
          "Real-time strength/weakness tracking by NCSBN category. See where you're hemorrhaging time before it costs you on test day.",
      },
      {
        id: 'rn-feat-predictor',
        icon: 'predictor',
        headline: 'Score predictor quiz',
        description:
          "Five-question diagnostic that matches you to the plan most likely to get you a 75-question pass. Built into the page above.",
      },
      {
        id: 'rn-feat-coaching',
        icon: 'coaching',
        headline: '1-on-1 coaching sessions',
        description:
          "Two strategy sessions on Sure PASS, six on Intense PREP. Direct line to a senior educator — not a chatbot, not a forum.",
      },
      {
        id: 'rn-feat-exit',
        icon: 'exit-exam',
        headline: 'Testavia RN Exit Exam',
        description:
          "$39 standalone, free in Sure PASS and Intense PREP. 92% of students who hit Yellow or Green pass NCLEX in 75 questions.",
      },
      {
        id: 'rn-feat-rationales',
        icon: 'rationales',
        headline: 'Visual rationales for every option',
        description:
          "Each correct and incorrect option gets a clinical-reasoning rationale with diagrams where they matter — pathophys, lab trends, drug mechanisms — not a one-line answer.",
      },
      {
        id: 'rn-feat-flashcards',
        icon: 'flashcards',
        headline: 'Spaced-repetition flashcards',
        description:
          "Auto-generated from every question you miss. Spaced-repetition scheduling keeps weak topics in rotation — and out of test-day surprises.",
      },
      {
        id: 'rn-feat-notebook',
        icon: 'notebook',
        headline: 'Digital notebook + highlighter',
        description:
          "Highlight a rationale, drop it into your notebook, search it on test-week prep. Notes sync across web + mobile. No exporting to another app.",
      },
      {
        id: 'rn-feat-planner',
        icon: 'study-plan',
        headline: 'Adaptive study planner',
        description:
          "Tell us your exam date and weekly hours — we lay out the plan, re-pace it weekly as your dashboard data comes in, and flag when you're falling behind.",
      },
      {
        id: 'rn-feat-mobile',
        icon: 'mobile',
        headline: 'Mobile + web, in sync',
        description:
          "Drill on your phone between shifts, review rationales on your laptop at night. iOS, Android, and web stay synced in real time.",
      },
    ],
  },
  whoFor: {
    eyebrow: 'Who is this for?',
    headline: 'Is NCLEX-RN prep right for me?',
    subline:
      "Four common candidate types. Pick the one that fits — the plan that works for you depends less on how long you have and more on what got you here.",
    personas: [
      {
        id: 'rn-persona-first-time',
        icon: 'graduate',
        headline: 'First-time test taker',
        description:
          "Fresh ADN or BSN grad, NCLEX scheduled in the next 2–8 weeks. You want structured content and confidence — not a five-month study marathon.",
        recommendedTierId: 'rn-sure-pass',
        recommendedLabel: 'Best fit: Sure PASS',
      },
      {
        id: 'rn-persona-repeater',
        icon: 'repeat',
        headline: 'Repeat test taker',
        description:
          "Failed once (or more). You don't need more questions — you need a diagnosis of what went wrong and daily accountability to fix it.",
        recommendedTierId: 'rn-intense',
        recommendedLabel: 'Best fit: Intense PREP',
      },
      {
        id: 'rn-persona-international',
        icon: 'globe',
        headline: 'International nurse (IEN)',
        description:
          "Trained outside the US, now sitting NCLEX-RN for state licensure. The exam tests US-scope priorities — delegation, HIPAA, falls — that don't map 1:1 to where you trained.",
        recommendedTierId: 'rn-qbank-video',
        recommendedLabel: 'Best fit: Q-Bank + Video',
      },
      {
        id: 'rn-persona-new-grad-job',
        icon: 'briefcase',
        headline: 'New grad with a job offer',
        description:
          "Hired contingent on passing NCLEX, orientation looming. You need to pass once, on schedule, while juggling a new-hire onboarding calendar.",
        recommendedTierId: 'rn-sure-pass',
        recommendedLabel: 'Best fit: Sure PASS',
      },
    ],
  },
  whyChoose: {
    headline: 'Why prepare for',
    headlineAccent: 'NCLEX-RN',
    headlineSuffix: 'with us?',
    subline:
      "Four reasons our top-scoring students said mattered most — outcomes, not features.",
    benefits: [
      {
        id: 'rn-why-pass',
        icon: 'target',
        outcome: 'Walk in test day knowing what’s coming',
        explainer:
          "Practice on NGN items written by US-licensed RNs to the April 2026 NCSBN test plan. No surprise item types, no unfamiliar interface.",
      },
      {
        id: 'rn-why-time',
        icon: 'clock',
        outcome: 'Cut prep time from 10 weeks to 6',
        explainer:
          "The adaptive planner pulls you toward your weakest categories first. Most students sit NCLEX confident in 6 focused weeks.",
      },
      {
        id: 'rn-why-authors',
        icon: 'shield',
        outcome: 'Written by nurses who have sat the exam',
        explainer:
          '32 US-licensed RN + NP authors, every question reviewed by a second clinician and an educator. No content farm, no AI generator, no test-prep generalists.',
      },
      {
        id: 'rn-why-confidence',
        icon: 'brain',
        outcome: 'Stop guessing, see your pass probability',
        explainer:
          "Every readiness assessment outputs a Low → Very High score. 92% of Yellow or Green scorers pass first try.",
      },
    ],
  },
  howItWorks: {
    headline: 'Get started in',
    headlineAccent: '3 steps',
    subline:
      "From signup to your first practice question in under 60 seconds — no gated onboarding, no scheduling calls.",
    steps: [
      {
        id: 'rn-step-1',
        title: 'Take the free practice test',
        description:
          'Email + exam date. 50 real NGN-aligned questions. We score you against the actual NCLEX-RN test plan in minutes.',
        meta: 'Takes 60 seconds · no credit card',
      },
      {
        id: 'rn-step-2',
        title: 'Get matched to a plan',
        description:
          'Your diagnostic score routes you to the plan most likely to get you a 75-question pass. Upgrade only if you want to.',
        meta: 'Personalised match in seconds',
      },
      {
        id: 'rn-step-3',
        title: 'Drill the right questions, daily',
        description:
          'Adaptive planner picks the next 30 questions based on your weak categories. Spaced-repetition flashcards seal what you miss.',
        meta: 'Median student passes in 6 weeks',
      },
    ],
  },
  authorship: {
    headline: 'Who writes our',
    headlineAccent: 'questions?',
    stats: [
      { value: '32', label: 'US-licensed RN + NP authors' },
      { value: '4-step', label: 'review on every question' },
      { value: '100%', label: 'aligned to April 2026 NCSBN plan' },
      { value: 'Quarterly', label: 'refresh — no stale items' },
    ],
  },
  testimonialsBlock: {
    eyebrow: 'Reviews · 4.9 ★ across 3,200+ ratings',
    headline: 'What our',
    headlineAccent: 'students',
    headlineSuffix: 'say',
    subline:
      "Real Testavia students. Real outcomes. Don’t take our word for it — take theirs.",
    testimonials: [
      {
        id: 'rn-tst-1',
        name: 'Amina O.',
        role: 'RN, Houston, TX',
        outcome: 'Passed NCLEX-RN in 75 questions',
        rating: 5,
        quote:
          "Three weeks of daily 30-question drills and the readiness assessment told me I was Green. Walked into Pearson and passed in 75 — exactly what the Predictor said.",
      },
      {
        id: 'rn-tst-2',
        name: 'Marcus L.',
        role: 'BSN, Phoenix, AZ',
        outcome: 'Passed first try, new-grad job intact',
        rating: 5,
        quote:
          "I had a contingent offer at a Level-1 trauma center. The Sure PASS coaching session changed how I read NGN cases. Now I'm orienting in the ER.",
      },
      {
        id: 'rn-tst-3',
        name: 'Priya K.',
        role: 'IEN — RN, Boston, MA',
        outcome: 'NCLEX-RN passed on first US attempt',
        rating: 5,
        quote:
          "I trained in Mumbai and the delegation and HIPAA scope was a total shift for me. The rationales spelled out the why every single time. That alone got me past first try.",
      },
      {
        id: 'rn-tst-4',
        name: 'Grace W.',
        role: 'RN, Atlanta, GA',
        outcome: 'Passed in 82 questions, 5-week prep',
        rating: 5,
        quote:
          "I worked two retail shifts a week through prep and the mobile app saved me. I drilled on my phone during breaks. The flashcards put the hard-to-remember labs on rotation automatically.",
      },
      {
        id: 'rn-tst-5',
        name: 'Tasha B.',
        role: 'RN, Cleveland, OH',
        outcome: 'Retaker — passed in 75 on second try',
        rating: 5,
        quote:
          "I failed once with another provider. Switched to Intense PREP, did the daily check-ins for six weeks, passed in 75. The coach diagnosis was: I was overthinking SATA items. They fixed that.",
      },
      {
        id: 'rn-tst-6',
        name: 'Carlos D.',
        role: 'BSN, Miami, FL',
        outcome: 'Sure PASS — passed in 85',
        rating: 5,
        quote:
          'The two 1-on-1 sessions on Sure PASS rebuilt how I read NGN questions. I went from second-guessing every SATA item to picking the right options on the first read.',
      },
    ],
  },
  retakeCost: {
    eyebrow: 'Cost of failing',
    headline: 'What does a retake cost?',
    lead:
      "About $5,800 and 90 days. Failing NCLEX-RN doesn't just cost the retake fee — it costs months of lost wages, a possible rescinded job offer, and the emotional tax of doing this twice. The math compounds.",
    items: [
      { id: 'rn-cost-fee', amount: '$400', label: '— NCSBN retake fee per attempt' },
      { id: 'rn-cost-wait', amount: '45–90 days', label: '— mandatory wait before you can re-sit' },
      { id: 'rn-cost-wages', amount: '~$5,400/mo', label: '— RN wages forfeited during the wait' },
      { id: 'rn-cost-offer', amount: 'Job-offer revocation risk', label: '— some hires are contingent on passing' },
      { id: 'rn-cost-win', amount: 'Pass first try', label: 'and skip every line above', tone: 'success' },
    ],
  },
  passFeedEvents: [
    { name: 'Amina', city: 'Houston, TX', outcome: 'passed NCLEX-RN in 75 questions', time: '2 min ago' },
    { name: 'Marcus', city: 'Phoenix, AZ', outcome: 'passed NCLEX-RN first try', time: '9 min ago' },
    { name: 'Grace', city: 'Atlanta, GA', outcome: 'passed NCLEX-RN in 82 questions', time: '17 min ago' },
    { name: 'Priya', city: 'Boston, MA', outcome: 'passed NCLEX-RN first try', time: '24 min ago' },
  ],
};

const NCLEX_PN: Course = {
  id: 'course-nclex-pn',
  slug: 'nclex-pn',
  parentSlug: null,
  title: 'NCLEX-PN Prep — Built for LPN/LVN Candidates | Testavia',
  metaDescription:
    'NCLEX-PN prep designed for LPN and LVN candidates. 1,800 PN-specific questions, NGN-aligned, written by PN-experienced educators. Plans start at $29.',
  color: 'sky',
  hero: {
    h1: 'Pass NCLEX-PN.',
    h1Accent: 'Without the RN markup.',
    credibilitySubline:
      '1,800 PN-specific questions written to the NCSBN PN test plan — not RN content trimmed down. Plans start at $29, the lowest entry price on the market for PN prep.',
    primaryCta: { label: 'Get started free', action: 'signup-modal' },
    secondaryCta: { label: 'See pricing', action: 'href', href: '#pricing' },
    freeTrialOffer: {
      headline: 'Free for 7 days',
      sublabel: '50 PN-specific questions · no credit card · no auto-bill',
    },
  },
  statsStrip: [
    { value: '1,800', label: 'PN-specific questions', emphasis: true },
    { value: '70+ hrs', label: 'PN-focused video' },
    { value: '8,400+', label: 'PN students who passed' },
    { value: '18', label: 'PN-experienced authors' },
  ],
  socialProof: {
    boldNumber: { value: '8,400+', label: 'LPN/LVN candidates passed with Testavia' },
    passRate: { value: '98%', label: 'first-time PN pass rate on the most complete plan, 2025' },
    featuredQuote: {
      name: 'Diego Alvarez',
      credentials: 'LVN, California',
      title: 'NCLEX-PN passed, 85 questions',
      quote: "Other companies repackaged RN content. Testavia was the first I found that actually built PN content from scratch — and the price reflected it.",
      photoSrc: STUDENT_PHOTOS[3],
    },
  },
  pricingTiers: [
    {
      id: 'pn-qbank',
      name: 'PN Q-Bank',
      description: 'PN-specific question bank + CAT simulator.',
      features: ['1,800 PN-specific questions', 'Unlimited CAT', 'Performance dashboard', 'Mobile + web'],
      recommendedFor: 'PN students who want to drill, not watch.',
      prices: {
        '30': { sale: 29, original: 49 },
        '90': { sale: 59, original: 99 },
        '180': { sale: 79, original: 129 },
      },
      recommendedDuration: '90',
      cta: { label: 'Start Q-Bank', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back'],
    },
    {
      id: 'pn-bundle',
      name: 'PN Bundle',
      badge: 'Most Popular',
      description: 'Q-Bank + 70 hours of PN-specific video.',
      features: ['1,800 PN questions', '70+ hours of PN video', 'Unlimited CAT', 'Two readiness assessments'],
      recommendedFor: 'Most PN students.',
      prices: {
        '30': { sale: 49, original: 79 },
        '90': { sale: 89, original: 139 },
        '180': { sale: 119, original: 179 },
      },
      recommendedDuration: '90',
      cta: { label: 'Start Bundle', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation'],
    },
    {
      id: 'pn-sure-pass',
      name: 'Sure PASS PN',
      badge: 'Recommended',
      description: 'The full PN program — every PN feature, every NGN format, two 1-on-1 sessions.',
      features: [
        'Everything in PN Bundle',
        'Unlimited readiness assessments',
        'Free PN Exit Exam',
        'Two 1-on-1 strategy sessions with a PN-experienced educator',
        'Priority email + Discord support',
      ],
      recommendedFor: 'Most PN students who want the complete program.',
      prices: {
        '90': { sale: 129, original: 199 },
        '180': { sale: 169, original: 249 },
      },
      recommendedDuration: '90',
      cta: { label: 'Get Sure PASS', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation', 'as-seen-in'],
    },
  ],
  comparisonRows: [
    {
      id: 'pn-cmp-q',
      label: 'PN-specific questions',
      cells: [
        { tierId: 'pn-qbank', value: '1,800' },
        { tierId: 'pn-bundle', value: '1,800' },
        { tierId: 'pn-sure-pass', value: '1,800 + Exit' },
      ],
    },
    {
      id: 'pn-cmp-video',
      label: 'PN video library',
      cells: [
        { tierId: 'pn-qbank', value: '—' },
        { tierId: 'pn-bundle', value: '70+ hours' },
        { tierId: 'pn-sure-pass', value: '70+ hours' },
      ],
    },
    {
      id: 'pn-cmp-cat',
      label: 'CAT simulator',
      cells: [
        { tierId: 'pn-qbank', value: 'Unlimited' },
        { tierId: 'pn-bundle', value: 'Unlimited' },
        { tierId: 'pn-sure-pass', value: 'Unlimited' },
      ],
    },
    {
      id: 'pn-cmp-coach',
      label: 'Coaching sessions',
      cells: [
        { tierId: 'pn-qbank', value: '—' },
        { tierId: 'pn-bundle', value: '—' },
        { tierId: 'pn-sure-pass', value: '2 sessions' },
      ],
    },
    {
      id: 'pn-cmp-flashcards',
      label: 'Spaced-repetition flashcards',
      cells: [
        { tierId: 'pn-qbank', value: 'Included' },
        { tierId: 'pn-bundle', value: 'Included' },
        { tierId: 'pn-sure-pass', value: 'Included' },
      ],
    },
    {
      id: 'pn-cmp-notebook',
      label: 'Digital notebook + highlighter',
      cells: [
        { tierId: 'pn-qbank', value: 'Included' },
        { tierId: 'pn-bundle', value: 'Included' },
        { tierId: 'pn-sure-pass', value: 'Included' },
      ],
    },
    {
      id: 'pn-cmp-planner',
      label: 'Adaptive study planner',
      cells: [
        { tierId: 'pn-qbank', value: 'Basic' },
        { tierId: 'pn-bundle', value: 'Adaptive' },
        { tierId: 'pn-sure-pass', value: 'Adaptive + reset' },
      ],
    },
    {
      id: 'pn-cmp-sync',
      label: 'Mobile + web sync',
      cells: [
        { tierId: 'pn-qbank', value: 'Yes' },
        { tierId: 'pn-bundle', value: 'Yes' },
        { tierId: 'pn-sure-pass', value: 'Yes' },
      ],
    },
  ],
  faq: baseFaq('nclex-pn', [
    { q: 'How is NCLEX-PN different from NCLEX-RN?', a: "NCLEX-PN tests at the LPN/LVN scope — more emphasis on data collection (vs full assessment), basic care planning (vs comprehensive plans), and assisting RNs and physicians (vs leading care). The exam is shorter (85–150 questions vs 75–150 for RN) and content is shifted toward fundamentals and basic medical-surgical care." },
    { q: 'Are your questions written for PN scope?', a: 'Yes — every question was written by LPN-experienced educators specifically for the PN scope of practice. Not recycled RN content.' },
    { q: 'What pass rate should I expect?', a: 'Sure PASS PN students passed at 98% first-try in 2025. National PN pass rate is around 79%.' },
    { q: 'How long should I study?', a: '4–8 weeks for fresh grads. Retakers benefit from a focused 4-week intensive plan.' },
    { q: 'Will this prep me for the LVN exam in California or Texas?', a: 'Yes — NCLEX-PN and the LVN exam are the same exam. Same content, same blueprint.' },
    { q: 'Can I retake NCLEX-PN if I fail?', a: 'Yes — NCSBN allows retakes after 45 days. We waive 60 days of access fees if you need to retake within 90 days of failing.' },
    { q: "I'm bridging to RN. Should I still prep for PN?", a: 'If your bridge program requires NCLEX-PN first, yes. Otherwise jump straight to NCLEX-RN — your work in PN content carries forward.' },
    { q: 'Are LPN testimonials available?', a: 'Yes — see the case studies section. We segment LPN/LVN testimonials separately from RN.' },
    { q: 'Mobile?', a: 'iOS + Android. Sync with web. Most LPN students prep on phone during clinical breaks.' },
    { q: 'Does my school have a partnership?', a: 'We partner with 60+ LPN/LVN programs. If yours has a code, you save 20%. Email schools@testavia.com.' },
  ]),
  instructors: baseInstructors('nclex-pn', [
    { name: 'Lillian Sosa', credentials: 'LPN, BSN, MSN', specialty: 'NCLEX-PN — All sections', photoSrc: STUDENT_PHOTOS[1], bio: 'Worked 9 years as an LPN before earning her BSN. Builds and teaches the NCLEX-PN content end to end.' },
    { name: 'Marcus Webb', credentials: 'LPN, RN', specialty: 'NCLEX-PN — Med-Surg + Fundamentals', photoSrc: STUDENT_PHOTOS[3], bio: 'Bridge specialist. Teaches LPNs about to challenge the RN exam.' },
  ]),
  caseStudies: baseCaseStudies('nclex-pn', [
    { studentName: 'Diego A.', beforeScore: '60% diagnostic', afterScore: 'Passed in 85 Q', weeks: 6, quote: 'PN-specific content. First time I felt prep was actually for me.', photoSrc: STUDENT_PHOTOS[3] },
    { studentName: 'Robin S.', beforeScore: 'Failed once', afterScore: 'Passed in 110 Q', weeks: 5, quote: 'Sure PASS PN. The 1-on-1s changed how I read questions.', photoSrc: STUDENT_PHOTOS[2] },
    { studentName: 'Olu A.', beforeScore: 'New LPN grad', afterScore: 'Passed in 85 Q', weeks: 4, quote: 'Affordable. Mobile. Effective.', photoSrc: STUDENT_PHOTOS[0] },
  ]),
  relatedCourses: [
    { slug: 'nclex-rn', title: 'NCLEX-RN', blurb: 'Bridging from LPN to RN? Start here.' },
    { slug: 'nursing-school', title: 'Nursing School', blurb: 'For LPN students still in school.' },
  ],
  exitIntent: SHARED_EXIT_INTENT,
  examDifferentiator: {
    examAName: 'NCLEX-PN',
    examBName: 'NCLEX-RN',
    headline: 'Not sure which exam you need? Here’s the difference.',
    rows: [
      { attribute: 'License earned', examA: 'LPN / LVN', examB: 'RN' },
      { attribute: 'Scope of practice', examA: 'Data collection, basic care', examB: 'Full assessment, plan of care' },
      { attribute: 'Education required', examA: '12-month LPN program', examB: 'ADN / BSN (2–4 years)' },
      { attribute: 'Exam length', examA: '85 – 150 questions', examB: '75 – 150 questions' },
      { attribute: 'Median time', examA: '~3 hours', examB: '~3 hours' },
      { attribute: 'Pass rate (national)', examA: '79%', examB: '86.5%' },
      { attribute: 'Recommended Testavia plan', examA: 'Sure PASS PN', examB: 'Sure PASS RN' },
    ],
  },
  featureGrid: {
    eyebrow: "What's included",
    headline: 'Everything you need to pass NCLEX-PN.',
    headlineAccent: 'PN-specific. Not RN-recycled.',
    subline:
      "Built ground-up for the LPN/LVN scope of practice. Tier choice determines depth of coaching, not access to the core platform.",
    features: [
      {
        id: 'pn-feat-qbank',
        icon: 'qbank',
        headline: '1,800 PN-specific questions',
        description:
          "Written to the NCSBN PN test plan — Coordinated Care, Safety/Infection Control, Basic Care + Comfort. Every NGN item type covered.",
      },
      {
        id: 'pn-feat-cat',
        icon: 'simulator',
        headline: 'Unlimited PN CAT simulator',
        description:
          "Mirrors the actual NCSBN-PN computer-adaptive algorithm. 85–205 item range, same interface, instant pass/fail readout.",
      },
      {
        id: 'pn-feat-readiness',
        icon: 'assessment',
        headline: 'PN readiness assessments',
        description:
          "85-question simulations with Low → Very High pass-probability scoring on the PN test plan, not the RN one.",
      },
      {
        id: 'pn-feat-video',
        icon: 'video',
        headline: '70+ hours of PN video',
        description:
          "PN-scope clinical scenarios — long-term care, sub-acute, supervised care, and the pharmacology actually delegated to LPN/LVN.",
      },
      {
        id: 'pn-feat-dashboard',
        icon: 'dashboard',
        headline: 'Performance dashboard',
        description:
          "PN-test-plan-category breakdown of strengths and weaknesses. See where you're losing time before test day.",
      },
      {
        id: 'pn-feat-coaching',
        icon: 'coaching',
        headline: '1-on-1 coaching sessions',
        description:
          "Two strategy sessions included on Sure PASS PN. Direct line to a senior PN-experienced educator.",
      },
      {
        id: 'pn-feat-exit',
        icon: 'exit-exam',
        headline: 'Testavia PN Exit Exam',
        description:
          "Free in Sure PASS PN. Yellow or Green readiness score correlates with first-attempt NCLEX-PN passing in our data.",
      },
      {
        id: 'pn-feat-bridge',
        icon: 'study-plan',
        headline: 'LPN-to-RN bridge discount',
        description:
          "When you complete an LPN-to-RN bridge program, your account converts to NCLEX-RN prep at 50% off. No double-paying.",
      },
      {
        id: 'pn-feat-rationales',
        icon: 'rationales',
        headline: 'Visual rationales for every option',
        description:
          "Each option earns a PN-scope rationale — what an LPN/LVN should do, what's delegated up, and why. Not RN reasoning copy-pasted onto PN questions.",
      },
      {
        id: 'pn-feat-flashcards',
        icon: 'flashcards',
        headline: 'Spaced-repetition flashcards',
        description:
          "Auto-generated from every PN question you miss. Schedules weak PN topics back into rotation so they don't ambush you on test day.",
      },
      {
        id: 'pn-feat-notebook',
        icon: 'notebook',
        headline: 'Digital notebook + highlighter',
        description:
          "Highlight a rationale, drop it into your notebook, search it on test-week prep. Syncs across web + mobile.",
      },
      {
        id: 'pn-feat-planner',
        icon: 'study-plan',
        headline: 'Adaptive PN study planner',
        description:
          "Built around the PN test plan's category weights. Tell us your exam date and weekly hours; we lay it out and re-pace as the dashboard data lands.",
      },
      {
        id: 'pn-feat-mobile',
        icon: 'mobile',
        headline: 'Mobile + web, in sync',
        description:
          "Drill on your phone during clinical breaks, review rationales at home. iOS, Android, and web stay synced.",
      },
    ],
  },
  whoFor: {
    eyebrow: 'Who is this for?',
    headline: 'Is NCLEX-PN prep right for me?',
    subline:
      "Four common PN candidate types. PN prep is not RN prep on a discount — the test plan, scope, and content emphasis are different. So is the candidate.",
    personas: [
      {
        id: 'pn-persona-lpn',
        icon: 'graduate',
        headline: 'LPN program graduate',
        description:
          "Just finished a 12-month LPN program. NCLEX-PN scheduled in the next 4–8 weeks. You want PN-specific content, not RN material trimmed down.",
        recommendedTierId: 'pn-sure-pass',
        recommendedLabel: 'Best fit: Sure PASS PN',
      },
      {
        id: 'pn-persona-lvn',
        icon: 'sparkles',
        headline: 'LVN candidate (CA / TX)',
        description:
          "Same exam, different state title. California and Texas license as LVN — content and test plan are identical to LPN.",
        recommendedTierId: 'pn-sure-pass',
        recommendedLabel: 'Best fit: Sure PASS PN',
      },
      {
        id: 'pn-persona-repeater',
        icon: 'repeat',
        headline: 'PN repeat test taker',
        description:
          "Failed once. You don't need a bigger question bank — you need targeted remediation on the PN test plan and accountability.",
        recommendedTierId: 'pn-sure-pass',
        recommendedLabel: 'Best fit: Sure PASS PN',
      },
      {
        id: 'pn-persona-bridge',
        icon: 'clock',
        headline: 'Bridging to RN later',
        description:
          "LPN now, ADN/BSN bridge planned in 1–2 years. Get your license efficiently, save for what's next. Account converts to RN at 50% off when you bridge.",
        recommendedTierId: 'pn-bundle',
        recommendedLabel: 'Best fit: PN Bundle',
      },
    ],
  },
  whyChoose: {
    headline: 'Why prepare for',
    headlineAccent: 'NCLEX-PN',
    headlineSuffix: 'with us?',
    subline:
      "Built specifically for the PN test plan and the LPN/LVN scope. Not RN material trimmed down — and the price reflects that.",
    benefits: [
      {
        id: 'pn-why-scope',
        icon: 'target',
        outcome: 'PN-scope questions, not recycled RN',
        explainer:
          "1,800 questions written ground-up to the NCSBN PN test plan — Coordinated Care, Safety, Basic Care + Comfort. The scope you'll actually be tested on.",
      },
      {
        id: 'pn-why-price',
        icon: 'sparkles',
        outcome: 'Lowest entry price on the market',
        explainer:
          "PN plans start at $29/30 days — less than half what most providers charge for a PN starter. Save your money for boards, not prep markup.",
      },
      {
        id: 'pn-why-authors',
        icon: 'shield',
        outcome: 'Written by PN-experienced clinicians',
        explainer:
          '18 PN-experienced RN and LPN authors. Every question is reviewed for PN scope — what an LPN/LVN should do, what is delegated up, and why.',
      },
      {
        id: 'pn-why-bridge',
        icon: 'compass',
        outcome: 'Bridge to RN at half price',
        explainer:
          "Plan an LPN-to-RN bridge later? Your account converts to NCLEX-RN prep at 50% off — no double-paying when you upgrade your license.",
      },
    ],
  },
  howItWorks: {
    headline: 'Get started in',
    headlineAccent: '3 steps',
    subline:
      "From signup to your first PN-scope practice question in under 60 seconds — no gated onboarding, no scheduling calls.",
    steps: [
      {
        id: 'pn-step-1',
        title: 'Take the free practice test',
        description:
          'Email + exam date. 50 PN-scope NGN questions. We score you against the actual NCLEX-PN test plan in minutes.',
        meta: 'Takes 60 seconds · no credit card',
      },
      {
        id: 'pn-step-2',
        title: 'Get matched to a plan',
        description:
          'Your diagnostic score routes you to the PN plan most likely to get you a first-try pass. Plans start at $29.',
        meta: 'Personalised match in seconds',
      },
      {
        id: 'pn-step-3',
        title: 'Drill PN-scope questions, daily',
        description:
          'Adaptive planner pulls from PN-test-plan categories. Spaced-repetition flashcards seal what you miss. Drill on phone between shifts.',
        meta: 'Most PN students pass in 4–6 weeks',
      },
    ],
  },
};

const NURSE_PRACTITIONER: Course = {
  id: 'course-nurse-practitioner',
  slug: 'nurse-practitioner',
  parentSlug: null,
  title: 'NP Board Prep — FNP, AGNP, PMHNP | Testavia',
  metaDescription:
    'Where Archer gets 45.9% of NP students to pass, Testavia gets 89%. FNP, AGNP, and PMHNP prep with board-specific content for AANP and ANCC.',
  color: 'rose',
  hero: {
    eyebrow: 'Nurse Practitioner · Board Certification',
    h1: 'Pass your NP boards.',
    h1Accent: 'On the first sit.',
    credibilitySubline:
      'Where the field-leading competitor sees 45.9% pass NP — Testavia students pass at 89%. Verified across FNP, AGNP, and PMHNP cohorts.',
    primaryCta: { label: 'Start free diagnostic', action: 'signup-modal' },
    secondaryCta: { label: 'Pick your specialty', action: 'href', href: '#specialty' },
  },
  statsStrip: [
    { value: '89%', label: 'NP first-sit pass rate', emphasis: true },
    { value: '3,400+', label: 'NP-specific questions' },
    { value: '120+ hrs', label: 'NP video' },
    { value: '5,200+', label: 'NPs prepped' },
  ],
  socialProof: {
    boldNumber: { value: '5,200+', label: 'NPs passed boards with Testavia' },
    passRate: { value: '89%', label: 'first-sit board pass (vs 45.9% at the leading competitor)' },
    featuredQuote: {
      name: 'Dr. Naomi Patel',
      credentials: 'DNP, FNP-BC',
      title: 'Passed AANP first sit, 2025',
      quote: "I tried two other prep services and bombed practice exams. Testavia restructured my reasoning. Passed AANP first sit and I'm now in private practice.",
      photoSrc: STUDENT_PHOTOS[1],
    },
  },
  guarantee: SHARED_GUARANTEE,
  pricingTiers: [
    {
      id: 'np-qbank',
      name: 'NP Q-Bank',
      description: 'Specialty-tagged question bank.',
      features: ['Specialty-specific questions (FNP, AGNP, PMHNP)', 'Unlimited CAT', 'Board-specific filtering (AANP / ANCC)'],
      recommendedFor: 'NPs who want focused practice without video.',
      prices: {
        '90': { sale: 99, original: 159 },
        '180': { sale: 149, original: 219 },
      },
      recommendedDuration: '90',
      cta: { label: 'Pick specialty', action: 'href', href: '#specialty' },
      trustBadges: ['secure-checkout', 'money-back'],
    },
    {
      id: 'np-bundle',
      name: 'NP Bundle',
      badge: 'Most Popular',
      description: 'Q-Bank + specialty video + clinical case library.',
      features: [
        'Specialty Q-Bank',
        '120+ hours of video',
        'Clinical case studies (60+)',
        'Board-specific (AANP or ANCC) study tracks',
        'Two full-length board mocks',
      ],
      recommendedFor: 'Most NP candidates.',
      prices: {
        '90': { sale: 199, original: 299 },
        '180': { sale: 269, original: 399 },
      },
      recommendedDuration: '90',
      cta: { label: 'Start NP Bundle', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation'],
    },
    {
      id: 'np-sure-pass',
      name: 'NP Sure PASS',
      badge: 'Recommended',
      description: 'Full program with Triple Pass Guarantee + 1-on-1 board coaching.',
      features: [
        'Everything in NP Bundle',
        'Unlimited readiness assessments',
        'Triple Pass Guarantee',
        'Three 1-on-1 board prep coaching sessions',
        'AANP-vs-ANCC strategy session',
      ],
      recommendedFor: 'Anyone who wants a guaranteed pass.',
      prices: {
        '90': { sale: 369, original: 549 },
        '180': { sale: 469, original: 699 },
      },
      recommendedDuration: '90',
      cta: { label: 'Get Sure PASS', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation', 'as-seen-in'],
    },
  ],
  comparisonRows: [
    {
      id: 'np-cmp-q',
      label: 'Specialty questions',
      cells: [
        { tierId: 'np-qbank', value: 'Specialty-tagged' },
        { tierId: 'np-bundle', value: 'Specialty + clinical' },
        { tierId: 'np-sure-pass', value: 'All + readiness' },
      ],
    },
    {
      id: 'np-cmp-video',
      label: 'NP video library',
      cells: [
        { tierId: 'np-qbank', value: '—' },
        { tierId: 'np-bundle', value: '120+ hours' },
        { tierId: 'np-sure-pass', value: '120+ hours' },
      ],
    },
    {
      id: 'np-cmp-coach',
      label: 'Board coaching',
      cells: [
        { tierId: 'np-qbank', value: '—' },
        { tierId: 'np-bundle', value: '—' },
        { tierId: 'np-sure-pass', value: '3 sessions' },
      ],
    },
    {
      id: 'np-cmp-guarantee',
      label: 'Pass guarantee',
      cells: [
        { tierId: 'np-qbank', value: '30-day refund' },
        { tierId: 'np-bundle', value: '30-day refund' },
        { tierId: 'np-sure-pass', value: 'Triple guarantee' },
      ],
    },
    {
      id: 'np-cmp-rec',
      label: 'Recommended for',
      cells: [
        { tierId: 'np-qbank', value: 'Confident drillers' },
        { tierId: 'np-bundle', value: 'Most candidates' },
        { tierId: 'np-sure-pass', value: 'Anyone with anxiety' },
      ],
    },
  ],
  faq: baseFaq('nurse-practitioner', [
    { q: 'How is Testavia NP prep different?', a: "We separate FNP, AGNP, and PMHNP into their own content tracks rather than lumping them — and we tag every question by AANP vs ANCC blueprint so you only see what's on your exam." },
    { q: 'Should I take AANP or ANCC?', a: "Depends on specialty and career goal. AANP is more clinical, ANCC is more research/professional-issues weighted. Our AANP-vs-ANCC explainer (in the dashboard) maps which exam fits which job market." },
    { q: 'Why is your pass rate so much higher than competitors?', a: 'Three reasons: specialty-separated content, Sure PASS coaching, and clinical case-study reasoning vs rote memorization. We publish our verified pass rates by specialty annually.' },
    { q: 'Do you cover Pediatric NP or Acute Care NP?', a: 'Phase 2. For now we cover FNP, AGNP, and PMHNP — the three specialties that account for ~80% of NP test takers.' },
    { q: 'How long should I prep?', a: '8–12 weeks is the median for FNP. AGNP and PMHNP can complete in 6–10.' },
    { q: 'How does Triple Pass work for boards?', a: 'Same as RN — fail your specialty board within 90 days of your Sure PASS plan ending and we (1) refund, (2) extend 90 days, (3) give you a free coaching session.' },
    { q: 'Can my employer pay?', a: 'Most employers reimburse NP board prep. We provide invoices, W-9s, and CE-credit certificates where applicable.' },
    { q: 'Are CE credits available?', a: 'Phase 2. Currently NP prep does not carry CE credits — but our CCRN program does, and NP CE credits are coming Q3 2026.' },
    { q: 'Are the videos by NP-credentialed instructors?', a: 'Yes — every video is taught by a board-certified NP in their specialty. See our instructor profiles.' },
    { q: 'What if I fail boards?', a: "If you've completed Sure PASS, the Triple Guarantee triggers automatically. If you've used Bundle, we extend access 60 days for the AANP/ANCC retake at no charge." },
    { q: 'Does this prep apply across states?', a: 'NP boards are national (AANP and ANCC). State licensure is separate but our prep covers everything tested by both national boards.' },
  ]),
  instructors: baseInstructors('nurse-practitioner', [
    { name: 'Dr. Morgan Reyes', credentials: 'DNP, APRN, FNP-BC', specialty: 'FNP — AANP + ANCC', photoSrc: STUDENT_PHOTOS[0], bio: 'Chief Nursing Educator. 8 years FNP private practice + family medicine residency teaching.' },
    { name: 'Dr. Naomi Patel', credentials: 'DNP, FNP-BC', specialty: 'FNP / AGNP — Adult Health', photoSrc: STUDENT_PHOTOS[1], bio: 'AGNP and FNP dual-board. Heads our adult-gerontology track.' },
    { name: 'Dr. Robert Beale', credentials: 'PhD, PMHNP-BC', specialty: 'PMHNP — Psychiatric', photoSrc: STUDENT_PHOTOS[3], bio: 'Psychiatric NP with 15 years clinical. Builds and teaches the entire PMHNP track.' },
  ]),
  caseStudies: baseCaseStudies('nurse-practitioner', [
    { studentName: 'Dr. Naomi P.', beforeScore: 'Failed once with competitor', afterScore: 'Passed AANP first sit', weeks: 10, quote: 'After 5 months elsewhere I switched. Testavia got me there in 10 weeks.', photoSrc: STUDENT_PHOTOS[1] },
    { studentName: 'Daria K.', beforeScore: '62% diagnostic', afterScore: 'Passed AGNP ANCC', weeks: 9, quote: 'AGNP-specific content. The board coaching was worth it on its own.', photoSrc: STUDENT_PHOTOS[2] },
    { studentName: 'James O.', beforeScore: 'New PMHNP grad', afterScore: 'Passed PMHNP ANCC', weeks: 8, quote: "Dr. Beale's psychiatric content is unmatched.", photoSrc: STUDENT_PHOTOS[3] },
  ]),
  relatedCourses: [
    { slug: 'nclex-rn', title: 'NCLEX-RN', blurb: 'For new RNs.' },
    { slug: 'ccrn', title: 'CCRN', blurb: 'For ICU nurses pursuing CCRN.' },
  ],
  exitIntent: SHARED_EXIT_INTENT,
  specialtyTabs: [
    {
      id: 'fnp',
      slug: 'fnp',
      href: '/nurse-practitioner/fnp',
      label: 'FNP',
      board: 'AANP+ANCC',
      questionsCount: 1800,
      priceFrom: 199,
      description: 'Family Nurse Practitioner — both AANP and ANCC pathways.',
      stats: [
        { value: '1,800', label: 'FNP questions' },
        { value: '50+ hrs', label: 'FNP video' },
        { value: '92%', label: 'Pass rate', emphasis: true },
      ],
    },
    {
      id: 'agnp',
      slug: 'agnp',
      href: '/nurse-practitioner/agnp',
      label: 'AGNP',
      board: 'AANP+ANCC',
      questionsCount: 1100,
      priceFrom: 179,
      description: 'Adult-Gerontology Nurse Practitioner — primary care focus.',
      stats: [
        { value: '1,100', label: 'AGNP questions' },
        { value: '40+ hrs', label: 'AGNP video' },
        { value: '88%', label: 'Pass rate', emphasis: true },
      ],
    },
    {
      id: 'pmhnp',
      slug: 'pmhnp',
      href: '/nurse-practitioner/pmhnp',
      label: 'PMHNP',
      board: 'ANCC',
      questionsCount: 900,
      priceFrom: 199,
      description: 'Psychiatric Mental Health Nurse Practitioner — ANCC only.',
      stats: [
        { value: '900', label: 'PMHNP questions' },
        { value: '35+ hrs', label: 'PMHNP video' },
        { value: '87%', label: 'Pass rate', emphasis: true },
      ],
    },
  ],
  boardComparator: {
    headline: 'AANP vs ANCC — which board should you sit?',
    rows: [
      { attribute: 'Style', aanp: 'Clinical-heavy', ancc: 'Mix of clinical + research' },
      { attribute: 'Question count', aanp: '150 (135 scored)', ancc: '175 (150 scored)' },
      { attribute: 'Pass rate (2024)', aanp: '~84%', ancc: '~78%' },
      { attribute: 'Best for', aanp: 'Clinic + practice job markets', ancc: 'Academic + research roles' },
      { attribute: 'PMHNP eligibility', aanp: 'No', ancc: 'Yes' },
      { attribute: 'Cost', aanp: '$315 (members)', ancc: '$295 (members)' },
    ],
  },
};

/* Shared NP-specialty defaults so the three sub-pages stay consistent. */
const NP_SHARED_BOARD_COMPARATOR = NURSE_PRACTITIONER.boardComparator!;

const FNP: Course = {
  id: 'course-fnp',
  slug: 'fnp',
  parentSlug: 'nurse-practitioner',
  title: 'FNP Board Prep — AANP & ANCC | Testavia',
  metaDescription:
    'Family Nurse Practitioner board prep for AANP and ANCC. 1,800 FNP-specific questions, 50+ hours of video, 92% first-sit pass rate.',
  color: 'rose',
  hero: {
    eyebrow: 'FNP · Family Nurse Practitioner',
    h1: 'Pass FNP boards on the first sit.',
    h1Accent: '92% of Testavia FNPs do.',
    credibilitySubline:
      "1,800 FNP-specific questions tagged AANP and ANCC. The Triple Pass Guarantee.",
    primaryCta: { label: 'Free FNP diagnostic', action: 'signup-modal' },
    secondaryCta: { label: 'See pricing', action: 'href', href: '#pricing' },
  },
  statsStrip: [
    { value: '92%', label: 'FNP first-sit pass', emphasis: true },
    { value: '1,800', label: 'FNP questions' },
    { value: '50+ hrs', label: 'FNP video' },
    { value: '2,800+', label: 'FNPs prepped' },
  ],
  socialProof: {
    boldNumber: { value: '2,800+', label: 'FNPs passed boards with Testavia' },
    passRate: { value: '92%', label: 'first-sit FNP board pass' },
    featuredQuote: {
      name: 'Dr. Naomi Patel',
      credentials: 'DNP, FNP-BC',
      title: 'Passed AANP first sit, 2025',
      quote: 'Specialty-separated content was the difference. I stopped wading through PMHNP questions on someone else’s prep.',
      photoSrc: STUDENT_PHOTOS[1],
    },
  },
  guarantee: SHARED_GUARANTEE,
  pricingTiers: [
    {
      id: 'fnp-bundle',
      name: 'FNP Bundle',
      badge: 'Most Popular',
      description: 'Full FNP prep with video, clinical cases, and board mocks.',
      features: ['1,800 FNP questions (AANP/ANCC tagged)', '50+ hours of FNP video', 'Two FNP board mocks', 'Clinical case studies'],
      recommendedFor: 'Most FNP candidates.',
      prices: {
        '90': { sale: 199, original: 299 },
        '180': { sale: 269, original: 399 },
      },
      recommendedDuration: '90',
      cta: { label: 'Start FNP Bundle', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation'],
    },
    {
      id: 'fnp-sure-pass',
      name: 'FNP Sure PASS',
      badge: 'Recommended',
      description: 'Full program + Triple Pass + 3 board coaching sessions.',
      features: ['Everything in FNP Bundle', 'Unlimited readiness assessments', 'Three 1-on-1 board coaching sessions', 'AANP-vs-ANCC strategy session', 'Triple Pass Guarantee'],
      recommendedFor: 'Anyone who wants a guaranteed pass.',
      prices: {
        '90': { sale: 369, original: 549 },
        '180': { sale: 469, original: 699 },
      },
      recommendedDuration: '90',
      cta: { label: 'Get Sure PASS', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation', 'as-seen-in'],
    },
  ],
  comparisonRows: [
    { id: 'fnp-cmp-q', label: 'FNP questions', cells: [{ tierId: 'fnp-bundle', value: '1,800' }, { tierId: 'fnp-sure-pass', value: '1,800 + readiness' }] },
    { id: 'fnp-cmp-video', label: 'FNP video', cells: [{ tierId: 'fnp-bundle', value: '50+ hours' }, { tierId: 'fnp-sure-pass', value: '50+ hours' }] },
    { id: 'fnp-cmp-coach', label: 'Board coaching', cells: [{ tierId: 'fnp-bundle', value: '—' }, { tierId: 'fnp-sure-pass', value: '3 sessions' }] },
    { id: 'fnp-cmp-guarantee', label: 'Pass guarantee', cells: [{ tierId: 'fnp-bundle', value: '30-day refund' }, { tierId: 'fnp-sure-pass', value: 'Triple guarantee' }] },
  ],
  faq: baseFaq('fnp', [
    { q: 'AANP or ANCC for FNP?', a: 'AANP is more clinical and faster; ANCC is broader with research and professional-issues content. Most clinic-bound FNPs choose AANP. We help you decide in your first 1-on-1 session.' },
    { q: 'How long to prep for FNP boards?', a: '8–12 weeks is median. The Sure PASS coaching usually compresses this to 6–8.' },
    { q: 'Are your questions written by FNPs?', a: 'Yes — every FNP question is authored or reviewed by a board-certified FNP, including Dr. Reyes (DNP, FNP-BC) and Dr. Patel (DNP, FNP-BC).' },
    { q: 'How does the Triple Guarantee apply?', a: 'Fail FNP boards within 90 days of your Sure PASS plan ending and we refund, extend 90 days free, and give you a free coaching session.' },
    { q: 'Are CE credits included?', a: 'Not yet — coming Q3 2026. Currently FNP prep does not carry CE credits.' },
    { q: 'Can I prep both AANP and ANCC?', a: 'Yes — questions are tagged for both. Most students focus one but the content covers both blueprints.' },
    { q: 'Do you cover prescribing pharmacology?', a: 'Yes — full FNP pharmacology including controlled substances, antibiotic selection, and prescribing for special populations.' },
    { q: 'What if I’m a new graduate vs experienced?', a: 'Self-paced. Sure PASS coaching tailors the plan to your background.' },
    { q: 'Mobile prep?', a: 'iOS + Android. Most FNPs prep on phone between clinic shifts.' },
    { q: 'Is the content updated?', a: 'Refreshed quarterly. Major updates ship within 30 days of any AANP or ANCC blueprint change.' },
  ]),
  instructors: baseInstructors('fnp', [
    { name: 'Dr. Morgan Reyes', credentials: 'DNP, APRN, FNP-BC', specialty: 'FNP — Primary Care', photoSrc: STUDENT_PHOTOS[0], bio: 'Chief Nursing Educator. 8 years FNP private practice + residency teaching.' },
    { name: 'Dr. Naomi Patel', credentials: 'DNP, FNP-BC', specialty: 'FNP — Adult & Family', photoSrc: STUDENT_PHOTOS[1], bio: 'Dual-board AGNP/FNP. Heads adult-gerontology overlap content.' },
  ]),
  caseStudies: baseCaseStudies('fnp', [
    { studentName: 'Dr. Naomi P.', beforeScore: 'Failed once with competitor', afterScore: 'Passed AANP first sit', weeks: 10, quote: 'Switched at month 5. Passed at month 7.', photoSrc: STUDENT_PHOTOS[1] },
    { studentName: 'Tess M.', beforeScore: '60% diagnostic', afterScore: 'Passed ANCC first sit', weeks: 9, quote: 'The 1-on-1 coaching turned around my reasoning.', photoSrc: STUDENT_PHOTOS[2] },
    { studentName: 'Carlos V.', beforeScore: 'New FNP grad', afterScore: 'Passed AANP first sit', weeks: 8, quote: 'Direct, clinical, no fluff. 1,800 questions was the right amount.', photoSrc: STUDENT_PHOTOS[3] },
  ]),
  relatedCourses: [
    { slug: 'nurse-practitioner', title: 'NP Hub', blurb: 'See AGNP and PMHNP options.' },
    { slug: 'agnp', title: 'AGNP', blurb: 'Adult-Gerontology — primary care focus.' },
  ],
  exitIntent: SHARED_EXIT_INTENT,
  boardComparator: NP_SHARED_BOARD_COMPARATOR,
};

const AGNP: Course = {
  id: 'course-agnp',
  slug: 'agnp',
  parentSlug: 'nurse-practitioner',
  title: 'AGNP Board Prep — AANP & ANCC | Testavia',
  metaDescription:
    'Adult-Gerontology Nurse Practitioner board prep — AANP and ANCC. 1,100 AGNP-specific questions, 40+ hours of video, 88% first-sit pass.',
  color: 'amber',
  hero: {
    eyebrow: 'AGNP · Adult-Gerontology Nurse Practitioner',
    h1: 'Pass AGNP boards.',
    h1Accent: 'Built for adult-care specialists.',
    credibilitySubline:
      '1,100 AGNP-specific questions. 88% first-sit pass. Triple Pass Guarantee.',
    primaryCta: { label: 'Free AGNP diagnostic', action: 'signup-modal' },
    secondaryCta: { label: 'See pricing', action: 'href', href: '#pricing' },
  },
  statsStrip: [
    { value: '88%', label: 'AGNP first-sit pass', emphasis: true },
    { value: '1,100', label: 'AGNP questions' },
    { value: '40+ hrs', label: 'AGNP video' },
    { value: '1,400+', label: 'AGNPs prepped' },
  ],
  socialProof: {
    boldNumber: { value: '1,400+', label: 'AGNPs passed with Testavia' },
    passRate: { value: '88%', label: 'first-sit AGNP board pass' },
    featuredQuote: {
      name: 'Daria Kowalski',
      credentials: 'AGNP-BC',
      title: 'Passed ANCC first sit, 2025',
      quote: 'AGNP-specific videos. I didn’t have to wade through pediatric content I’d never test on.',
      photoSrc: STUDENT_PHOTOS[2],
    },
  },
  guarantee: SHARED_GUARANTEE,
  pricingTiers: [
    {
      id: 'agnp-bundle',
      name: 'AGNP Bundle',
      badge: 'Most Popular',
      description: 'Full AGNP prep with video and board mocks.',
      features: ['1,100 AGNP questions', '40+ hours video', 'Two AGNP board mocks', 'Clinical case studies'],
      recommendedFor: 'Most AGNP candidates.',
      prices: {
        '90': { sale: 179, original: 269 },
        '180': { sale: 239, original: 359 },
      },
      recommendedDuration: '90',
      cta: { label: 'Start AGNP Bundle', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation'],
    },
    {
      id: 'agnp-sure-pass',
      name: 'AGNP Sure PASS',
      badge: 'Recommended',
      description: 'Full program + Triple Pass + 3 coaching sessions.',
      features: ['Everything in AGNP Bundle', 'Unlimited readiness', 'Three 1-on-1 sessions', 'AANP-vs-ANCC strategy', 'Triple Pass Guarantee'],
      recommendedFor: 'Anyone who wants a guaranteed pass.',
      prices: {
        '90': { sale: 349, original: 519 },
        '180': { sale: 449, original: 669 },
      },
      recommendedDuration: '90',
      cta: { label: 'Get Sure PASS', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation', 'as-seen-in'],
    },
  ],
  comparisonRows: [
    { id: 'agnp-cmp-q', label: 'AGNP questions', cells: [{ tierId: 'agnp-bundle', value: '1,100' }, { tierId: 'agnp-sure-pass', value: '1,100 + readiness' }] },
    { id: 'agnp-cmp-video', label: 'AGNP video', cells: [{ tierId: 'agnp-bundle', value: '40+ hours' }, { tierId: 'agnp-sure-pass', value: '40+ hours' }] },
    { id: 'agnp-cmp-coach', label: 'Board coaching', cells: [{ tierId: 'agnp-bundle', value: '—' }, { tierId: 'agnp-sure-pass', value: '3 sessions' }] },
    { id: 'agnp-cmp-guarantee', label: 'Pass guarantee', cells: [{ tierId: 'agnp-bundle', value: '30-day refund' }, { tierId: 'agnp-sure-pass', value: 'Triple guarantee' }] },
  ],
  faq: baseFaq('agnp', [
    { q: 'What does AGNP cover?', a: 'Adult-gerontology primary care — patients age 13 to end of life. Focus on chronic disease management, geriatrics, and adult acute care.' },
    { q: 'AANP or ANCC for AGNP?', a: 'AGNP-AANP is more clinical, ANCC is broader. Most clinic-bound AGNPs sit AANP.' },
    { q: 'How long to prep?', a: '6–10 weeks is median for AGNP.' },
    { q: 'Is geriatrics over-represented?', a: 'About 40% of test items are geriatric-focused. Our content matches.' },
    { q: 'What about acute care?', a: 'AGNP-Primary covers chronic adult care. AGNP-Acute (different exam) is on roadmap for Phase 2.' },
    { q: 'Does Triple Guarantee apply?', a: 'Yes — same as RN. Fail within 90 days of Sure PASS ending: refund, extend, coach.' },
    { q: 'CE credits?', a: 'Coming Q3 2026.' },
    { q: 'Can I retake?', a: 'Yes — AANP allows 3 attempts/year, ANCC 3/year. Sure PASS extends free for one retake within 90 days.' },
    { q: 'Mobile?', a: 'iOS + Android.' },
    { q: 'Bulk pricing for fellowship cohorts?', a: 'Yes — 5+ candidates from a fellowship get 25% off. Email partners@testavia.com.' },
  ]),
  instructors: baseInstructors('agnp', [
    { name: 'Dr. Naomi Patel', credentials: 'DNP, FNP-BC, AGNP-BC', specialty: 'AGNP — Adult Primary', photoSrc: STUDENT_PHOTOS[1], bio: 'Dual-board AGNP / FNP. Owns the AGNP track end to end.' },
    { name: 'Dr. Imani Carter', credentials: 'DNP, RN, AGACNP', specialty: 'AGNP — Geriatrics', photoSrc: STUDENT_PHOTOS[0], bio: 'Geriatrics specialist. 12 years long-term care.' },
  ]),
  caseStudies: baseCaseStudies('agnp', [
    { studentName: 'Daria K.', beforeScore: '62% diagnostic', afterScore: 'Passed ANCC first sit', weeks: 9, quote: 'AGNP-specific. Coaching changed my reasoning.', photoSrc: STUDENT_PHOTOS[2] },
    { studentName: 'Lana W.', beforeScore: '58% diagnostic', afterScore: 'Passed AANP first sit', weeks: 8, quote: 'Geriatrics content was the strongest I’ve seen.', photoSrc: STUDENT_PHOTOS[1] },
    { studentName: 'Marcus G.', beforeScore: 'New AGNP grad', afterScore: 'Passed AANP', weeks: 7, quote: 'Compact and tight. Exactly what I needed.', photoSrc: STUDENT_PHOTOS[3] },
  ]),
  relatedCourses: [
    { slug: 'nurse-practitioner', title: 'NP Hub', blurb: 'See FNP and PMHNP options.' },
    { slug: 'fnp', title: 'FNP', blurb: 'Family Nurse Practitioner — broader primary care.' },
  ],
  exitIntent: SHARED_EXIT_INTENT,
  boardComparator: NP_SHARED_BOARD_COMPARATOR,
};

const PMHNP: Course = {
  id: 'course-pmhnp',
  slug: 'pmhnp',
  parentSlug: 'nurse-practitioner',
  title: 'PMHNP Board Prep — ANCC | Testavia',
  metaDescription:
    'Psychiatric Mental Health Nurse Practitioner board prep — ANCC. 900 PMHNP-specific questions, 35+ hours of video, 87% first-sit pass.',
  color: 'sky',
  hero: {
    eyebrow: 'PMHNP · Psychiatric Mental Health',
    h1: 'Pass PMHNP boards.',
    h1Accent: 'With content that respects the patient.',
    credibilitySubline:
      '900 PMHNP-specific questions. 87% first-sit pass. Triple Pass Guarantee.',
    primaryCta: { label: 'Free PMHNP diagnostic', action: 'signup-modal' },
    secondaryCta: { label: 'See pricing', action: 'href', href: '#pricing' },
  },
  statsStrip: [
    { value: '87%', label: 'PMHNP first-sit pass', emphasis: true },
    { value: '900', label: 'PMHNP questions' },
    { value: '35+ hrs', label: 'PMHNP video' },
    { value: '1,000+', label: 'PMHNPs prepped' },
  ],
  socialProof: {
    boldNumber: { value: '1,000+', label: 'PMHNPs passed with Testavia' },
    passRate: { value: '87%', label: 'first-sit PMHNP ANCC pass' },
    featuredQuote: {
      name: 'James Okafor',
      credentials: 'PMHNP-BC',
      title: 'Passed ANCC first sit, 2025',
      quote: 'Dr. Beale’s psychiatric content is the best I’ve seen anywhere. Therapeutic communication finally clicked.',
      photoSrc: STUDENT_PHOTOS[3],
    },
  },
  guarantee: SHARED_GUARANTEE,
  pricingTiers: [
    {
      id: 'pmhnp-bundle',
      name: 'PMHNP Bundle',
      badge: 'Most Popular',
      description: 'Full PMHNP prep with psych content.',
      features: ['900 PMHNP questions (ANCC)', '35+ hours of psych video', 'Two PMHNP board mocks', 'Therapeutic communication labs'],
      recommendedFor: 'Most PMHNP candidates.',
      prices: {
        '90': { sale: 199, original: 299 },
        '180': { sale: 269, original: 399 },
      },
      recommendedDuration: '90',
      cta: { label: 'Start PMHNP Bundle', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation'],
    },
    {
      id: 'pmhnp-sure-pass',
      name: 'PMHNP Sure PASS',
      badge: 'Recommended',
      description: 'Full program + Triple Pass + 3 coaching sessions with Dr. Beale.',
      features: ['Everything in PMHNP Bundle', 'Unlimited readiness', 'Three 1-on-1 with Dr. Beale', 'Triple Pass Guarantee'],
      recommendedFor: 'Anyone wanting a guaranteed pass.',
      prices: {
        '90': { sale: 369, original: 549 },
        '180': { sale: 469, original: 699 },
      },
      recommendedDuration: '90',
      cta: { label: 'Get Sure PASS', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation', 'as-seen-in'],
    },
  ],
  comparisonRows: [
    { id: 'pmh-cmp-q', label: 'PMHNP questions', cells: [{ tierId: 'pmhnp-bundle', value: '900' }, { tierId: 'pmhnp-sure-pass', value: '900 + readiness' }] },
    { id: 'pmh-cmp-video', label: 'Psych video', cells: [{ tierId: 'pmhnp-bundle', value: '35+ hours' }, { tierId: 'pmhnp-sure-pass', value: '35+ hours' }] },
    { id: 'pmh-cmp-coach', label: 'Coaching with Dr. Beale', cells: [{ tierId: 'pmhnp-bundle', value: '—' }, { tierId: 'pmhnp-sure-pass', value: '3 sessions' }] },
    { id: 'pmh-cmp-guarantee', label: 'Pass guarantee', cells: [{ tierId: 'pmhnp-bundle', value: '30-day refund' }, { tierId: 'pmhnp-sure-pass', value: 'Triple guarantee' }] },
  ],
  faq: baseFaq('pmhnp', [
    { q: 'PMHNP is ANCC only — why?', a: 'AANP does not currently offer a PMHNP exam. ANCC is the sole certifying body for psychiatric NP.' },
    { q: 'How long to prep?', a: '6–10 weeks is median for PMHNP. Some students finish in 4–6.' },
    { q: 'Is therapeutic communication tested?', a: 'Yes — about 25% of items. Our therapeutic-communication labs walk through real patient encounters with rationales.' },
    { q: 'Pediatric psych?', a: 'Yes — PMHNP scope covers across the lifespan. Our pediatric psych module is 6 hours of video + 90 questions.' },
    { q: 'Psychopharmacology depth?', a: 'Comprehensive. Every major class with side-effect profiles, contraindications, and prescribing logic.' },
    { q: 'Does Triple Guarantee apply?', a: 'Yes — fail within 90 days of Sure PASS ending: refund, extend, coach.' },
    { q: 'CE credits?', a: 'Coming Q3 2026.' },
    { q: 'Can I retake ANCC?', a: 'ANCC allows 3 attempts/year. Sure PASS extends free for one retake within 90 days.' },
    { q: 'Mobile?', a: 'iOS + Android.' },
  ]),
  instructors: baseInstructors('pmhnp', [
    { name: 'Dr. Robert Beale', credentials: 'PhD, PMHNP-BC', specialty: 'PMHNP — Full board scope', photoSrc: STUDENT_PHOTOS[3], bio: '15 years psychiatric NP. Builds and teaches the entire PMHNP track.' },
    { name: 'Dr. Lia Brennan', credentials: 'DNP, PMHNP-BC', specialty: 'PMHNP — Pediatric Psych', photoSrc: STUDENT_PHOTOS[1], bio: 'Pediatric psychiatric NP. Owns the lifespan pediatric psych module.' },
  ]),
  caseStudies: baseCaseStudies('pmhnp', [
    { studentName: 'James O.', beforeScore: 'New PMHNP grad', afterScore: 'Passed ANCC first sit', weeks: 8, quote: 'Dr. Beale’s sessions made therapeutic communication visceral.', photoSrc: STUDENT_PHOTOS[3] },
    { studentName: 'Riley B.', beforeScore: '62% diagnostic', afterScore: 'Passed ANCC first sit', weeks: 9, quote: 'Pediatric psych module was the best I’ve seen.', photoSrc: STUDENT_PHOTOS[1] },
    { studentName: 'Mark Y.', beforeScore: 'Failed once', afterScore: 'Passed ANCC retake', weeks: 6, quote: 'Sure PASS coaching plus the psychopharm video library.', photoSrc: STUDENT_PHOTOS[2] },
  ]),
  relatedCourses: [
    { slug: 'nurse-practitioner', title: 'NP Hub', blurb: 'See FNP and AGNP options.' },
  ],
  exitIntent: SHARED_EXIT_INTENT,
  boardComparator: NP_SHARED_BOARD_COMPARATOR,
};

const CCRN: Course = {
  id: 'course-ccrn',
  slug: 'ccrn',
  parentSlug: null,
  title: 'CCRN Prep — Earn 13.75 CE Credits Included | Testavia',
  metaDescription:
    'CCRN exam prep with 13.75 ANCC-accredited CE credits included. 1,200 ICU-specific questions, 18+ hours of video, employer reimbursement supported.',
  color: 'amber',
  hero: {
    eyebrow: 'CCRN · Critical Care Certification + 13.75 CE Credits',
    h1: 'Earn your CCRN — and 13.75 CE credits.',
    h1Accent: 'For ICU nurses, by ICU nurses.',
    credibilitySubline:
      'Pass the CCRN. Earn 13.75 ANCC-accredited contact hours. Most hospitals reimburse the full cost.',
    primaryCta: { label: 'Get started free', action: 'signup-modal' },
    secondaryCta: { label: 'See pricing', action: 'href', href: '#pricing' },
  },
  statsStrip: [
    { value: '13.75', label: 'CE credits included', emphasis: true },
    { value: '1,200', label: 'CCRN questions' },
    { value: '18+ hrs', label: 'ICU video' },
    { value: '4,800+', label: 'ICU nurses certified' },
  ],
  socialProof: {
    boldNumber: { value: '4,800+', label: 'ICU nurses earned CCRN with Testavia' },
    passRate: { value: '93%', label: 'first-sit CCRN pass' },
    featuredQuote: {
      name: 'Sloane Reyes',
      credentials: 'BSN, RN, CCRN',
      title: 'CCRN passed, 2025 | Cleveland Clinic ICU',
      quote: 'My hospital reimbursed every dollar. The ICU-specific case studies were on-point — exactly the kind of patients I see every shift.',
      photoSrc: STUDENT_PHOTOS[0],
    },
  },
  guarantee: {
    badgeText: 'CCRN Pass + CE Guarantee',
    headline: 'Pass CCRN — and earn your 13.75 CE credits — or your money back.',
    bullets: [
      'Complete the program and sit your CCRN within 120 days.',
      "Don't pass? Full refund and 90-day free extension.",
      'CE certificate downloadable immediately on completion.',
    ],
  },
  pricingTiers: [
    {
      id: 'ccrn-combo',
      name: 'CCRN Combo',
      badge: 'Most Popular',
      description: 'The full CCRN program + 13.75 CE credits + employer-ready certificate.',
      features: [
        '1,200 CCRN-specific questions',
        '18+ hours of ICU-focused video',
        '13.75 ANCC-accredited CE credits',
        'Two full-length CCRN mocks',
        'Employer-ready CE certificate (downloadable PDF)',
      ],
      recommendedFor: 'Most ICU nurses — covers everything.',
      prices: {
        '90': { sale: 89, original: 149 },
        '180': { sale: 119, original: 199 },
      },
      recommendedDuration: '90',
      cta: { label: 'Start CCRN Combo', action: 'signup-modal' },
      trustBadges: ['secure-checkout', 'money-back', 'accreditation', 'as-seen-in'],
    },
    {
      id: 'ccrn-group',
      name: 'CCRN Group (5+ nurses)',
      badge: 'Recommended',
      description: 'Bulk pricing for hospital ICU cohorts. Invoice billing supported.',
      features: [
        'Everything in CCRN Combo for each nurse',
        'Unit dashboard for the manager',
        'Group accountability + check-in calls',
        'Hospital W-9 and invoice supported',
      ],
      recommendedFor: 'ICU managers buying for cohorts.',
      prices: {
        '90': { sale: 69, original: 139 },
      },
      recommendedDuration: '90',
      cta: { label: 'Request group quote', action: 'href', href: '/for-schools' },
      trustBadges: ['secure-checkout', 'accreditation', 'as-seen-in'],
    },
  ],
  comparisonRows: [
    { id: 'ccrn-cmp-q', label: 'CCRN questions', cells: [{ tierId: 'ccrn-combo', value: '1,200' }, { tierId: 'ccrn-group', value: '1,200 per nurse' }] },
    { id: 'ccrn-cmp-ce', label: 'CE credits', cells: [{ tierId: 'ccrn-combo', value: '13.75' }, { tierId: 'ccrn-group', value: '13.75 per nurse' }] },
    { id: 'ccrn-cmp-mocks', label: 'CCRN mocks', cells: [{ tierId: 'ccrn-combo', value: '2 mocks' }, { tierId: 'ccrn-group', value: '2 mocks per nurse' }] },
    { id: 'ccrn-cmp-billing', label: 'Hospital invoice', cells: [{ tierId: 'ccrn-combo', value: 'Receipt' }, { tierId: 'ccrn-group', value: 'Full invoice + W-9' }] },
    { id: 'ccrn-cmp-rec', label: 'Recommended for', cells: [{ tierId: 'ccrn-combo', value: 'Individual nurses' }, { tierId: 'ccrn-group', value: 'ICU teams of 5+' }] },
  ],
  faq: baseFaq('ccrn', [
    { q: 'How many CE credits do I earn?', a: '13.75 ANCC-accredited contact hours, awarded on completion of the full program. Certificate downloadable from your dashboard.' },
    { q: 'Will my hospital reimburse this?', a: "Yes — most hospitals reimburse CCRN prep as continuing education. We provide a downloadable receipt + W-9. Submit them with your hospital's CE/tuition reimbursement form." },
    { q: 'Is this content updated for 2026 CCRN?', a: 'Yes — content matches the AACN 2026 CCRN exam blueprint.' },
    { q: 'How long to prep?', a: '8–12 weeks is median for full-time ICU nurses.' },
    { q: 'Are the case studies real ICU scenarios?', a: 'Every case study is built from a deidentified real ICU patient. Reviewed by Dr. Imani Carter (DNP, AGACNP, ICU 12 years).' },
    { q: 'Cardiology depth?', a: 'Comprehensive — ECG interpretation, hemodynamics, IABP, ECMO, CRRT. Cardiology is ~25% of the CCRN exam.' },
    { q: 'Does my CE need to be approved by my state?', a: 'ANCC accreditation is accepted by all 50 state boards.' },
    { q: 'Can I sit CCRN before completing the program?', a: 'You can — but our score-improvement guarantee requires program completion first.' },
    { q: 'Is there a CCRN-K (knowledge professional) version?', a: 'Currently we focus on CCRN (clinical). CCRN-K is on the roadmap for Phase 2.' },
    { q: 'Mobile?', a: 'iOS + Android.' },
    { q: 'Group pricing for my unit?', a: 'Yes — 5+ nurses get 25% off and we invoice the hospital directly. Email partners@testavia.com.' },
  ]),
  instructors: baseInstructors('ccrn', [
    { name: 'Dr. Imani Carter', credentials: 'DNP, RN, AGACNP', specialty: 'CCRN — Critical Care + ECG', photoSrc: STUDENT_PHOTOS[1], bio: '12 years ICU. Builds and teaches the full CCRN curriculum.' },
    { name: 'Sloane Reyes', credentials: 'BSN, RN, CCRN', specialty: 'CCRN — Cardiology', photoSrc: STUDENT_PHOTOS[0], bio: 'Active ICU nurse at Cleveland Clinic. Teaches the cardiology module with current case examples.' },
  ]),
  caseStudies: baseCaseStudies('ccrn', [
    { studentName: 'Sloane R.', beforeScore: '70% diagnostic', afterScore: 'Passed CCRN', weeks: 10, quote: 'Hospital reimbursed every dollar.', photoSrc: STUDENT_PHOTOS[0] },
    { studentName: 'Pat O.', beforeScore: '65% diagnostic', afterScore: 'Passed CCRN', weeks: 12, quote: 'CRRT module was the best I’ve seen anywhere.', photoSrc: STUDENT_PHOTOS[2] },
    { studentName: 'Janet F.', beforeScore: 'New ICU nurse', afterScore: 'Passed CCRN', weeks: 14, quote: 'Took my time. The 13.75 CE credits were a bonus.', photoSrc: STUDENT_PHOTOS[3] },
  ]),
  relatedCourses: [
    { slug: 'nclex-rn', title: 'NCLEX-RN', blurb: 'For new RNs.' },
    { slug: 'nurse-practitioner', title: 'Nurse Practitioner', blurb: "When you're ready for advanced practice." },
  ],
  exitIntent: SHARED_EXIT_INTENT,
  ceCredits: {
    contactHours: 13.75,
    accreditation: 'ANCC-accredited Continuing Nursing Education',
    badgeImageAlt: 'ANCC accreditation seal — 13.75 contact hours',
  },
  employerReimbursement: {
    headline: 'Get reimbursed by your hospital.',
    description:
      'Most hospitals reimburse CCRN prep as continuing education. We make it easy to submit.',
    bullets: [
      'Receipt with itemized CE breakdown',
      'W-9 on request',
      'CE certificate emailed and downloadable from dashboard',
      'ANCC accreditation number on every certificate',
    ],
    downloadLabel: 'Download a sample reimbursement packet',
    downloadHref: '/for-schools#ccrn-reimbursement',
  },
  careerRoi: {
    headline: 'CCRN-certified ICU nurses earn $7,800 more per year on average.',
    avgSalaryLift: '+$7,800 / yr',
    description:
      'CCRN is the most-requested ICU certification across major US health systems. Most hospitals offer a 5–8% pay differential.',
    bullets: [
      'Average ICU pay differential: $3.10/hour',
      'Eligible for charge / clinical educator promotion',
      'Required for many CRNA and ACNP applications',
      'Recertification: $200 / 3 years (we offer recert prep too)',
    ],
  },
};

/* ------------------------------------------------------------------
 * Export the canonical list. Order doesn't matter for slug lookup
 * but matters for the /courses index page rendering.
 * ------------------------------------------------------------------ */

export const MOCK_COURSES: readonly Course[] = [
  PRE_NURSING,
  TEAS_7,
  HESI_A2,
  NURSING_SCHOOL,
  NCLEX_RN,
  NCLEX_PN,
  NURSE_PRACTITIONER,
  FNP,
  AGNP,
  PMHNP,
  CCRN,
];

void TRUST_BADGES_DEFAULT;
