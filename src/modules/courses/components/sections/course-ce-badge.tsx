import { Award, Clock } from 'lucide-react';
import { cn } from '@/modules/core/lib/cn';
import type { CourseCeCredits } from '@/modules/courses/types';

interface CourseCeBadgeProps {
  credits: CourseCeCredits;
  variant?: 'inline' | 'block';
  className?: string;
}

export function CourseCeBadge({
  credits,
  variant = 'inline',
  className,
}: CourseCeBadgeProps) {
  if (variant === 'inline') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-2 rounded-full border border-warning/40 bg-warning/10 px-3.5 py-1.5 text-xs font-semibold text-warning-text',
          className,
        )}
        aria-label={credits.badgeImageAlt}
      >
        <Clock size={14} aria-hidden="true" />
        {credits.contactHours} CE contact hours included
      </span>
    );
  }

  return (
    <section
      className={cn(
        'overflow-hidden rounded-3xl border border-warning/30 bg-warning/5 p-7 sm:p-9',
        className,
      )}
    >
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-warning/20 text-warning-text">
          <Award size={28} aria-hidden="true" />
        </span>
        <div className="flex-1 space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-warning-text">
            {credits.accreditation}
          </p>
          <h3 className="font-display text-2xl leading-tight tracking-tight">
            Earn <span className="text-warning-text">{credits.contactHours} contact hours</span> on
            completion
          </h3>
          <p className="text-base text-ink-soft md:text-md">            Certificate downloadable from your dashboard. Accepted in all 50 state nursing
            boards.
          </p>
        </div>
      </div>
    </section>
  );
}
