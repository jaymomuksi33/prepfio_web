import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { BreadcrumbJsonLd } from '@/modules/seo/components/json-ld';
import { ExamHero } from '@/modules/exams/components/sections/exam-hero';
import { ExamFacts } from '@/modules/exams/components/sections/exam-facts';
import { FinalCta } from '@/modules/landing/components/sections/final-cta';

export const metadata: Metadata = buildMetadata({
  title: 'HESI Exit (E²) — NCLEX Predictor Exam',
  description:
    'HESI Exit explained: format, scoring, what your nursing program expects, and how to prep.',
  path: '/exams/hesi/exit',
});

export default function HesiExitExamPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Exams', path: '/exams' },
          { name: 'HESI', path: '/exams/hesi' },
          { name: 'HESI Exit', path: '/exams/hesi/exit' },
        ]}
      />
      <ExamHero
        eyebrow="HESI Exit (E²)"
        h1="The exam your program uses"
        h1Accent="to predict your NCLEX pass."
        lead="A high HESI Exit score is one of the strongest predictors of first-try NCLEX-RN success. Some programs require a minimum to graduate. Bomb it once, and you may be re-sitting before pinning."
      />
      <ExamFacts
        facts={[
          { label: 'Items', value: '150' },
          { label: 'Format', value: 'NCLEX-style' },
          { label: 'Stakes', value: 'Program-dependent' },
          { label: 'Predicts', value: 'NCLEX-RN pass' },
        ]}
      />
      <section className="section">
        <div className="container">
          <div
            className="rounded-3xl border border-border p-8 md:p-12"
            style={{
              background:
                'radial-gradient(70% 100% at 0% 0%, color-mix(in oklch, var(--accent-soft) 70%, transparent), transparent), var(--bg-tint)',
            }}
          >
            <span className="eyebrow">Strong on HESI Exit = strong on NCLEX</span>
            <h2 className="display-h2 mt-5 max-w-3xl">
              The Nursing School companion <span className="display-accent">preps you for both.</span>
            </h2>
            <p className="lead mt-4 max-w-2xl">
              If you&apos;re prepping for the Exit, you&apos;re prepping for the NCLEX. NurseAce&apos;s
              Nursing School companion has the question bank, NGN items, and pass prediction to get
              both done at once.
            </p>
            <Link
              href="/nursing-school"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
            >
              Open Nursing School
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
