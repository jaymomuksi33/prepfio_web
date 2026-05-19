import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { CourseHero } from '@/modules/courses/components/sections/course-hero';
import { CourseSocialProofBar } from '@/modules/courses/components/sections/course-social-proof-bar';
import { CourseVideoEmbed } from '@/modules/courses/components/sections/course-video-embed';
import { CourseGuaranteeBadge } from '@/modules/courses/components/sections/course-guarantee-badge';
import { CourseScorePredictor } from '@/modules/courses/components/sections/course-score-predictor';
import { CourseWhoFor } from '@/modules/courses/components/sections/course-who-for';
import { CourseFeatureGrid } from '@/modules/courses/components/sections/course-feature-grid';
import { CoursePricingTiers } from '@/modules/courses/components/sections/course-pricing-tiers';
import { CourseComparisonTable } from '@/modules/courses/components/sections/course-comparison-table';
import { CourseInstructorProfiles } from '@/modules/courses/components/sections/course-instructor-profiles';
import { CourseBeforeAfterCaseStudies } from '@/modules/courses/components/sections/course-before-after-case-studies';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { CoursePageEphemera } from '@/modules/courses/components/sections/course-page-ephemera';
import { ExamPassFeed } from '@/modules/exams/components/sections/exam-pass-feed';
import { SampleQuestion } from '@/modules/exams/components/sections/sample-question';

const SLUG = 'nclex-rn' as const;
const PATH = '/nclex-rn';

export async function generateMetadata(): Promise<Metadata> {
  const course = await fetchCourseBySlug(SLUG);
  if (!course) return {};
  return buildMetadata({
    title: course.title,
    description: course.metaDescription,
    path: PATH,
  });
}

export default async function NclexRnPage() {
  const course = await fetchCourseBySlug(SLUG);
  if (!course) notFound();

  return (
    <>
      <CourseHero hero={course.hero} statsStrip={course.statsStrip} guarantee={course.guarantee} />
      <CourseSocialProofBar proof={course.socialProof} />
      <ExamPassFeed
        events={[
          { name: 'Amina', city: 'Houston, TX', outcome: 'passed NCLEX-RN in 75 questions', time: '2 min ago' },
          { name: 'Marcus', city: 'Phoenix, AZ', outcome: 'passed NCLEX-RN first try', time: '9 min ago' },
          { name: 'Grace', city: 'Atlanta, GA', outcome: 'passed NCLEX-RN in 82 questions', time: '17 min ago' },
          { name: 'Priya', city: 'Boston, MA', outcome: 'passed NCLEX-RN first try', time: '24 min ago' },
        ]}
      />
      {course.hero.heroVideoUrl && course.hero.heroVideoPoster ? (
        <CourseVideoEmbed
          url={course.hero.heroVideoUrl}
          posterSrc={course.hero.heroVideoPoster}
          title={course.title}
        />
      ) : null}
      <section className="section">
        <div className="container max-w-5xl">
          <CourseGuaranteeBadge guarantee={course.guarantee} placement="pricing" />
        </div>
      </section>
      {course.whoFor ? <CourseWhoFor whoFor={course.whoFor} /> : null}
      {course.featureGrid ? <CourseFeatureGrid featureGrid={course.featureGrid} /> : null}
      {course.scorePredictor ? (
        <CourseScorePredictor
          config={course.scorePredictor}
          tiers={course.pricingTiers}
        />
      ) : null}
      <CoursePricingTiers tiers={course.pricingTiers} guarantee={course.guarantee} />
      <CourseComparisonTable tiers={course.pricingTiers} rows={course.comparisonRows} />
      <SampleQuestion
        examCode="NCLEX-RN"
        category="Reduction of Risk Potential"
        itemType="Extended Multiple Response (NGN)"
        headline="Try a real NGN item."
        subline="One of 750+ NGN-format items in the NurseAce bank. Same item style, same rationale depth."
        stem="The nurse is monitoring a client 6 hours after cardiac catheterization via the right femoral artery. Which findings require immediate intervention? Select all that apply."
        options={[
          { text: 'Cool, pale right foot with weak pedal pulse', correct: true },
          { text: 'Heart rate 78, regular', correct: false },
          { text: '3 cm expanding hematoma at insertion site', correct: true },
          { text: 'BP 110/72 mmHg', correct: false },
          { text: 'Numbness in the right leg with decreased capillary refill', correct: true },
        ]}
        rationale="After femoral catheterization, the priority is detecting bleeding and vascular compromise. A cool, pale foot with weak pulse points to acute limb ischemia. An expanding hematoma signals active bleeding at the access site. Numbness with decreased capillary refill confirms perfusion is impaired. HR 78 and BP 110/72 fall within normal ranges and do not require immediate intervention."
      />
      <CourseInstructorProfiles
        instructors={course.instructors}
        headline="Taught by US-licensed RNs, NPs, and DNP-credentialed educators."
        subline="Every question and rationale is authored by a board-certified clinician who has sat (and passed) NCLEX-RN — not a test-prep generalist."
      />
      <CourseBeforeAfterCaseStudies caseStudies={course.caseStudies} />

      <section className="section section-tint">
        <div className="container max-w-5xl">
          <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-center">
            <div className="space-y-4">
              <span className="eyebrow">Pass-first ROI</span>
              <h2 className="display-h2">
                Pass first try.{' '}
                <span className="display-accent">Save $5,800 and 90 days.</span>
              </h2>
              <p className="lead">
                Failing NCLEX-RN doesn&apos;t just cost the retake fee. It costs months of
                lost wages, a possible rescinded job offer, and the emotional tax of
                doing this twice. The math compounds.
              </p>
            </div>
            <ul className="space-y-2.5 rounded-3xl border border-border bg-card p-7 shadow-sm text-sm">
              <li className="flex items-start gap-2.5"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /><span><strong className="text-foreground">$400</strong> — NCSBN retake fee per attempt</span></li>
              <li className="flex items-start gap-2.5"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /><span><strong className="text-foreground">45–90 days</strong> — mandatory wait before you can re-sit</span></li>
              <li className="flex items-start gap-2.5"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /><span><strong className="text-foreground">~$5,400/mo</strong> — RN wages forfeited during the wait</span></li>
              <li className="flex items-start gap-2.5"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /><span><strong className="text-foreground">Job-offer revocation risk</strong> — some hires are contingent on passing</span></li>
              <li className="flex items-start gap-2.5 pt-2 border-t border-border/60"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success" /><span><strong className="text-foreground">Triple Pass Guarantee</strong> if you don&apos;t pass on Sure PASS</span></li>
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
          { name: 'NCLEX-RN', path: PATH },
        ]}
      />
    </>
  );
}
