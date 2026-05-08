import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Affiliates',
  description: 'Partner with NurseAce — content, tutoring, or community.',
  path: '/affiliates',
});

export default function AffiliatesPage() {
  return (
    <article className="section">
      <div className="container max-w-3xl space-y-6">
        <span className="eyebrow">Affiliates</span>
        <h1 className="display-h1">
          Partner with <span className="display-accent">NurseAce.</span>
        </h1>
        <p className="lead">
          We work with nursing-prep creators, tutors, and student communities. Email
          partnerships@nurseace.com with your audience and what you&apos;d like to build.
        </p>
      </div>
    </article>
  );
}
