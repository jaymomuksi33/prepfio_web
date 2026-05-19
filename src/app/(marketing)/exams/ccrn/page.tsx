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

const COURSE_SLUG = 'ccrn' as const;
const PATH = '/exams/ccrn';

export const metadata: Metadata = buildMetadata({
  title: 'CCRN (Adult) — Critical Care RN Certification',
  description:
    'AACN CCRN explained: format, blueprint, and how to prep for the most-recognized adult critical-care certification.',
  path: PATH,
});

export default async function CcrnExamPage() {
  const course = await fetchCourseBySlug(COURSE_SLUG);
  if (!course) notFound();

  return (
    <>
      <ExamHero
        eyebrow="AACN · CCRN (Adult)"
        h1="The certification that says"
        h1Accent="ICU is what you do."
        lead="AACN's CCRN is the most-recognized adult critical-care RN certification in the US. 150 questions across cardiovascular, pulmonary, endocrine, hematology, neurology, GI, renal, and multisystem. Three hours to prove ICU is in your bones."
      />
      <ExamFacts
        facts={[
          { label: 'Items', value: '150' },
          { label: 'Time', value: '3 hours' },
          { label: 'Body', value: 'AACN' },
          { label: 'CE credits', value: 'NurseAce: 13.75' },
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
          { name: 'CCRN', path: PATH },
        ]}
      />
    </>
  );
}
