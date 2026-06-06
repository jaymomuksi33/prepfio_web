import { ArrowRight, Check } from 'lucide-react';
import { CourseCtaButton } from '@/modules/courses/components/sections/course-cta-button';
import type { CourseFinalCtaOverride } from '@/modules/courses/types';

interface CourseFinalCtaProps {
  /** Per-course closing-CTA content from the course entry. */
  cta: CourseFinalCtaOverride;
}

/**
 * Per-course closing CTA — rendered in place of the shared
 * `sections/final-cta` singleton when a course defines its own.
 *
 * The shared block is deliberately page-agnostic (one edit updates home,
 * about, and every course), so exam-specific closing copy ("Start your
 * NCLEX-RN prep in the next 60 seconds") needs this override rather than an
 * edit to the singleton. Keeps the same gradient-panel treatment, drops the
 * shared nurse portrait — the override leads with copy + trust bullets.
 *
 * Server component: CTAs are leaf client components via {@link CourseCtaButton}.
 */
export function CourseFinalCta({ cta }: CourseFinalCtaProps) {
  return (
    <section className="section">
      <div className="container">
        <div
          className="relative isolate overflow-hidden rounded-[2.25rem] border border-border p-8 shadow-[0_30px_80px_-30px_color-mix(in_oklch,var(--accent)_35%,transparent)] md:p-14 lg:p-16"
          style={{
            background:
              'radial-gradient(60% 80% at 90% 100%, color-mix(in oklch, var(--accent) 28%, transparent), transparent 65%), radial-gradient(70% 90% at 0% 0%, color-mix(in oklch, var(--accent-soft) 90%, transparent), transparent 60%), var(--bg-tint)',
          }}
        >
          {/* Grid backdrop — texture under the copy. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage:
                'linear-gradient(to right, color-mix(in oklch, var(--accent) 30%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--accent) 30%, transparent) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              maskImage: 'radial-gradient(80% 80% at 80% 100%, black, transparent 70%)',
            }}
          />

          <div className="relative mx-auto max-w-2xl space-y-7 text-center">
            {cta.eyebrow ? <span className="eyebrow">{cta.eyebrow}</span> : null}
            <h2 className="display-h2 mx-auto">
              {cta.headline}
              {cta.headlineAccent ? (
                <>
                  {' '}
                  <span className="display-accent">{cta.headlineAccent}</span>
                </>
              ) : null}
            </h2>
            {cta.body ? <p className="lead mx-auto">{cta.body}</p> : null}

            {cta.bullets.length > 0 ? (
              <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
                {cta.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="inline-flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground"
                  >
                    <Check size={14} className="text-accent" aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <CourseCtaButton
                cta={cta.primaryCta}
                size="lg"
                variant="primary"
                trailing={<ArrowRight size={18} aria-hidden="true" />}
              />
              <CourseCtaButton cta={cta.secondaryCta} size="lg" variant="ghost" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
