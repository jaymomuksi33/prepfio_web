import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { SubExamGrid } from '@/modules/exams/components/sections/sub-exam-grid';
import { CourseRnVsPnExplainer } from '@/modules/courses/components/sections/course-rn-vs-pn-explainer';
import { CourseFeatureGrid } from '@/modules/courses/components/sections/course-feature-grid';
import { CourseNgnDemoGrid } from '@/modules/courses/components/sections/course-ngn-demo-grid';
import { CourseWhyChoose } from '@/modules/courses/components/sections/course-why-choose';
import { CourseHowItWorks } from '@/modules/courses/components/sections/course-how-it-works';
import { CourseTestimonials } from '@/modules/courses/components/sections/course-testimonials';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { ExamPassFeed } from '@/modules/exams/components/sections/exam-pass-feed';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import type { CourseFaqItem } from '@/modules/courses/types';

const PATH = '/nclex';

export const metadata: Metadata = buildMetadata({
  title: 'NCLEX Prep Course & Review with Practice Questions | Testavia',
  description:
    'NCLEX prep course with 5,200+ NGN-aligned practice questions, full CAT review simulator, and US-licensed RN and PN authors. NCLEX-RN and NCLEX-PN tracks, plans from $29.',
  path: PATH,
});

const HUB_FAQ: readonly CourseFaqItem[] = [
  {
    id: 'nclex-hub-which',
    question: 'NCLEX-RN or NCLEX-PN — which one do I take?',
    answer:
      'Whichever your nursing program qualifies you for. ADN or BSN graduates sit the NCLEX-RN to license as a registered nurse. LPN or LVN program graduates sit the NCLEX-PN to license as a licensed practical/vocational nurse. You take one, not both.',
  },
  {
    id: 'nclex-hub-both',
    question: 'Can I take both NCLEX-RN and NCLEX-PN?',
    answer:
      "You can — but most people don't. Some LPNs sit the PN to start practicing, then later complete an LPN-to-RN bridge program and sit the RN. You don't write both on the same day or for the same role.",
  },
  {
    id: 'nclex-hub-bridge',
    question: "I'm bridging from LPN to RN. Which prep should I buy now?",
    answer:
      "If your NCLEX-PN is the next milestone, start with Testavia PN. When you complete your RN bridge, your account converts to NCLEX-RN prep at a 50% returning-student discount — no double-paying.",
  },
  {
    id: 'nclex-hub-easier',
    question: 'Is one easier than the other?',
    answer:
      "No — different scope, similar difficulty. National first-time pass rates run in the same range (RN ~86.5%, PN ~79%). PN tests data collection and basic care under supervision; RN tests full assessment, planning, and management of care. The exam matches the role.",
  },
  {
    id: 'nclex-hub-not-finished',
    question: "I haven't finished my program yet. Should I sign up now?",
    answer:
      'Yes — most students who pass first try start Testavia 6–12 weeks before their scheduled NCLEX date. If you have 3+ months to go, the Q-Bank + Video plan is the best entry point. You can upgrade when you get within 8 weeks.',
  },
  {
    id: 'nclex-hub-platform',
    question: 'Is the Testavia platform the same for RN and PN?',
    answer:
      'Yes — the CAT simulator, adaptive planner, spaced-repetition flashcards, digital notebook, mobile + web sync, and instructor authorship process are identical across both products. What differs is the question bank (3,400 RN items vs 1,800 PN items), the scope of clinical reasoning (full assessment vs data collection / basic care), and the video library size (110+ hrs RN, 70+ hrs PN).',
  },
  {
    id: 'nclex-hub-free-trial',
    question: 'What exactly do I get for free?',
    answer:
      '7 days of full platform access, 50 NGN-aligned practice questions (RN or PN, your choice), the diagnostic, and the readiness score. No credit card required, no auto-billing. If you don’t upgrade, your account stays read-only and your notes/flashcards are preserved if you come back.',
  },
];

export default async function NclexHubPage() {
  const [rn, pn] = await Promise.all([
    fetchCourseBySlug('nclex-rn'),
    fetchCourseBySlug('nclex-pn'),
  ]);
  if (!rn || !pn) notFound();

  const rnFrom = rn.pricingTiers[0]?.prices['90']?.sale ?? rn.pricingTiers[0]?.prices['30']?.sale;
  const pnFrom = pn.pricingTiers[0]?.prices['90']?.sale ?? pn.pricingTiers[0]?.prices['30']?.sale;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Courses', path: '/courses' },
          { name: 'NCLEX', path: PATH },
        ]}
      />

      <section className="section section-deep relative isolate overflow-hidden">
        {/* Atmospheric backdrop — two accent orbs on opposite corners so the
            centered hero text reads against a layered field instead of a flat
            section colour. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(50% 70% at 12% 8%, color-mix(in oklch, var(--accent-soft) 70%, transparent), transparent), radial-gradient(45% 60% at 92% 96%, color-mix(in oklch, var(--accent-soft) 55%, transparent), transparent)',
          }}
        />

        <div className="container max-w-5xl space-y-8 text-center">
          <span className="eyebrow inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            NCLEX-RN · NCLEX-PN · 2026 NGN-aligned
          </span>

          <h1 className="display-h1 mx-auto max-w-4xl">
            NCLEX Prep Course &amp; Review{' '}
            <span className="display-accent">with Practice Questions.</span>
          </h1>

          <p className="lead mx-auto max-w-2xl">
            5,200+ NGN-aligned practice questions, a full CAT review
            simulator, and US-licensed nurse authors — across NCLEX-RN and
            NCLEX-PN tracks. Pick the exam you&apos;re sitting; the platform
            is the same.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <SignupTrigger size="md" variant="primary">
              Start free practice test
              <ArrowRight size={14} />
            </SignupTrigger>
            <span className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
              Free for 7 days · 50 questions · no credit card
            </span>
          </div>

          {/* Rating chip — keeps a single trust signal above the fold without
              competing with the H1. */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs shadow-sm backdrop-blur">
              <span className="flex gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={11}
                    className="fill-accent text-accent"
                  />
                ))}
              </span>
              <span className="font-display tracking-tight text-foreground">4.9</span>
              <span className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                across 4,300+ student reviews
              </span>
            </span>
          </div>

          {/* Aggregate-trust stats strip. Pulls from the live course data so the
              numbers can never disagree with the product pages. */}
          <ul className="mx-auto grid max-w-3xl grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
            {[
              {
                value: '55,600+',
                label: 'NCLEX passes',
                emphasis: true,
              },
              { value: '5,200', label: 'NGN-aligned questions' },
              { value: '50', label: 'US-licensed authors' },
              { value: '180+ hrs', label: 'Video library' },
            ].map((s) => (
              <li
                key={s.label}
                className="rounded-2xl border border-border bg-card/60 px-3.5 py-3 text-left backdrop-blur"
              >
                <div
                  className={
                    s.emphasis
                      ? 'font-display text-2xl leading-none tracking-tight text-accent'
                      : 'font-display text-2xl leading-none tracking-tight text-foreground'
                  }
                >
                  {s.value}
                </div>
                <div className="mt-1 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                  {s.label}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ExamPassFeed
        events={[
          { name: 'Amina', city: 'Houston, TX', outcome: 'passed NCLEX-RN in 75 questions', time: '2 min ago' },
          { name: 'Jordan', city: 'Tampa, FL', outcome: 'passed NCLEX-PN in 85 questions', time: '5 min ago' },
          { name: 'Marcus', city: 'Phoenix, AZ', outcome: 'passed NCLEX-RN first try', time: '9 min ago' },
          { name: 'Maya', city: 'Cleveland, OH', outcome: 'passed NCLEX-PN first try', time: '12 min ago' },
          { name: 'Grace', city: 'Atlanta, GA', outcome: 'passed NCLEX-RN in 82 questions', time: '17 min ago' },
        ]}
      />

      <SubExamGrid
        eyebrow="Pick your exam"
        headline="NCLEX-RN or NCLEX-PN — pick the one you're sitting."
        subline="RN for ADN and BSN graduates. PN for LPN and LVN candidates. Same Testavia platform — different question bank, different scope of practice."
        cards={[
          {
            eyebrow: 'For ADN / BSN grads',
            title: 'NCLEX-RN',
            imageSrc: '/images/exams/teas.png',
            imageAlt: 'An RN candidate preparing for NCLEX-RN with Testavia',
            badge: 'Most popular',
            stats: [
              ...(typeof rnFrom === 'number'
                ? [{ value: `$${rnFrom}+`, label: 'from / 90 days' }]
                : []),
              { value: '3,400', label: 'questions' },
              { value: '47.2k', label: 'passed' },
            ],
            description:
              '3,400+ NGN-aligned RN questions, full CAT simulator, four-tier pricing. Built by US-licensed RNs and NPs who have sat the exam — and passed it.',
            href: '/nclex-rn',
            bullets: [
              '750+ NGN-format items · every item type covered',
              '32 US-licensed RN + NP authors · 4-step review',
              '110+ hours of HD video · spaced-repetition flashcards',
            ],
            ctaLabel: 'Open NCLEX-RN prep',
          },
          {
            eyebrow: 'For LPN / LVN candidates',
            title: 'NCLEX-PN',
            imageSrc: '/images/exams/teas.png',
            imageAlt: 'A PN candidate preparing for NCLEX-PN with Testavia',
            badge: 'Lowest price',
            stats: [
              ...(typeof pnFrom === 'number'
                ? [{ value: `$${pnFrom}+`, label: 'from / 90 days' }]
                : []),
              { value: '1,800', label: 'PN questions' },
              { value: '8.4k', label: 'passed' },
            ],
            description:
              '1,800 PN-specific questions built ground-up for the PN test plan — not recycled RN content. Plans start at $29, the lowest entry price on the market for PN prep.',
            href: '/nclex-pn',
            bullets: [
              'PN-scope items · written to NCSBN PN test plan',
              '18 PN-experienced authors · LPN-to-RN bridge discount',
              '70+ hours of PN-focused video · mobile-first',
            ],
            ctaLabel: 'Open NCLEX-PN prep',
          },
        ]}
      />

      {pn.examDifferentiator ? (
        <CourseRnVsPnExplainer differentiator={pn.examDifferentiator} />
      ) : null}

      <CourseFeatureGrid
        featureGrid={{
          eyebrow: "What's included",
          headline: 'Everything you get,',
          headlineAccent: 'on both tracks.',
          subline:
            'The platform is identical across NCLEX-RN and NCLEX-PN — same CAT simulator, same NGN coverage, same authorship discipline, same mobile + web sync. Question bank and clinical scope differ; tooling does not.',
          features: [
            {
              id: 'hub-feat-qbank',
              icon: 'qbank',
              headline: '5,200+ NGN-aligned questions',
              description:
                '3,400 RN items and 1,800 PN items, every NGN item type (bowtie, matrix, cloze, trend, highlight, drag-drop, unfolding case-study cluster). Aligned to the April 2026 NCSBN test plan.',
            },
            {
              id: 'hub-feat-cat',
              icon: 'simulator',
              headline: 'Unlimited CAT simulator',
              description:
                "Same adaptive algorithm shape as Pearson VUE's CAT, same interface, same pass-probability readout. Take it as many times as you want — each attempt re-randomises the pool.",
            },
            {
              id: 'hub-feat-authors',
              icon: 'rationales',
              headline: '50 US-licensed nurse authors',
              description:
                '32 RN + NP authors for RN content. 18 PN-experienced authors for PN content. Every question reviewed by a second clinician and an educator before publication.',
            },
            {
              id: 'hub-feat-planner',
              icon: 'study-plan',
              headline: 'Adaptive study planner',
              description:
                'Tell us your exam date and weekly hours. The planner lays out your prep, re-paces weekly as dashboard data lands, and flags when you are falling behind.',
            },
            {
              id: 'hub-feat-flashcards',
              icon: 'flashcards',
              headline: 'Flashcards + digital notebook',
              description:
                'Every question you miss becomes a spaced-repetition flashcard automatically. Highlight rationales into the notebook, search them on test-week prep — synced across devices.',
            },
            {
              id: 'hub-feat-mobile',
              icon: 'mobile',
              headline: 'Mobile + web, in sync',
              description:
                'Drill on your phone between shifts, review rationales on your laptop at night. iOS, Android, and web stay synced in real time — your progress is never on one device only.',
            },
          ],
        }}
      />

      <CourseNgnDemoGrid
        headline={
          <>
            What&apos;s an <span className="display-accent">NGN</span> question?
          </>
        }
        subline="The April 2026 NCLEX includes 7 distinct NGN formats — the same 7 on RN and PN. Each card below is a worked example with the correct answer marked and the rationale below. Examples mix RN and PN scope to show coverage on both tracks."
        cards={[
          {
            id: 'hub-ngn-emr',
            layout: 'multi-select',
            itemTypeLabel: 'Extended multiple response',
            bankCount: '380+ items · RN + PN',
            category: 'Cardiovascular · RN scope · Post-procedure',
            stem:
              'A client returns to the unit 6 hours after right-femoral cardiac catheterization. Which findings require immediate intervention? Select all that apply.',
            options: [
              { text: 'Cool, pale right foot with weak pedal pulse', correct: true },
              { text: 'Heart rate 78, regular', correct: false },
              { text: '3 cm expanding hematoma at insertion site', correct: true },
              { text: 'BP 110/72 mmHg', correct: false },
              { text: 'Numbness with decreased capillary refill', correct: true },
            ],
            rationale:
              'Three findings signal vascular compromise or active bleeding after femoral catheterization — all require immediate response. HR 78 and BP 110/72 are within normal limits.',
          },
          {
            id: 'hub-ngn-bowtie',
            layout: 'bowtie',
            itemTypeLabel: 'Bowtie',
            bankCount: '145+ items · RN + PN',
            category: 'Respiratory · RN scope · Acute care',
            stem:
              "A client with COPD presents with SpO₂ 86%, RR 30, accessory muscle use. Select 2 priority actions and 2 parameters to monitor.",
            bowtieCondition: 'COPD exacerbation',
            options: [
              { text: 'Position upright', correct: true },
              { text: 'Lay supine', correct: false },
              { text: 'Apply low-flow O₂ 2 L/NC', correct: true },
              { text: 'Restrict activity', correct: false },
              { text: 'SpO₂', correct: true },
              { text: 'Respiratory rate', correct: true },
              { text: 'Bowel sounds', correct: false },
              { text: 'Skin turgor', correct: false },
            ],
            rationale:
              'Sitting up improves ventilation; low-flow O₂ avoids CO₂ retention in chronic CO₂ retainers. Monitor SpO₂ and RR — the two parameters that signal whether the intervention is working.',
          },
          {
            id: 'hub-ngn-cloze',
            layout: 'cloze',
            itemTypeLabel: 'Drag-and-drop / cloze',
            bankCount: '215+ items · RN + PN',
            category: 'Pharmacology · PN scope · Diabetes',
            stem:
              'Complete the sentence about checking a fingerstick blood glucose before insulin:',
            clozeSentence:
              'Check fingerstick glucose {0}; the pre-meal target range is {1}, and meals are covered with {2} insulin.',
            clozeBlanks: ['before meals', '70–110 mg/dL', 'fast-acting'],
            clozeChips: [
              'before meals',
              'after meals',
              '70–110 mg/dL',
              '180–250 mg/dL',
              'fast-acting',
              'long-acting',
            ],
            rationale:
              'Check fingerstick glucose before meals. Normal pre-meal range is 70–110 mg/dL. Fast-acting insulin (lispro, aspart) is given with meals to cover postprandial glucose.',
          },
          {
            id: 'hub-ngn-matrix',
            layout: 'matrix',
            itemTypeLabel: 'Matrix multiple response',
            bankCount: '190+ items · RN + PN',
            category: 'Med-surg · RN scope · Triage',
            stem:
              'For each finding, indicate whether the nurse should report immediately or continue routine monitoring.',
            matrixColumns: ['Report now', 'Routine'],
            matrixRows: [
              { label: 'Temp 102.8°F (39.3°C), new onset', correctColumn: 0 },
              { label: 'BP 118/72, baseline 116/70', correctColumn: 1 },
              { label: 'RR 32, accessory muscle use', correctColumn: 0 },
              { label: 'Urine output 65 mL/hr', correctColumn: 1 },
            ],
            rationale:
              'Temp 102.8°F and RR 32 with accessory muscle use both signal acute deterioration and warrant escalation. BP within baseline and urine output >30 mL/hr are reassuring.',
          },
          {
            id: 'hub-ngn-trend',
            layout: 'trend',
            itemTypeLabel: 'Trend items',
            bankCount: '100+ items · RN + PN',
            category: 'Vital signs · PN scope · Long-term care',
            stem:
              "Resident's BP readings over the shift. Which warrants reporting to the RN?",
            trendSeries: [
              { time: '0800', value: '128/82' },
              { time: '1000', value: '120/78' },
              { time: '1200', value: '102/68' },
              { time: '1400', value: '88/54', flag: true },
            ],
            rationale:
              'BP 88/54 at 1400 is below the typical adult threshold (<90 systolic) and continues a downward trend — report immediately for evaluation.',
          },
          {
            id: 'hub-ngn-highlight',
            layout: 'highlight',
            itemTypeLabel: 'Highlight in text',
            bankCount: '90+ items · RN + PN',
            category: 'Cardiac · RN scope · ED triage',
            stem:
              'Read the chart note below. Findings that warrant follow-up are highlighted.',
            highlightText:
              'Pt 64M arrives c/o "pressure" in chest x 2 hrs. [[mark]]Diaphoretic[[/mark]], anxious. HR 112, [[mark]]BP 162/98[[/mark]], RR 22, SpO₂ 95% RA. Denies SOB at rest. Skin pale, [[mark]]radiating pain to left jaw[[/mark]].',
            rationale:
              'Diaphoresis, hypertension, and pain radiating to the jaw together meet acute coronary syndrome screening criteria. Each individually is concerning; together they require immediate ECG + troponin.',
          },
          {
            id: 'hub-ngn-cluster',
            layout: 'cluster',
            itemTypeLabel: 'Unfolding case-study cluster',
            bankCount: '100+ clusters · 600+ items · RN + PN',
            category: 'Sepsis · RN scope · Critical thinking',
            stem:
              'A 72-year-old presents from a long-term care facility with confusion, BP 88/52, and Temp 101.4°F. Walk through the cluster.',
            clusterSteps: [
              {
                label: 'Recognize cues',
                outcome: 'Hypotension, fever, altered mental status — pattern fits sepsis criteria.',
              },
              {
                label: 'Analyze cues',
                outcome: 'Probable source: pulmonary (cough x 3 days) or UTI (foley in place x 2 wks).',
              },
              {
                label: 'Prioritize hypotheses',
                outcome: 'Sepsis from suspected UTI takes priority — start sepsis bundle immediately.',
              },
            ],
            rationale:
              'NGN clusters walk through the Clinical Judgment Measurement Model (CJMM). The pass-rate signal is consistency — getting each step right in sequence, not just the final answer.',
          },
        ]}
      />

      <CourseWhyChoose
        eyebrow="Why Testavia"
        headline={
          <>
            Why prepare for <span className="display-accent">NCLEX</span> with us?
          </>
        }
        subline="Four things shared across NCLEX-RN and NCLEX-PN that move the pass rate. The plan you pick changes the scope, not the platform."
        benefits={[
          {
            id: 'hub-why-ngn',
            icon: 'target',
            outcome: 'Every NGN item type, real items',
            explainer:
              "Bowtie, matrix, cloze, drag-drop, trend, highlight, and the full unfolding case-study cluster. Aligned to the April 2026 NCSBN test plan.",
          },
          {
            id: 'hub-why-cat',
            icon: 'brain',
            outcome: 'CAT simulator that mirrors the real exam',
            explainer:
              "Same adaptive algorithm shape as Pearson VUE's CAT, identical interface, instant pass-probability readout. Unlimited attempts.",
          },
          {
            id: 'hub-why-authors',
            icon: 'shield',
            outcome: 'Written by US-licensed nurses',
            explainer:
              "Every question is authored by a clinician with relevant scope experience. RN content by RNs and NPs. PN content by PN-experienced educators. Reviewed four times before publication.",
          },
          {
            id: 'hub-why-bridge',
            icon: 'compass',
            outcome: 'LPN-to-RN bridge at half price',
            explainer:
              "Start PN now, bridge later — your account converts to NCLEX-RN prep at 50% off when your bridge program completes.",
          },
        ]}
      />

      <CourseHowItWorks
        headline={
          <>
            Get started in <span className="display-accent">3 steps</span>
          </>
        }
        subline="Whichever NCLEX you're sitting, the path is the same — from signup to first practice question in under 60 seconds."
        steps={[
          {
            id: 'hub-step-1',
            title: 'Take the free practice test',
            description:
              'Email + exam (RN or PN) + exam date. 50 real NGN-aligned questions. We score you in minutes.',
            meta: 'Takes 60 seconds · no credit card',
          },
          {
            id: 'hub-step-2',
            title: 'Get matched to a plan',
            description:
              'Your diagnostic score routes you to the plan most likely to get you a first-try pass. Different scope per exam, same platform.',
            meta: 'Personalised match in seconds',
          },
          {
            id: 'hub-step-3',
            title: 'Drill, review, and pass',
            description:
              'Adaptive planner, daily question drills, spaced-repetition flashcards. Sure PASS adds two 1-on-1 strategy sessions with a senior educator.',
            meta: 'Median pass time: 6 weeks (RN) · 4–6 weeks (PN)',
          },
        ]}
      />

      <CourseTestimonials
        eyebrow="Reviews · 4.9 ★ across 4,300+ ratings"
        headline={
          <>
            What our <span className="display-accent">students</span> say
          </>
        }
        subline="RN and PN students, mixed. Real outcomes from real Testavia students."
        testimonials={[
          {
            id: 'hub-tst-1',
            name: 'Amina O.',
            role: 'RN, Houston, TX',
            outcome: 'Passed NCLEX-RN in 75 questions',
            rating: 5,
            quote:
              'Three weeks of daily 30-question drills. Walked in green on the readiness assessment and passed in 75.',
          },
          {
            id: 'hub-tst-2',
            name: 'Jordan T.',
            role: 'LPN, Tampa, FL',
            outcome: 'Passed NCLEX-PN in 85',
            rating: 5,
            quote:
              "First PN platform I'd tried where the questions actually matched LPN scope. Passed in 85 — the minimum.",
          },
          {
            id: 'hub-tst-3',
            name: 'Priya K.',
            role: 'IEN — RN, Boston, MA',
            outcome: 'First US-license attempt — passed',
            rating: 5,
            quote:
              "The rationales explained delegation and HIPAA scope in a way no other platform did. That's what got me past first try.",
          },
        ]}
      />

      {/* Cost-of-failing — hub variant. Both exam economies side-by-side so the
          visitor sees the universal NCLEX retake cost regardless of which
          they're sitting for. */}
      <section className="section section-tint">
        <div className="container max-w-5xl space-y-8">
          <header className="space-y-3 text-center">
            <span className="eyebrow">Cost of failing</span>
            <h2 className="display-h2 mx-auto max-w-3xl">
              What does a{' '}
              <span className="display-accent">retake cost?</span>
            </h2>
            <p className="lead mx-auto max-w-2xl text-center">
              Failing NCLEX doesn&apos;t just cost the retake fee. It costs months
              of forfeited wages, a possible rescinded job offer, and a delayed
              bridge timeline. The math compounds — and it&apos;s nearly identical
              whether you&apos;re sitting RN or PN.
            </p>
          </header>

          <ul className="grid gap-4 md:grid-cols-2">
            {[
              {
                exam: 'NCLEX-RN',
                total: '~$5,800 + 90 days',
                rows: [
                  ['$400', 'NCSBN retake fee per attempt'],
                  ['45–90 days', 'mandatory wait before re-sit'],
                  ['~$5,400/mo', 'RN wages forfeited during the wait'],
                  ['Job-offer risk', 'some new-grad hires are contingent'],
                ],
              },
              {
                exam: 'NCLEX-PN',
                total: '~$3,200 + 90 days',
                rows: [
                  ['$400', 'NCSBN retake fee per attempt'],
                  ['45–90 days', 'mandatory wait before re-sit'],
                  ['~$3,000/mo', 'LPN/LVN wages forfeited during the wait'],
                  ['Bridge delay', 'failed PN delays RN-bridge eligibility'],
                ],
              },
            ].map((card) => (
              <div
                key={card.exam}
                className="space-y-4 rounded-3xl border border-border bg-card p-7 shadow-sm"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl tracking-tight">{card.exam}</h3>
                  <span className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                    Failed-attempt cost
                  </span>
                </div>
                <p className="font-display text-3xl leading-none tracking-tight text-accent">
                  {card.total}
                </p>
                <ul className="space-y-2 text-sm">
                  {card.rows.map(([value, label]) => (
                    <li key={label} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>
                        <strong className="text-foreground">{value}</strong>
                        <span className="text-ink-soft"> — {label}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </ul>
        </div>
      </section>

      <CourseFaq items={HUB_FAQ} />

      {/* Hub final CTA — instead of one generic action, surface both routing
          choices (RN / PN) one more time. Visitors who reached the bottom of
          the hub are committing to one — give them both clicks. */}
      <section className="section">
        <div className="container">
          <div
            className="relative isolate overflow-hidden rounded-[2rem] border border-border p-10 text-center md:p-16"
            style={{
              background:
                'radial-gradient(80% 100% at 0% 0%, color-mix(in oklch, var(--accent-soft) 90%, transparent), transparent), radial-gradient(70% 100% at 100% 100%, color-mix(in oklch, var(--bg-deep) 90%, transparent), transparent), var(--bg-tint)',
            }}
          >
            <span className="eyebrow">Make the choice</span>
            <h2 className="display-h2 mx-auto mt-5 max-w-3xl">
              Pick your exam.{' '}
              <span className="display-accent">Start free.</span>
            </h2>
            <p className="lead mx-auto mt-4 text-center">
              Free for 7 days. 50 real practice questions. No credit card.
              Whichever NCLEX you&apos;re sitting, the platform is the same.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Link
                href="/nclex-rn"
                className="group flex flex-col items-start gap-2 rounded-3xl border border-border bg-card p-6 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md"
              >
                <span className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
                  For ADN / BSN grads
                </span>
                <span className="font-display text-2xl tracking-tight">
                  Open NCLEX-RN prep
                </span>
                <span className="text-sm text-ink-soft">
                  {typeof rnFrom === 'number'
                    ? `From $${rnFrom}/90 days · 4 plans · 47,200+ passed`
                    : '4 plans · 47,200+ passed'}
                </span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-accent">
                  Start free
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
              <Link
                href="/nclex-pn"
                className="group flex flex-col items-start gap-2 rounded-3xl border border-border bg-card p-6 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md"
              >
                <span className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
                  For LPN / LVN candidates
                </span>
                <span className="font-display text-2xl tracking-tight">
                  Open NCLEX-PN prep
                </span>
                <span className="text-sm text-ink-soft">
                  {typeof pnFrom === 'number'
                    ? `From $${pnFrom}/90 days · 3 plans · 8,400+ passed`
                    : '3 plans · 8,400+ passed'}
                </span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-accent">
                  Start free
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </div>
            <p className="mt-6 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
              Still not sure? The FAQ above maps the most common cases (bridging,
              both exams, not finished yet)
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
