import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Refund policy',
  description:
    'Every NurseAce plan includes a 30-day money-back guarantee. No forms, no retention calls.',
  path: '/refund',
});

export default function RefundPage() {
  return (
    <article className="section">
      <div className="container max-w-3xl space-y-6">
        <span className="eyebrow">Refund policy</span>
        <h1 className="display-h1">
          30-day <span className="display-accent">money-back guarantee.</span>
        </h1>
        <p className="lead">
          Every plan ships with a no-questions-asked 30-day refund window. Email
          hello@nurseace.com once and we&apos;ll process it. No forms. No retention calls. We&apos;d
          rather you come back later than stay unhappy.
        </p>
      </div>
    </article>
  );
}
