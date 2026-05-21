import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { CourseHero } from '@/modules/courses/components/sections/course-hero';
import { CourseHeroPortrait } from '@/modules/courses/components/sections/course-hero-portrait';
import { CourseSocialProofBar } from '@/modules/courses/components/sections/course-social-proof-bar';
import { CourseWhoFor } from '@/modules/courses/components/sections/course-who-for';
import { CourseFeatureGrid } from '@/modules/courses/components/sections/course-feature-grid';
import { CourseWhyChoose } from '@/modules/courses/components/sections/course-why-choose';
import { CourseHowItWorks } from '@/modules/courses/components/sections/course-how-it-works';
import { CourseSelfPacedAdvantage } from '@/modules/courses/components/sections/course-self-paced-advantage';
import { CourseAuthorship } from '@/modules/courses/components/sections/course-authorship';
import { CoursePricingTiers } from '@/modules/courses/components/sections/course-pricing-tiers';
import { CourseComparisonTable } from '@/modules/courses/components/sections/course-comparison-table';
import { CourseInstructorProfiles } from '@/modules/courses/components/sections/course-instructor-profiles';
import { CourseBeforeAfterCaseStudies } from '@/modules/courses/components/sections/course-before-after-case-studies';
import { CourseTestimonials } from '@/modules/courses/components/sections/course-testimonials';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { CoursePageEphemera } from '@/modules/courses/components/sections/course-page-ephemera';
import { ExamPassFeed } from '@/modules/exams/components/sections/exam-pass-feed';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';

const SLUG = 'nclex-pn' as const;
const PATH = '/nclex-pn';

export async function generateMetadata(): Promise<Metadata> {
  const course = await fetchCourseBySlug(SLUG);
  if (!course) return {};
  return buildMetadata({
    title: course.title,
    description: course.metaDescription,
    path: PATH,
  });
}

export default async function NclexPnPage() {
  const course = await fetchCourseBySlug(SLUG);
  if (!course) notFound();

  return (
    <>
      <CourseHero
        hero={course.hero}
        statsStrip={course.statsStrip}
        visualSlot={
          <CourseHeroPortrait
            src="/images/exams/teas.png"
            alt="A Testavia student practicing on the NCLEX-PN question bank"
            stat={{ value: '1,800', label: 'PN-specific questions' }}
            badge="PN scope"
          />
        }
      />
      <CourseSocialProofBar proof={course.socialProof} />
      <ExamPassFeed
        events={[
          { name: 'Jordan', city: 'Tampa, FL', outcome: 'passed NCLEX-PN in 85 questions', time: '5 min ago' },
          { name: 'Maya', city: 'Cleveland, OH', outcome: 'passed NCLEX-PN first try', time: '12 min ago' },
          { name: 'Devon', city: 'San Diego, CA', outcome: 'passed NCLEX-PN first try', time: '21 min ago' },
          { name: 'Sara', city: 'Denver, CO', outcome: 'LPN license in hand — bridging to RN next', time: '32 min ago' },
        ]}
      />
      <CourseWhyChoose
        headline={
          <>
            Why prepare for <span className="display-accent">NCLEX-PN</span>{' '}
            with us?
          </>
        }
        subline="Built specifically for the PN test plan and the LPN/LVN scope. Not RN material trimmed down — and the price reflects that."
        benefits={[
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
        ]}
      />
      <CourseHowItWorks
        headline={
          <>
            Get started in <span className="display-accent">3 steps</span>
          </>
        }
        subline="From signup to your first PN-scope practice question in under 60 seconds — no gated onboarding, no scheduling calls."
        steps={[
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
        ]}
      />
      {course.whoFor ? <CourseWhoFor whoFor={course.whoFor} /> : null}
      {course.featureGrid ? <CourseFeatureGrid featureGrid={course.featureGrid} /> : null}
      <CourseSelfPacedAdvantage />
      <CoursePricingTiers tiers={course.pricingTiers} />
      <CourseComparisonTable tiers={course.pricingTiers} rows={course.comparisonRows} />
      <CourseAuthorship
        headline={
          <>
            Who writes our <span className="display-accent">PN questions?</span>
          </>
        }
        subline="Not a content farm. Not an AI generator. Not RN content trimmed for PN. The clinical scenarios you practice are written by US-licensed clinicians who have worked at LPN/LVN scope and supervised in it."
        stats={[
          { value: '18', label: 'PN-scope RN + LPN-experienced authors' },
          { value: '4-step', label: 'review on every question' },
          { value: '100%', label: 'aligned to April 2026 NCSBN PN plan' },
          { value: 'Quarterly', label: 'refresh — no stale items' },
        ]}
      />
      <CourseInstructorProfiles
        instructors={course.instructors}
        headline="Taught by PN-experienced nurses."
        subline="Long-term, sub-acute, and supervised-care clinicians — the scope the PN test plan actually emphasizes. Every author is US-licensed."
      />
      <CourseBeforeAfterCaseStudies caseStudies={course.caseStudies} />

      <CourseTestimonials
        eyebrow="LPN/LVN reviews · 4.9 ★ across 1,100+ ratings"
        headline={
          <>
            What our <span className="display-accent">PN students</span> say
          </>
        }
        subline="Real Testavia PN students. Real outcomes. Don’t take our word for it — take theirs."
        testimonials={[
          {
            id: 'pn-tst-1',
            name: 'Jordan T.',
            role: 'LPN, Tampa, FL',
            outcome: 'Passed NCLEX-PN in 85 questions',
            rating: 5,
            quote:
              "First PN platform I'd tried where the questions actually matched LPN scope. RN-recycled prep was a waste of money. Passed in the minimum, license in hand a week later.",
          },
          {
            id: 'pn-tst-2',
            name: 'Maya R.',
            role: 'LPN, Cleveland, OH',
            outcome: 'Passed first try',
            rating: 5,
            quote:
              "The PN bundle at $89/90 days was honestly a no-brainer. 70 hours of PN-specific video covered everything I was shaky on. I drilled flashcards on the bus to clinical.",
          },
          {
            id: 'pn-tst-3',
            name: 'Devon S.',
            role: 'LVN, San Diego, CA',
            outcome: 'CA LVN license, 6-week prep',
            rating: 5,
            quote:
              "California LVN — figured I'd have to find a separate platform. Nope. Testavia confirmed PN and LVN are the same exam and the content mapped perfectly.",
          },
          {
            id: 'pn-tst-4',
            name: 'Sara M.',
            role: 'LPN → bridging to RN, Denver, CO',
            outcome: 'PN passed, bridging in fall',
            rating: 5,
            quote:
              "Started PN now, RN bridge program starts in September. The 50% bridge discount sold me — I'm not paying twice for the same platform.",
          },
          {
            id: 'pn-tst-5',
            name: 'Olu A.',
            role: 'LPN, Newark, NJ',
            outcome: 'Passed in 85, 4-week prep',
            rating: 5,
            quote:
              "Affordable. PN-specific. Mobile-first. I work full-time at a long-term care facility — couldn't have committed to a 3-day live webinar even if I wanted to.",
          },
          {
            id: 'pn-tst-6',
            name: 'Robin S.',
            role: 'LPN, Charlotte, NC',
            outcome: 'Retaker — passed in 110 second try',
            rating: 5,
            quote:
              "Sure PASS PN. The 1-on-1 sessions changed how I read questions. My coach caught that I was always picking the 'best-sounding' option instead of the safest. Five weeks later I passed.",
          },
        ]}
      />

      <section className="section section-tint">
        <div className="container max-w-5xl">
          <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-center">
            <div className="space-y-4">
              <span className="eyebrow">Cost of failing</span>
              <h2 className="display-h2">What does a retake cost?</h2>
              <p className="lead">
                About $3,200 and 90 days. Failing NCLEX-PN costs the retake
                fee plus months of forfeited LPN/LVN wages while you wait for
                your re-sit window. Most retakes happen because of test-plan
                confusion, not knowledge gaps.
              </p>
            </div>
            <ul className="space-y-2.5 rounded-3xl border border-border bg-card p-7 shadow-sm text-sm">
              <li className="flex items-start gap-2.5"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /><span><strong className="text-foreground">$400</strong> — NCSBN retake fee per attempt</span></li>
              <li className="flex items-start gap-2.5"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /><span><strong className="text-foreground">45–90 days</strong> — mandatory wait before re-sit</span></li>
              <li className="flex items-start gap-2.5"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /><span><strong className="text-foreground">~$3,000/mo</strong> — LPN/LVN wages forfeited during the wait</span></li>
              <li className="flex items-start gap-2.5"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /><span><strong className="text-foreground">RN-bridge timeline</strong> — failed PN delays your bridge eligibility</span></li>
              <li className="flex items-start gap-2.5 pt-2 border-t border-border/60"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success" /><span><strong className="text-foreground">Pass first try</strong> and skip every line above</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CourseFaq items={course.faq} />
      <FinalCta />
      <CoursePageEphemera
        course={course}
        path={PATH}
        breadcrumbs={[
          { name: 'Courses', path: '/courses' },
          { name: 'NCLEX-PN', path: PATH },
        ]}
      />
    </>
  );
}
