import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { fetchAllCourses } from '@/modules/courses/lib/api-client';
import { buildPricingCatalog } from '@/modules/pricing/lib/queries/pricing-catalog';
import { PricingHero } from '@/modules/pricing/components/sections/pricing-hero';
import { PricingClient } from '@/modules/pricing/components/pricing-client';
import { TestimonialsSection } from '@/modules/pricing/components/sections/testimonials-section';
import { WhyTestavia } from '@/modules/pricing/components/sections/why-testavia';
import { PricingComparisonDrawer } from '@/modules/pricing/components/sections/pricing-comparison-drawer';
import { PricingFaq } from '@/modules/pricing/components/sections/pricing-faq';
import { PricingFinalCta } from '@/modules/pricing/components/sections/pricing-final-cta';

export const metadata: Metadata = buildMetadata({
  title: 'Pricing — every Testavia exam-prep course',
  description:
    'Pre-Nursing, Nursing School, NCLEX-RN/PN, NP boards, CCRN. Plans from $29. Triple Pass Guarantee. 30-day money-back, no questions asked.',
  path: '/pricing',
});

export default async function PricingPage() {
  // One fetch — catalog is derived synchronously from the same courses
  // array the tier panel needs. Avoids double-walking the cache.
  const courses = await fetchAllCourses();
  const catalog = buildPricingCatalog(courses);

  return (
    <>
      <PricingHero catalogCount={catalog.length} />
      <PricingClient catalog={catalog} courses={courses} />
      <TestimonialsSection courses={courses} />
      <WhyTestavia />
      <PricingComparisonDrawer catalog={catalog} />
      <PricingFaq />
      <PricingFinalCta />
    </>
  );
}
