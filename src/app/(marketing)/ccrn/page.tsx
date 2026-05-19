import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { CourseHero } from '@/modules/courses/components/sections/course-hero';
import { CourseCeBadge } from '@/modules/courses/components/sections/course-ce-badge';
import { CourseSocialProofBar } from '@/modules/courses/components/sections/course-social-proof-bar';
import { CourseEmployerReimbursement } from '@/modules/courses/components/sections/course-employer-reimbursement';
import { CourseGuaranteeBadge } from '@/modules/courses/components/sections/course-guarantee-badge';
import { CoursePricingTiers } from '@/modules/courses/components/sections/course-pricing-tiers';
import { CourseComparisonTable } from '@/modules/courses/components/sections/course-comparison-table';
import { CourseCareerRoi } from '@/modules/courses/components/sections/course-career-roi';
import { CourseInstructorProfiles } from '@/modules/courses/components/sections/course-instructor-profiles';
import { CourseBeforeAfterCaseStudies } from '@/modules/courses/components/sections/course-before-after-case-studies';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { CoursePageEphemera } from '@/modules/courses/components/sections/course-page-ephemera';

const SLUG = 'ccrn' as const;
const PATH = '/ccrn';

export async function generateMetadata(): Promise<Metadata> {
  const course = await fetchCourseBySlug(SLUG);
  if (!course) return {};
  return buildMetadata({
    title: course.title,
    description: course.metaDescription,
    path: PATH,
  });
}

export default async function CcrnPage() {
  const course = await fetchCourseBySlug(SLUG);
  if (!course) notFound();

  return (
    <>
      <CourseHero
        hero={course.hero}
        statsStrip={course.statsStrip}
        guarantee={course.guarantee}
        belowCtas={
          course.ceCredits ? (
            <CourseCeBadge credits={course.ceCredits} variant="inline" />
          ) : null
        }
      />
      <CourseSocialProofBar proof={course.socialProof} />
      {course.ceCredits ? (
        <section className="section">
          <div className="container max-w-5xl">
            <CourseCeBadge credits={course.ceCredits} variant="block" />
          </div>
        </section>
      ) : null}
      {course.employerReimbursement ? (
        <CourseEmployerReimbursement reimbursement={course.employerReimbursement} />
      ) : null}
      <section className="section">
        <div className="container max-w-5xl">
          <CourseGuaranteeBadge guarantee={course.guarantee} placement="pricing" />
        </div>
      </section>
      <CoursePricingTiers tiers={course.pricingTiers} guarantee={course.guarantee} />
      <CourseComparisonTable tiers={course.pricingTiers} rows={course.comparisonRows} />
      {course.careerRoi ? <CourseCareerRoi roi={course.careerRoi} /> : null}
      <CourseInstructorProfiles instructors={course.instructors} />
      <CourseBeforeAfterCaseStudies caseStudies={course.caseStudies} />
      <CourseFaq items={course.faq} />
      <CoursePageEphemera
        course={course}
        path={PATH}
        breadcrumbs={[
          { name: 'Courses', path: '/courses' },
          { name: 'CCRN', path: PATH },
        ]}
      />
    </>
  );
}
