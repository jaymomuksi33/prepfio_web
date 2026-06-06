import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildCourseMetadata } from '@/modules/courses/lib/course-metadata';
import { CoursePageTint } from '@/modules/courses/components/page-tint';
import { CourseHero } from '@/modules/courses/components/sections/course-hero';
import { CourseHeroPortrait } from '@/modules/courses/components/sections/course-hero-portrait';
import { CourseSocialProofBar } from '@/modules/courses/components/sections/course-social-proof-bar';
import { CourseNgnAngle } from '@/modules/courses/components/sections/course-ngn-angle';
import { CourseRnVsPnExplainer } from '@/modules/courses/components/sections/course-rn-vs-pn-explainer';
import { CourseTestPlanCoverage } from '@/modules/courses/components/sections/course-test-plan-coverage';
import { CourseNclexWhoFor } from '@/modules/courses/components/sections/course-nclex-who-for';
import { CourseFeatureGrid } from '@/modules/courses/components/sections/course-feature-grid';
import { CourseNclexWhyPrepare } from '@/modules/courses/components/sections/course-nclex-why-prepare';
import { CourseNclexHowItWorks } from '@/modules/courses/components/sections/course-nclex-how-it-works';
import { CourseSelfPacedAdvantage } from '@/modules/courses/components/sections/course-self-paced-advantage';
import { CourseGuaranteeBadge } from '@/modules/courses/components/sections/course-guarantee-badge';
import { CourseAuthorship } from '@/modules/courses/components/sections/course-authorship';
import { CoursePricingTiers } from '@/modules/courses/components/sections/course-pricing-tiers';
import { CourseComparisonTable } from '@/modules/courses/components/sections/course-comparison-table';
import { CourseInstructorProfiles } from '@/modules/courses/components/sections/course-instructor-profiles';
import { CourseBeforeAfterCaseStudies } from '@/modules/courses/components/sections/course-before-after-case-studies';
import { CourseRetakeCost } from '@/modules/courses/components/sections/course-retake-cost';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { CourseFinalCta } from '@/modules/courses/components/sections/course-final-cta';
import { CourseLegalDisclaimer } from '@/modules/courses/components/sections/course-legal-disclaimer';
import { CoursePageEphemera } from '@/modules/courses/components/sections/course-page-ephemera';
import { ExamPassFeed } from '@/modules/exams/components/sections/exam-pass-feed';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';

const SLUG = 'nclex-pn' as const;
const PATH = '/nclex-pn';

export async function generateMetadata(): Promise<Metadata> {
  const course = await fetchCourseBySlug(SLUG);
  if (!course) return {};
  return buildCourseMetadata(course, PATH);
}

/**
 * NCLEX-PN landing page.
 *
 * Page personality: "the only bank that knows PN ≠ RN." The signature move is
 * `CourseRnVsPnExplainer` placed right after the NGN angle — the single most
 * important PN-specific message is "don't study for the RN exam if you're
 * sitting the PN," because most PN students get sold RN-borrowed banks. The
 * test-plan coverage that follows leads with Coordinated Care (the PN scope),
 * reinforcing the point.
 *
 * All copy is CMS-driven — the frontend is a display shell. Sections that were
 * previously hardcoded in this file (authorship, instructors, testimonials,
 * cost-of-failing, pass feed) now read from the course entry.
 */
export default async function NclexPnPage() {
  const course = await fetchCourseBySlug(SLUG);
  if (!course) notFound();

  return (
    <CoursePageTint color={course.color}>
      <CourseHero
        hero={course.hero}
        statsStrip={course.statsStrip}
        visualSlot={
          <CourseHeroPortrait
            src="/images/exams/teas.png"
            alt="A Testavia student practicing on the NCLEX-PN question bank"
            stat={{ value: '3,000+', label: 'NGN-native PN questions' }}
            badge="2026 NGN"
          />
        }
      />
      <CourseSocialProofBar proof={course.socialProof} />
      {course.passFeedEvents ? <ExamPassFeed events={course.passFeedEvents} /> : null}

      {/* Signature pairing — name NGN out loud, then the PN-vs-RN scope split. */}
      {course.ngnAngle ? <CourseNgnAngle section={course.ngnAngle} /> : null}
      {course.examDifferentiator ? (
        <CourseRnVsPnExplainer differentiator={course.examDifferentiator} />
      ) : null}
      {course.testPlanCoverage ? (
        <CourseTestPlanCoverage section={course.testPlanCoverage} />
      ) : null}

      {course.whyChoose ? (
        <CourseNclexWhyPrepare section={course.whyChoose} examLabel="NCLEX-PN" />
      ) : null}
      {course.howItWorks ? (
        <CourseNclexHowItWorks section={course.howItWorks} examLabel="NCLEX-PN" />
      ) : null}
      {course.whoFor ? (
        <CourseNclexWhoFor whoFor={course.whoFor} examLabel="NCLEX-PN" />
      ) : null}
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
          { name: 'NCLEX-PN', path: PATH },
        ]}
      />
    </CoursePageTint>
  );
}
