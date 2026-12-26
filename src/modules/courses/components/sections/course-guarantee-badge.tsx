import { ShieldCheck, Check } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';
import type { CourseGuarantee } from '@/modules/courses/types';

interface CourseGuaranteeBadgeProps {
  /**
   * Optional guarantee data. When omitted (e.g. courses with no
   * pass/refund commitments) the badge renders nothing.
   */
  guarantee?: CourseGuarantee;
  placement?: 'hero' | 'pricing';
  className?: string;
}

export function CourseGuaranteeBadge({
  guarantee,
  placement = 'pricing',
  className,
}: CourseGuaranteeBadgeProps) {
  if (!guarantee) return null;
  if (placement === 'hero') {
    return (
      <div
        className={cn(
          'inline-flex items-center gap-2 rounded-full border border-success/40 bg-success/10 px-3 py-1.5 text-xs font-medium text-success-text',
          className,
        )}
      >
        <ShieldCheck size={14} aria-hidden="true" />
        <span>{guarantee.badgeText}</span>
      </div>
    );
  }

  return (
    <section
      aria-labelledby="guarantee-headline"
      className={cn(
        'relative overflow-hidden rounded-3xl border border-success/30 bg-success/5 p-7 sm:p-9',
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-success/15 blur-3xl"
      />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
        <div className="flex shrink-0 items-center gap-3">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-success/20 text-success-text">
            <ShieldCheck size={28} aria-hidden="true" />
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-success-text">
            {guarantee.badgeText}
          </span>
        </div>
        <div className="flex-1 space-y-4">
          <h3 id="guarantee-headline" className="font-display text-2xl leading-tight tracking-tight">
            {guarantee.headline}
          </h3>
          <ul className="grid gap-2 text-sm text-foreground sm:grid-cols-3">
            {guarantee.bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-2 rounded-xl border border-success/20 bg-card/60 px-3 py-2.5"
              >
                <span
                  aria-hidden
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success"
                />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          {guarantee.eligibility && guarantee.eligibility.length > 0 ? (
            <details className="group rounded-2xl border border-success/20 bg-card/60 open:bg-card/80">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 font-mono text-[0.75rem] uppercase tracking-widest text-success-text">
                <span>How to qualify · {guarantee.eligibility.length} conditions</span>
                <span
                  aria-hidden
                  className="text-success-text/70 transition-transform group-open:rotate-180"
                >
                  ▾
                </span>
              </summary>
              <ul className="space-y-2 px-4 pb-4 text-sm text-foreground">
                {guarantee.eligibility.map((e) => (
                  <li key={e} className="flex items-start gap-2">
                    <Check
                      size={14}
                      className="mt-0.5 shrink-0 text-success-text"
                      aria-hidden="true"
                    />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </details>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/**
 * The standard page-level placement of {@link CourseGuaranteeBadge}: the badge
 * in the `max-w-5xl` container section every course landing page used. Renders
 * nothing when the course has no guarantee, so callers no longer need to guard
 * (and the four pages that didn't guard no longer emit an empty section).
 */
export function CourseGuaranteeBadgeSection({ guarantee }: { guarantee?: CourseGuarantee }) {
  if (!guarantee) return null;
  return (
    <section className="section">
      <div className="container max-w-5xl">
        <CourseGuaranteeBadge guarantee={guarantee} placement="pricing" />
      </div>
    </section>
  );
}
