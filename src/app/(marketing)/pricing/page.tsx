import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { fetchAllCourses } from '@/modules/courses/lib/api-client';
import { fetchPageSeo } from '@/modules/pages/lib/api-client';
import { buildPricingCatalog } from '@/modules/pricing/lib/queries/pricing-catalog';
import { PricingHero } from '@/modules/pricing/components/sections/pricing-hero';
import { CatalogTabs } from '@/modules/pricing/components/sections/catalog-tabs';
import { TestimonialsSection } from '@/modules/pricing/components/sections/testimonials-section';
import { WhyTestavia } from '@/modules/pricing/components/sections/why-testavia';
import { PricingComparisonDrawer } from '@/modules/pricing/components/sections/pricing-comparison-drawer';
import { PricingFaq } from '@/modules/pricing/components/sections/pricing-faq';
import { PricingFinalCta } from '@/modules/pricing/components/sections/pricing-final-cta';

export async function generateMetadata(): Promise<Metadata> {
  const seo = await fetchPageSeo('pricing');
  return buildMetadata({ title: seo.title, description: seo.description, path: '/pricing' });
}

export default async function PricingPage() {
  const courses = await fetchAllCourses();
  const catalog = buildPricingCatalog(courses);

  return (
    <>
      <PricingHero catalogCount={catalog.length} />
      <CatalogTabs catalog={catalog} />
      <TestimonialsSection courses={courses} />
      <WhyTestavia />
      <PricingComparisonDrawer catalog={catalog} />
      <PricingFaq />
      <PricingFinalCta />
    </>
  );
}
