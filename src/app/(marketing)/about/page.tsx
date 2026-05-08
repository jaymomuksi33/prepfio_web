import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'About NurseAce',
  description:
    'NurseAce is built by practicing US RNs and NPs for the next generation of nurses preparing for the NCLEX, TEAS, HESI, and beyond.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <article className="section">
      <div className="container max-w-3xl space-y-8">
        <span className="eyebrow">About</span>
        <h1 className="display-h1">
          Built by nurses <span className="display-accent">who passed.</span>
        </h1>
        <p className="lead">
          NurseAce was founded in 2023 — when the NCLEX changed and most prep platforms didn&apos;t.
          We rebuilt every question, every rationale, every simulation from scratch, alongside
          practicing US RNs and NPs.
        </p>
        <p className="lead">
          Our north star is one number: how many of our students pass on first attempt. We tune
          every product decision against it.
        </p>
      </div>
    </article>
  );
}
