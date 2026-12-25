import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildCourseMetadata } from '@/modules/courses/lib/course-metadata';
import { CoursePageTint } from '@/modules/courses/components/page-tint';
import { CourseHero } from '@/modules/courses/components/sections/course-hero';
import { CourseTeasHeroLift } from '@/modules/courses/components/sections/course-teas-hero-lift';
import { CourseSocialProofBar } from '@/modules/courses/components/sections/course-social-proof-bar';
import { CourseVideoEmbed } from '@/modules/courses/components/sections/course-video-embed';
import { CourseSchoolCutoffExplorer } from '@/modules/courses/components/sections/course-school-cutoff-explorer';
import { CourseTeasWhoFor } from '@/modules/courses/components/sections/course-teas-who-for';
import { CourseFeatureGrid } from '@/modules/courses/components/sections/course-feature-grid';
import { CourseTeasWhyPrepare } from '@/modules/courses/components/sections/course-teas-why-prepare';
import { CourseTeasHowItWorks } from '@/modules/courses/components/sections/course-teas-how-it-works';
import { CourseSelfPacedAdvantage } from '@/modules/courses/components/sections/course-self-paced-advantage';
import { CourseAuthorship } from '@/modules/courses/components/sections/course-authorship';
import { CoursePricingTiers } from '@/modules/courses/components/sections/course-pricing-tiers';
import { CourseComparisonTable } from '@/modules/courses/components/sections/course-comparison-table';
import { CourseInstructorProfiles } from '@/modules/courses/components/sections/course-instructor-profiles';
import { CourseBeforeAfterCaseStudies } from '@/modules/courses/components/sections/course-before-after-case-studies';
import { CourseTestimonials } from '@/modules/courses/components/sections/course-testimonials';
import { CourseRetakeCost } from '@/modules/courses/components/sections/course-retake-cost';
import { CourseGuaranteeBadgeSection } from '@/modules/courses/components/sections/course-guarantee-badge';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { CourseFinalCta } from '@/modules/courses/components/sections/course-final-cta';
import { CourseLegalDisclaimer } from '@/modules/courses/components/sections/course-legal-disclaimer';
import { CoursePageEphemera } from '@/modules/courses/components/sections/course-page-ephemera';
import { ExamPassFeed } from '@/modules/exams/components/sections/exam-pass-feed';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';
import { LiveCurriculumSection } from '@/modules/catalog/components/live-program';
import { fetchLiveCatalog } from '@/modules/catalog/lib/api-client';
import { programForService, SERVICE_PROGRAM_SLUGS } from '@/modules/courses/lib/service-availability';
import { DiagnosticPromo } from '@/modules/diagnostic/components/diagnostic-promo';

const SLUG = 'teas-7' as const;
const PATH = '/pre-nursing/teas-7';

export async function generateMetadata(): Promise<Metadata> {
  const course = await fetchCourseBySlug(SLUG);
  if (!course) return {};
  return buildCourseMetadata(course, PATH);
}

/**
 * TEAS 7 landing page.
 *
 * Page personality: "the admissions gate." TEAS is a means to an end —
 * getting into a specific BSN/ABSN program — so the page leads with
 * "where can your score get you" instead of "what's the platform."
 *
 * Distinctive treatments vs NCLEX-RN / HESI:
 * - Hero visual is a "before → after" score-lift panel (64 → 87,
 *   Hannah O., UT Austin BSN) — concrete student story instead of a
 *   generic portrait
 * - Signature section (`CourseSchoolCutoffExplorer`) sits immediately
 *   after the pass-feed — the visitor sees real BSN/ABSN cutoffs across
 *   tiers before any pricing pitch
 * - Color tint is violet via `course.color: 'violet'`
 */
export default async function Teas7Page() {
  const [course, catalog] = await Promise.all([fetchCourseBySlug(SLUG), fetchLiveCatalog()]);
  if (!course) notFound();
  const program = programForService(catalog, SLUG);

  return (
    <CoursePageTint color={course.color}>
      <CourseHero
        hero={course.hero}
        statsStrip={course.statsStrip}
        guarantee={course.guarantee}
        visualSlot={
          <CourseTeasHeroLift
            studentName={course.socialProof.featuredQuote.name}
            studentNote={course.socialProof.featuredQuote.credentials}
            trustValue={course.socialProof.passRate.value}
            trustLabel={course.socialProof.passRate.label}
          />
        }
      />
      <CourseSocialProofBar proof={course.socialProof} />
      <DiagnosticPromo programSlug={SERVICE_PROGRAM_SLUGS['teas-7'][0]} />
      {course.passFeedEvents ? <ExamPassFeed events={course.passFeedEvents} /> : null}

      {/* SIGNATURE SECTION — placed high so the "where can my score get me"
          answer comes before any pitch. */}
      {course.schoolCutoffs ? (
        <CourseSchoolCutoffExplorer section={course.schoolCutoffs} />
      ) : null}

      {/* What is open to students today, counted live from the app. */}
      {program ? <LiveCurriculumSection program={program} /> : null}

      {course.hero.heroVideoUrl && course.hero.heroVideoPoster ? (
        <CourseVideoEmbed
          url={course.hero.heroVideoUrl}
          posterSrc={course.hero.heroVideoPoster}
          title={course.title}
        />
      ) : null}
      {course.whyChoose ? (
        <CourseTeasWhyPrepare section={course.whyChoose} />
      ) : null}
      {course.howItWorks ? (
        <CourseTeasHowItWorks section={course.howItWorks} />
      ) : null}
      {course.whoFor ? <CourseTeasWhoFor whoFor={course.whoFor} /> : null}
      {course.featureGrid ? <CourseFeatureGrid featureGrid={course.featureGrid} /> : null}
      {course.selfPaced ? <CourseSelfPacedAdvantage section={course.selfPaced} /> : null}
      <CourseGuaranteeBadgeSection guarantee={course.guarantee} />
      <CoursePricingTiers
        tiers={course.pricingTiers}
        guarantee={course.guarantee}
        header={course.pricingHeader}
      />
      {course.comparisonRows.length > 0 ? (
        <CourseComparisonTable
          tiers={course.pricingTiers}
          rows={course.comparisonRows}
          columns={course.comparisonColumns}
        />
      ) : null}
      {course.authorship ? <CourseAuthorship {...course.authorship} /> : null}
      <CourseInstructorProfiles
        instructors={course.instructors}
        header={course.instructorsHeader}
      />
      <CourseBeforeAfterCaseStudies
        caseStudies={course.caseStudies}
        header={course.caseStudiesHeader}
      />
      {course.testimonialsBlock ? <CourseTestimonials {...course.testimonialsBlock} /> : null}
      {course.retakeCost ? <CourseRetakeCost section={course.retakeCost} /> : null}
      <CourseFaq items={course.faq} />
      {course.finalCta ? <CourseFinalCta cta={course.finalCta} /> : <FinalCta />}
      {course.legalDisclaimer ? (
        <CourseLegalDisclaimer text={course.legalDisclaimer} />
      ) : null}
      <CoursePageEphemera
        course={course}
        path={PATH}
        breadcrumbs={[
          { name: 'Courses', path: '/courses' },
          { name: 'Pre-Nursing', path: '/pre-nursing' },
          { name: 'TEAS 7', path: PATH },
        ]}
      />
    </CoursePageTint>
  );
}
