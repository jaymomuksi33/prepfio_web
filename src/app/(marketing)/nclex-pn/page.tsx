import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { CourseHero } from '@/modules/courses/components/sections/course-hero';
import { CourseSocialProofBar } from '@/modules/courses/components/sections/course-social-proof-bar';
import { CourseRnVsPnExplainer } from '@/modules/courses/components/sections/course-rn-vs-pn-explainer';
import { CourseWhoFor } from '@/modules/courses/components/sections/course-who-for';
import { CourseFeatureGrid } from '@/modules/courses/components/sections/course-feature-grid';
import { CourseGuaranteeBadge } from '@/modules/courses/components/sections/course-guarantee-badge';
import { CoursePricingTiers } from '@/modules/courses/components/sections/course-pricing-tiers';
import { CourseComparisonTable } from '@/modules/courses/components/sections/course-comparison-table';
import { CourseInstructorProfiles } from '@/modules/courses/components/sections/course-instructor-profiles';
import { CourseBeforeAfterCaseStudies } from '@/modules/courses/components/sections/course-before-after-case-studies';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { CoursePageEphemera } from '@/modules/courses/components/sections/course-page-ephemera';
import { ExamPassFeed } from '@/modules/exams/components/sections/exam-pass-feed';
import { SampleQuestion } from '@/modules/exams/components/sections/sample-question';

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
      <CourseHero hero={course.hero} statsStrip={course.statsStrip} guarantee={course.guarantee} />
      <CourseSocialProofBar proof={course.socialProof} />
      <ExamPassFeed
        events={[
          { name: 'Jordan', city: 'Tampa, FL', outcome: 'passed NCLEX-PN in 85 questions', time: '5 min ago' },
          { name: 'Maya', city: 'Cleveland, OH', outcome: 'passed NCLEX-PN first try', time: '12 min ago' },
          { name: 'Devon', city: 'San Diego, CA', outcome: 'passed NCLEX-PN first try', time: '21 min ago' },
          { name: 'Sara', city: 'Denver, CO', outcome: 'LPN license in hand — bridging to RN next', time: '32 min ago' },
        ]}
      />
      {course.whoFor ? <CourseWhoFor whoFor={course.whoFor} /> : null}
      {course.featureGrid ? <CourseFeatureGrid featureGrid={course.featureGrid} /> : null}
      {course.examDifferentiator ? (
        <CourseRnVsPnExplainer differentiator={course.examDifferentiator} />
      ) : null}
      <section className="section">
        <div className="container max-w-5xl">
          <CourseGuaranteeBadge guarantee={course.guarantee} placement="pricing" />
        </div>
      </section>
      <CoursePricingTiers tiers={course.pricingTiers} guarantee={course.guarantee} />
      <CourseComparisonTable tiers={course.pricingTiers} rows={course.comparisonRows} />
      <SampleQuestion
        examCode="NCLEX-PN"
        category="Safety and Infection Control"
        itemType="Extended Multiple Response (NGN)"
        headline="Try a PN-scope item."
        subline="One of 1,800 PN-specific items in the NurseAce bank — written to the NCSBN PN test plan, not stripped-down RN content."
        stem="The LPN/LVN is assigned to a client newly admitted with active pulmonary tuberculosis. Which actions are essential for safe care? Select all that apply."
        options={[
          { text: 'Place client in a single room with negative-pressure airflow', correct: true },
          { text: 'Wear an N95 respirator when entering the room', correct: true },
          { text: 'Provide a regular surgical mask for visitors entering the room', correct: false },
          { text: 'Keep the room door closed at all times', correct: true },
          { text: 'Administer prescribed isoniazid and rifampin as ordered', correct: true },
        ]}
        rationale="Active pulmonary TB requires airborne precautions: negative-pressure single room, door closed, and N95 respirator for any staff or visitor entering. A regular surgical mask is NOT adequate against airborne pathogens — visitors also require an N95 or fit-tested equivalent. Isoniazid + rifampin (part of the RIPE protocol) is standard first-line treatment."
      />
      <CourseInstructorProfiles
        instructors={course.instructors}
        headline="Taught by PN-experienced nurses."
        subline="Long-term, sub-acute, and supervised-care clinicians — the scope the PN test plan actually emphasizes. Every author is US-licensed."
      />
      <CourseBeforeAfterCaseStudies caseStudies={course.caseStudies} />

      <section className="section section-tint">
        <div className="container max-w-5xl">
          <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-center">
            <div className="space-y-4">
              <span className="eyebrow">Pass-first ROI</span>
              <h2 className="display-h2">
                Pass first try.{' '}
                <span className="display-accent">Save $3,200 and 90 days.</span>
              </h2>
              <p className="lead">
                Failing NCLEX-PN costs the retake fee plus months of forfeited LPN/LVN
                wages while you wait for your re-sit window. Most retakes happen because
                of test-plan confusion, not knowledge gaps.
              </p>
            </div>
            <ul className="space-y-2.5 rounded-3xl border border-border bg-card p-7 shadow-sm text-sm">
              <li className="flex items-start gap-2.5"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /><span><strong className="text-foreground">$400</strong> — NCSBN retake fee per attempt</span></li>
              <li className="flex items-start gap-2.5"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /><span><strong className="text-foreground">45–90 days</strong> — mandatory wait before re-sit</span></li>
              <li className="flex items-start gap-2.5"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /><span><strong className="text-foreground">~$3,000/mo</strong> — LPN/LVN wages forfeited during the wait</span></li>
              <li className="flex items-start gap-2.5"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /><span><strong className="text-foreground">RN-bridge timeline</strong> — failed PN delays your bridge eligibility</span></li>
              <li className="flex items-start gap-2.5 pt-2 border-t border-border/60"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success" /><span><strong className="text-foreground">Triple Pass Guarantee</strong> if you don&apos;t pass on Sure PASS PN</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CourseFaq items={course.faq} />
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
