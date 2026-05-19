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

const COURSE_SLUG = 'fnp' as const;
const PATH = '/exams/fnp/aanp';

export const metadata: Metadata = buildMetadata({
  title: 'AANP FNP-C — Family Nurse Practitioner Boards',
  description:
    'AANP FNP-C explained: 100% clinical scenarios, format, blueprint, and prep.',
  path: PATH,
});

export default async function FnpAanpExamPage() {
  const course = await fetchCourseBySlug(COURSE_SLUG);
  if (!course) notFound();

  return (
    <>
      <ExamHero
        eyebrow="AANP · FNP-C"
        h1="100% clinical."
        h1Accent="Zero theory."
        lead="The AANP FNP-C is the all-clinical board for Family Nurse Practitioners. No theory questions, no policy, no research methods — every item is a clinical scenario. If you think in patients, AANP is yours."
      />
      <ExamFacts
        facts={[
          { label: 'Items', value: '150 (135 scored)' },
          { label: 'Time', value: '3 hours' },
          { label: 'Focus', value: '100% clinical' },
          { label: 'Pass rate', value: '~85% recent cycle' },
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
          { name: 'FNP', path: '/exams/fnp' },
          { name: 'AANP', path: PATH },
        ]}
      />
    </>
  );
}
