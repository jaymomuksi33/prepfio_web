import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { CourseHero } from '@/modules/courses/components/sections/course-hero';
import { CourseSocialProofBar } from '@/modules/courses/components/sections/course-social-proof-bar';
import { CourseRnVsPnExplainer } from '@/modules/courses/components/sections/course-rn-vs-pn-explainer';
import { CourseWhoFor } from '@/modules/courses/components/sections/course-who-for';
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
