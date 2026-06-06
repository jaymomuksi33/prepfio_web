import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildCourseMetadata } from '@/modules/courses/lib/course-metadata';
import { CoursePageTint } from '@/modules/courses/components/page-tint';
import { CourseHero } from '@/modules/courses/components/sections/course-hero';
import { CourseHesiHeroMosaic } from '@/modules/courses/components/sections/course-hesi-hero-mosaic';
import { CourseSocialProofBar } from '@/modules/courses/components/sections/course-social-proof-bar';
import { CourseVideoEmbed } from '@/modules/courses/components/sections/course-video-embed';
import { CourseSubjectMatrix } from '@/modules/courses/components/sections/course-subject-matrix';
import { CourseSchoolCutoffExplorer } from '@/modules/courses/components/sections/course-school-cutoff-explorer';
import { CourseHesiWhoFor } from '@/modules/courses/components/sections/course-hesi-who-for';
import { CourseFeatureGrid } from '@/modules/courses/components/sections/course-feature-grid';
import { CourseHesiWhyPrepare } from '@/modules/courses/components/sections/course-hesi-why-prepare';
import { CourseHesiHowItWorks } from '@/modules/courses/components/sections/course-hesi-how-it-works';
import { CourseSelfPacedAdvantage } from '@/modules/courses/components/sections/course-self-paced-advantage';
import { CourseAuthorship } from '@/modules/courses/components/sections/course-authorship';
import { CoursePricingTiers } from '@/modules/courses/components/sections/course-pricing-tiers';
import { CourseComparisonTable } from '@/modules/courses/components/sections/course-comparison-table';
import { CourseInstructorProfiles } from '@/modules/courses/components/sections/course-instructor-profiles';
import { CourseBeforeAfterCaseStudies } from '@/modules/courses/components/sections/course-before-after-case-studies';
import { CourseTestimonials } from '@/modules/courses/components/sections/course-testimonials';
import { CourseRetakeCost } from '@/modules/courses/components/sections/course-retake-cost';
import { CourseGuaranteeBadge } from '@/modules/courses/components/sections/course-guarantee-badge';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { CourseFinalCta } from '@/modules/courses/components/sections/course-final-cta';
import { CourseLegalDisclaimer } from '@/modules/courses/components/sections/course-legal-disclaimer';
import { CoursePageEphemera } from '@/modules/courses/components/sections/course-page-ephemera';
import { ExamPassFeed } from '@/modules/exams/components/sections/exam-pass-feed';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';

const SLUG = 'hesi-a2' as const;
const PATH = '/pre-nursing/hesi-a2';

export async function generateMetadata(): Promise<Metadata> {
  const course = await fetchCourseBySlug(SLUG);
  if (!course) return {};
  return buildCourseMetadata(course, PATH);
}

/**
 * HESI A2 landing page.
 *
 * Page personality: "the 8-subject specialist." The defining HESI value
 * prop is breadth (all 8 subjects covered with depth on the science
 * triad) so the page leads with the subjects, not the platform.
 *
 * Distinctive treatments vs NCLEX-RN / TEAS:
 * - Hero visual is the 8-subject brick mosaic, not a portrait
 * - Signature section (`CourseSubjectMatrix`) sits immediately after the
 *   pass-feed — the visitor sees "yes, all 8 subjects, here's exactly
 *   what's tested in each" before any pricing or feature pitch
 * - Feature grid is demoted below How-It-Works because the matrix already
 *   handles "what's covered" — the grid only adds platform-level features
 * - Color tint is emerald via `course.color: 'emerald'`
 */
export default async function HesiA2Page() {
  const course = await fetchCourseBySlug(SLUG);
  if (!course) notFound();

  return (
    <CoursePageTint color={course.color}>
      <CourseHero
        hero={course.hero}
        statsStrip={course.statsStrip}
        guarantee={course.guarantee}
        visualSlot={<CourseHesiHeroMosaic />}
      />
      <CourseSocialProofBar proof={course.socialProof} />
      {course.passFeedEvents ? <ExamPassFeed events={course.passFeedEvents} /> : null}

      {/* SIGNATURE SECTION — placed high so the 8-subject answer comes
          before any pitch. */}
      {course.subjectMatrix ? (
        <CourseSubjectMatrix section={course.subjectMatrix} />
      ) : null}
      {course.schoolCutoffs ? (
        <CourseSchoolCutoffExplorer section={course.schoolCutoffs} />
      ) : null}

      {course.hero.heroVideoUrl && course.hero.heroVideoPoster ? (
        <CourseVideoEmbed
          url={course.hero.heroVideoUrl}
          posterSrc={course.hero.heroVideoPoster}
          title={course.title}
        />
      ) : null}
      {course.whyChoose ? (
        <CourseHesiWhyPrepare section={course.whyChoose} />
      ) : null}
      {course.howItWorks ? (
        <CourseHesiHowItWorks section={course.howItWorks} />
      ) : null}
      {course.whoFor ? <CourseHesiWhoFor whoFor={course.whoFor} /> : null}
      {course.featureGrid ? <CourseFeatureGrid featureGrid={course.featureGrid} /> : null}
      {course.selfPaced ? <CourseSelfPacedAdvantage section={course.selfPaced} /> : null}
      {course.guarantee ? (
        <section className="section">
          <div className="container max-w-5xl">
            <CourseGuaranteeBadge guarantee={course.guarantee} placement="pricing" />
          </div>
        </section>
      ) : null}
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
          { name: 'HESI A2', path: PATH },
        ]}
      />
    </CoursePageTint>
  );
}
