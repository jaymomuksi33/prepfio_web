import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { ExamHero } from '@/modules/exams/components/sections/exam-hero';
import { ExamFacts } from '@/modules/exams/components/sections/exam-facts';
import { CourseSocialProofBar } from '@/modules/courses/components/sections/course-social-proof-bar';
import { CourseGuaranteeBadge } from '@/modules/courses/components/sections/course-guarantee-badge';
import { CoursePricingTiers } from '@/modules/courses/components/sections/course-pricing-tiers';
import { CourseComparisonTable } from '@/modules/courses/components/sections/course-comparison-table';
import { CourseInstructorProfiles } from '@/modules/courses/components/sections/course-instructor-profiles';
import { CourseBeforeAfterCaseStudies } from '@/modules/courses/components/sections/course-before-after-case-studies';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { CoursePageEphemera } from '@/modules/courses/components/sections/course-page-ephemera';

const COURSE_SLUG = 'pmhnp' as const;
const PATH = '/exams/pmhnp';

export const metadata: Metadata = buildMetadata({
  title: 'PMHNP-BC — Psychiatric-Mental Health NP Boards',
  description:
    'The ANCC PMHNP-BC board exam explained: scope, format, blueprint, and prep.',
  path: PATH,
});

export default async function PmhnpExamPage() {
  const course = await fetchCourseBySlug(COURSE_SLUG);
  if (!course) notFound();

  return (
    <>
      <ExamHero
        eyebrow="ANCC · PMHNP-BC"
        h1="The boards for NPs"
        h1Accent="who work in mental health."
        lead="Psychiatric-Mental Health Nurse Practitioners assess, diagnose, and treat across the full mental health spectrum — depression, anxiety, psychosis, substance use. ANCC's PMHNP-BC is the credential. NurseAce preps you board-end."
      />
      <ExamFacts
        facts={[
          { label: 'Body', value: 'ANCC' },
          { label: 'Items', value: '175 (150 scored)' },
          { label: 'Time', value: '3.5 hours' },
          { label: 'Scope', value: 'Mental health across the lifespan' },
        ]}
      />
      <CourseSocialProofBar proof={course.socialProof} />
      <section className="section">
        <div className="container max-w-5xl">
          <CourseGuaranteeBadge guarantee={course.guarantee} placement="pricing" />
        </div>
      </section>
      <CoursePricingTiers tiers={course.pricingTiers} guarantee={course.guarantee} />
      <CourseComparisonTable tiers={course.pricingTiers} rows={course.comparisonRows} />
      <CourseInstructorProfiles instructors={course.instructors} />
      <CourseBeforeAfterCaseStudies caseStudies={course.caseStudies} />
      <CourseFaq items={course.faq} />
      <CoursePageEphemera
        course={course}
        path={PATH}
        breadcrumbs={[
          { name: 'Exams', path: '/exams' },
          { name: 'PMHNP', path: PATH },
        ]}
      />
    </>
  );
}
