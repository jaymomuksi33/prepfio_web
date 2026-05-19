import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { SubExamGrid } from '@/modules/exams/components/sections/sub-exam-grid';
import { CourseRnVsPnExplainer } from '@/modules/courses/components/sections/course-rn-vs-pn-explainer';
import { CourseGuaranteeBadge } from '@/modules/courses/components/sections/course-guarantee-badge';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { ExamPassFeed } from '@/modules/exams/components/sections/exam-pass-feed';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import type { CourseFaqItem } from '@/modules/courses/types';

const PATH = '/nclex';

export const metadata: Metadata = buildMetadata({
  title: 'NCLEX Prep — RN & PN Licensure Exam Courses | NurseAce',
  description:
    'Pick your NCLEX prep — RN for ADN/BSN grads, PN for LPN/LVN candidates. Same Triple Pass Guarantee, same NGN-aligned bank, different exam.',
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
      "If your NCLEX-PN is the next milestone, start with NurseAce PN. When you complete your RN bridge, your account converts to NCLEX-RN prep at a 50% returning-student discount — no double-paying.",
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
      'Yes — most students who pass first try start NurseAce 6–12 weeks before their scheduled NCLEX date. If you have 3+ months to go, the Q-Bank + Video plan is the best entry point. You can upgrade when you get within 8 weeks.',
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

      <section className="section section-deep">
        <div className="container max-w-5xl space-y-7 text-center">
          <span className="eyebrow">NCLEX-RN · NCLEX-PN</span>
          <ul
            className="flex flex-wrap justify-center gap-2"
            aria-label="Credibility badges"
          >
            {['April 2026 NCSBN test plan', 'Every NGN item type covered', 'Triple Pass Guarantee'].map((b) => (
              <li
                key={b}
                className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft/40 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-accent"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                {b}
              </li>
            ))}
          </ul>
          <h1 className="display-h1 mx-auto max-w-3xl">
            Pick your NCLEX prep.{' '}
            <span className="display-accent">RN or PN — same Triple Pass Guarantee.</span>
          </h1>
          <p className="lead mx-auto max-w-2xl">
            Two licensure exams, two different scopes, two products built specifically for each.
            NurseAce PN isn&apos;t a stripped-down RN bank — and the price reflects that.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <SignupTrigger size="md" variant="primary">
              Start free practice test
              <ArrowRight size={14} />
            </SignupTrigger>
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
              <ShieldCheck size={14} className="text-accent" aria-hidden="true" />
              No credit card · Refund + extend + coach guarantee
            </span>
          </div>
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
        headline="Same brand, different exam."
        subline="The Triple Pass Guarantee, NGN-aligned items, and US-licensed instructor team are shared. Question banks and scope are not."
        cards={[
          {
            eyebrow: 'For ADN / BSN grads',
            title: 'NCLEX-RN',
            description:
              '3,400+ NGN-aligned RN questions, full CAT simulator, four-tier pricing, and a Triple Pass Guarantee. 99% Sure PASS first-time pass rate.',
            href: '/nclex-rn',
            bullets: [
              ...(typeof rnFrom === 'number' ? [`From $${rnFrom}/90 days · 4 plans`] : []),
              '3,400+ questions · 750+ NGN-format items',
              '47,200+ students passed · 99% Sure PASS rate',
            ],
          },
          {
            eyebrow: 'For LPN / LVN candidates',
            title: 'NCLEX-PN',
            description:
              '1,800 PN-specific questions built ground-up for the PN test plan — not recycled RN content. Lower entry pricing. Same Triple Pass Guarantee.',
            href: '/nclex-pn',
            bullets: [
              ...(typeof pnFrom === 'number' ? [`From $${pnFrom}/90 days · 3 plans`] : []),
              '1,800 PN-specific questions · NGN-aligned',
              '8,400+ LPN/LVN passed · 98% Sure PASS rate',
            ],
          },
        ]}
      />

      {pn.examDifferentiator ? (
        <CourseRnVsPnExplainer differentiator={pn.examDifferentiator} />
      ) : null}

      <section className="section">
        <div className="container max-w-5xl">
          <CourseGuaranteeBadge guarantee={rn.guarantee} placement="pricing" />
        </div>
      </section>

      <CourseFaq items={HUB_FAQ} />

      <FinalCta />
    </>
  );
}
