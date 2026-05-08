import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'For schools',
  description: 'Bulk licensing and program-wide reporting for nursing schools.',
  path: '/for-schools',
});

export default function ForSchoolsPage() {
  return (
    <article className="section">
      <div className="container max-w-3xl space-y-6">
        <span className="eyebrow">For schools</span>
        <h1 className="display-h1">
          For deans, instructors, <span className="display-accent">and program directors.</span>
        </h1>
        <p className="lead">
          Cohort licensing, exit-exam dashboards, and student-progress reporting. Email
          schools@nurseace.com to request pricing and a demo.
        </p>
      </div>
    </article>
  );
}
