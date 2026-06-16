import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildCourseMetadata } from '@/modules/courses/lib/course-metadata';
import { CourseHero } from '@/modules/courses/components/sections/course-hero';
import { CourseSocialProofBar } from '@/modules/courses/components/sections/course-social-proof-bar';
import { CourseGuaranteeBadgeSection } from '@/modules/courses/components/sections/course-guarantee-badge';
import { CourseAanpVsAncc } from '@/modules/courses/components/sections/course-aanp-vs-ancc';
import { CoursePricingTiers } from '@/modules/courses/components/sections/course-pricing-tiers';
import { CourseComparisonTable } from '@/modules/courses/components/sections/course-comparison-table';
import { CourseInstructorProfiles } from '@/modules/courses/components/sections/course-instructor-profiles';
import { CourseBeforeAfterCaseStudies } from '@/modules/courses/components/sections/course-before-after-case-studies';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { CoursePageEphemera } from '@/modules/courses/components/sections/course-page-ephemera';

/**
 * The three Nurse Practitioner specialty landing pages (FNP / AGNP / PMHNP)
 * render the identical section sequence off the same course blueprint — only
 * the slug and breadcrumb label differ — so they share one dynamic route.
 * `generateStaticParams` prerenders the three; any other segment fails the
 * `isSpecialty` guard below and `notFound()`s. (A `dynamicParams = false`
 * segment config is rejected under `cacheComponents`, so the runtime guard is
 * the supported way to reject unknown slugs.)
 */
const SPECIALTIES = ['fnp', 'agnp', 'pmhnp'] as const;
type Specialty = (typeof SPECIALTIES)[number];

function isSpecialty(value: string): value is Specialty {
  return SPECIALTIES.some((specialty) => specialty === value);
}

interface PageProps {
  params: Promise<{ specialty: string }>;
}

export function generateStaticParams(): Array<{ specialty: Specialty }> {
  return SPECIALTIES.map((specialty) => ({ specialty }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { specialty } = await params;
  if (!isSpecialty(specialty)) return {};
  const course = await fetchCourseBySlug(specialty);
  if (!course) return {};
  return buildCourseMetadata(course, `/nurse-practitioner/${specialty}`);
}

export default async function NursePractitionerSpecialtyPage({ params }: PageProps) {
  const { specialty } = await params;
  if (!isSpecialty(specialty)) notFound();

  const course = await fetchCourseBySlug(specialty);
  if (!course) notFound();

  const path = `/nurse-practitioner/${specialty}`;

  return (
    <>
      <CourseHero hero={course.hero} statsStrip={course.statsStrip} guarantee={course.guarantee} />
      <CourseSocialProofBar proof={course.socialProof} />
      <CourseGuaranteeBadgeSection guarantee={course.guarantee} />
      {course.boardComparator ? (
        <CourseAanpVsAncc comparator={course.boardComparator} />
      ) : null}
      <CoursePricingTiers tiers={course.pricingTiers} guarantee={course.guarantee} />
      <CourseComparisonTable tiers={course.pricingTiers} rows={course.comparisonRows} />
      <CourseInstructorProfiles instructors={course.instructors} />
      <CourseBeforeAfterCaseStudies caseStudies={course.caseStudies} />
      <CourseFaq items={course.faq} />
      <CoursePageEphemera
        course={course}
        path={path}
        breadcrumbs={[
          { name: 'Courses', path: '/courses' },
          { name: 'Nurse Practitioner', path: '/nurse-practitioner' },
          { name: specialty.toUpperCase(), path },
        ]}
      />
    </>
  );
}
