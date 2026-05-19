import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchCourseBySlug } from '@/modules/courses/lib/api-client';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { CourseHero } from '@/modules/courses/components/sections/course-hero';
import { CourseHeroPortrait } from '@/modules/courses/components/sections/course-hero-portrait';
import { CourseSocialProofBar } from '@/modules/courses/components/sections/course-social-proof-bar';
import { CourseVideoEmbed } from '@/modules/courses/components/sections/course-video-embed';
import { CourseWhoFor } from '@/modules/courses/components/sections/course-who-for';
import { CourseFeatureGrid } from '@/modules/courses/components/sections/course-feature-grid';
import { CourseWhyChoose } from '@/modules/courses/components/sections/course-why-choose';
import { CourseHowItWorks } from '@/modules/courses/components/sections/course-how-it-works';
import { CourseSelfPacedAdvantage } from '@/modules/courses/components/sections/course-self-paced-advantage';
import { CourseAuthorship } from '@/modules/courses/components/sections/course-authorship';
import { CoursePricingTiers } from '@/modules/courses/components/sections/course-pricing-tiers';
import { CourseComparisonTable } from '@/modules/courses/components/sections/course-comparison-table';
import { CourseInstructorProfiles } from '@/modules/courses/components/sections/course-instructor-profiles';
import { CourseBeforeAfterCaseStudies } from '@/modules/courses/components/sections/course-before-after-case-studies';
import { CourseTestimonials } from '@/modules/courses/components/sections/course-testimonials';
import { CourseFaq } from '@/modules/courses/components/sections/course-faq';
import { CoursePageEphemera } from '@/modules/courses/components/sections/course-page-ephemera';
import { ExamPassFeed } from '@/modules/exams/components/sections/exam-pass-feed';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';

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
      <CourseHero
        hero={course.hero}
        statsStrip={course.statsStrip}
        visualSlot={
          <CourseHeroPortrait
            src="/images/exams/teas.png"
            alt="A NurseAce student practicing on the NCLEX-RN question bank"
            stat={{ value: '3,400', label: 'NGN-aligned questions' }}
            badge="2026 NGN"
          />
        }
      />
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
      <CourseWhyChoose
        headline={
          <>
            Why prepare for <span className="display-accent">NCLEX-RN</span>{' '}
            with us?
          </>
        }
        subline="Four reasons our top-scoring students said mattered most — outcomes, not features."
        benefits={[
          {
            id: 'rn-why-pass',
            icon: 'target',
            outcome: 'Walk in test day knowing what’s coming',
            explainer:
              "Practice on NGN items written by US-licensed RNs to the April 2026 NCSBN test plan. No surprise item types, no unfamiliar interface.",
          },
          {
            id: 'rn-why-time',
            icon: 'clock',
            outcome: 'Cut prep time from 10 weeks to 6',
            explainer:
              "The adaptive planner pulls you toward your weakest categories first. Most students sit NCLEX confident in 6 focused weeks.",
          },
          {
            id: 'rn-why-authors',
            icon: 'shield',
            outcome: 'Written by nurses who have sat the exam',
            explainer:
              '32 US-licensed RN + NP authors, every question reviewed by a second clinician and an educator. No content farm, no AI generator, no test-prep generalists.',
          },
          {
            id: 'rn-why-confidence',
            icon: 'brain',
            outcome: 'Stop guessing, see your pass probability',
            explainer:
              "Every readiness assessment outputs a Low → Very High score. 92% of Yellow or Green scorers pass first try.",
          },
        ]}
      />
      <CourseHowItWorks
        headline={
          <>
            Get started in <span className="display-accent">3 steps</span>
          </>
        }
        subline="From signup to your first practice question in under 60 seconds — no gated onboarding, no scheduling calls."
        steps={[
          {
            id: 'rn-step-1',
            title: 'Take the free practice test',
            description:
              'Email + exam date. 50 real NGN-aligned questions. We score you against the actual NCLEX-RN test plan in minutes.',
            meta: 'Takes 60 seconds · no credit card',
          },
          {
            id: 'rn-step-2',
            title: 'Get matched to a plan',
            description:
              'Your diagnostic score routes you to the plan most likely to get you a 75-question pass. Upgrade only if you want to.',
            meta: 'Personalised match in seconds',
          },
          {
            id: 'rn-step-3',
            title: 'Drill the right questions, daily',
            description:
              'Adaptive planner picks the next 30 questions based on your weak categories. Spaced-repetition flashcards seal what you miss.',
            meta: 'Median student passes in 6 weeks',
          },
        ]}
      />
      {course.whoFor ? <CourseWhoFor whoFor={course.whoFor} /> : null}
      {course.featureGrid ? <CourseFeatureGrid featureGrid={course.featureGrid} /> : null}
      <CourseSelfPacedAdvantage />
      <CoursePricingTiers tiers={course.pricingTiers} />
      <CourseComparisonTable tiers={course.pricingTiers} rows={course.comparisonRows} />
      <CourseAuthorship
        stats={[
          { value: '32', label: 'US-licensed RN + NP authors' },
          { value: '4-step', label: 'review on every question' },
          { value: '100%', label: 'aligned to April 2026 NCSBN plan' },
          { value: 'Quarterly', label: 'refresh — no stale items' },
        ]}
      />
      <CourseInstructorProfiles
        instructors={course.instructors}
        headline="Taught by US-licensed RNs, NPs, and DNP-credentialed educators."
        subline="Every question and rationale is authored by a board-certified clinician who has sat (and passed) NCLEX-RN — not a test-prep generalist."
      />
      <CourseBeforeAfterCaseStudies caseStudies={course.caseStudies} />

      <CourseTestimonials
        eyebrow="Reviews · 4.9 ★ across 3,200+ ratings"
        headline={
          <>
            What our <span className="display-accent">students</span> say
          </>
        }
        subline="Real NurseAce students. Real outcomes. Don’t take our word for it — take theirs."
        testimonials={[
          {
            id: 'rn-tst-1',
            name: 'Amina O.',
            role: 'RN, Houston, TX',
            outcome: 'Passed NCLEX-RN in 75 questions',
            rating: 5,
            quote:
              "Three weeks of daily 30-question drills and the readiness assessment told me I was Green. Walked into Pearson and passed in 75 — exactly what the Predictor said.",
          },
          {
            id: 'rn-tst-2',
            name: 'Marcus L.',
            role: 'BSN, Phoenix, AZ',
            outcome: 'Passed first try, new-grad job intact',
            rating: 5,
            quote:
              "I had a contingent offer at a Level-1 trauma center. The Sure PASS coaching session changed how I read NGN cases. Now I'm orienting in the ER.",
          },
          {
            id: 'rn-tst-3',
            name: 'Priya K.',
            role: 'IEN — RN, Boston, MA',
            outcome: 'NCLEX-RN passed on first US attempt',
            rating: 5,
            quote:
              "I trained in Mumbai and the delegation and HIPAA scope was a total shift for me. The rationales spelled out the why every single time. That alone got me past first try.",
          },
          {
            id: 'rn-tst-4',
            name: 'Grace W.',
            role: 'RN, Atlanta, GA',
            outcome: 'Passed in 82 questions, 5-week prep',
            rating: 5,
            quote:
              "I worked two retail shifts a week through prep and the mobile app saved me. I drilled on my phone during breaks. The flashcards put the hard-to-remember labs on rotation automatically.",
          },
          {
            id: 'rn-tst-5',
            name: 'Tasha B.',
            role: 'RN, Cleveland, OH',
            outcome: 'Retaker — passed in 75 on second try',
            rating: 5,
            quote:
              "I failed once with another provider. Switched to Intense PREP, did the daily check-ins for six weeks, passed in 75. The coach diagnosis was: I was overthinking SATA items. They fixed that.",
          },
          {
            id: 'rn-tst-6',
            name: 'Carlos D.',
            role: 'BSN, Miami, FL',
            outcome: 'Sure PASS — passed in 85',
            rating: 5,
            quote:
              'The two 1-on-1 sessions on Sure PASS rebuilt how I read NGN questions. I went from second-guessing every SATA item to picking the right options on the first read.',
          },
        ]}
      />

      <section className="section section-tint">
        <div className="container max-w-5xl">
          <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-center">
            <div className="space-y-4">
              <span className="eyebrow">Cost of failing</span>
              <h2 className="display-h2">What does a retake cost?</h2>
              <p className="lead">
                About $5,800 and 90 days. Failing NCLEX-RN doesn&apos;t just cost
                the retake fee — it costs months of lost wages, a possible
                rescinded job offer, and the emotional tax of doing this
                twice. The math compounds.
              </p>
            </div>
            <ul className="space-y-2.5 rounded-3xl border border-border bg-card p-7 shadow-sm text-sm">
              <li className="flex items-start gap-2.5"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /><span><strong className="text-foreground">$400</strong> — NCSBN retake fee per attempt</span></li>
              <li className="flex items-start gap-2.5"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /><span><strong className="text-foreground">45–90 days</strong> — mandatory wait before you can re-sit</span></li>
              <li className="flex items-start gap-2.5"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /><span><strong className="text-foreground">~$5,400/mo</strong> — RN wages forfeited during the wait</span></li>
              <li className="flex items-start gap-2.5"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /><span><strong className="text-foreground">Job-offer revocation risk</strong> — some hires are contingent on passing</span></li>
              <li className="flex items-start gap-2.5 pt-2 border-t border-border/60"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success" /><span><strong className="text-foreground">Pass first try</strong> and skip every line above</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CourseFaq items={course.faq} />
      <FinalCta />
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
