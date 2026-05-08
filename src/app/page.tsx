import { fetchAllExams } from '@/modules/exams/lib/api-client';
import { fetchAllFaqs } from '@/modules/faqs/lib/api-client';
import { fetchAllFeatures } from '@/modules/features/lib/api-client';
import { fetchAllPricingPlans } from '@/modules/pricing/lib/api-client';
import { fetchAllStats } from '@/modules/stats/lib/api-client';
import { fetchAllTestimonials } from '@/modules/testimonials/lib/api-client';
import { fetchSiteGlobals } from '@/modules/globals/lib/api-client';
import { Hero } from '@/modules/landing/components/sections/hero';
import { LiveTicker } from '@/modules/landing/components/sections/live-ticker';
import { LogosStrip } from '@/modules/landing/components/sections/logos-strip';
import { WhyChoose } from '@/modules/landing/components/sections/why-choose';
import { ExamsSection } from '@/modules/landing/components/sections/exams-section';
import { StepsSection } from '@/modules/landing/components/sections/steps-section';
import { StatsSection } from '@/modules/landing/components/sections/stats-section';
import { FeaturesSection } from '@/modules/landing/components/sections/features-section';
import { PassPrediction } from '@/modules/landing/components/sections/pass-prediction';
import { NgnShowcase } from '@/modules/landing/components/sections/ngn-showcase';
import { StudyPlanGenerator } from '@/modules/landing/components/sections/study-plan-generator';
import { TestimonialsSection } from '@/modules/landing/components/sections/testimonials-section';
import { PricingSection } from '@/modules/landing/components/sections/pricing-section';
import { FaqSection } from '@/modules/landing/components/sections/faq-section';
import { RatedStrip } from '@/modules/landing/components/sections/rated-strip';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';
import { FaqJsonLd, OrganizationJsonLd } from '@/modules/seo/components/json-ld';

export default async function HomePage() {
  const [globals, exams, features, stats, testimonials, plans, faqs] = await Promise.all([
    fetchSiteGlobals(),
    fetchAllExams(),
    fetchAllFeatures(),
    fetchAllStats(),
    fetchAllTestimonials(),
    fetchAllPricingPlans(),
    fetchAllFaqs(),
  ]);

  return (
    <>
      <OrganizationJsonLd brand={globals.brand} />
      <FaqJsonLd faqs={faqs} />

      <Hero hero={globals.hero} />
      <LiveTicker />
      <LogosStrip />
      <WhyChoose />
      <ExamsSection exams={exams} />
      <StepsSection />
      <StatsSection stats={stats} />
      <FeaturesSection features={features} />
      <PassPrediction />
      <NgnShowcase />
      <StudyPlanGenerator />
      <TestimonialsSection testimonials={testimonials} />
      <PricingSection plans={plans} />
      <FaqSection faqs={faqs} />
      <RatedStrip />
      <FinalCta />
    </>
  );
}
