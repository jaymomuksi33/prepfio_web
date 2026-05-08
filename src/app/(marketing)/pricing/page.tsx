import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { fetchAllPricingPlans } from '@/modules/pricing/lib/api-client';
import { PricingSection } from '@/modules/landing/components/sections/pricing-section';

export const metadata: Metadata = buildMetadata({
  title: 'Pricing',
  description:
    'Simple plans for NCLEX, TEAS 7, HESI A2, and Nursing Test Banks. Cancel anytime, 30-day money-back guarantee.',
  path: '/pricing',
});

export default async function PricingPage() {
  const plans = await fetchAllPricingPlans();
  return (
    <>
      <section className="section pb-0">
        <div className="container max-w-3xl text-center">
          <span className="eyebrow">Pricing</span>
          <h1 className="display-h1 mt-5">
            Less than a textbook. <span className="display-accent">Worth more than your time.</span>
          </h1>
        </div>
      </section>
      <PricingSection plans={plans} />
    </>
  );
}
