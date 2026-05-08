import { TrustBadge } from '@/modules/courses/components/ui/trust-badge';
import type { TrustBadgeId } from '@/modules/courses/types';

interface CourseTrustBadgesProps {
  badges: readonly TrustBadgeId[];
  variant?: 'tile' | 'inline';
  className?: string;
}

export function CourseTrustBadges({
  badges,
  variant = 'tile',
  className,
}: CourseTrustBadgesProps) {
  if (badges.length === 0) return null;
  return (
    <div
      className={
        variant === 'tile'
          ? `flex flex-wrap items-center gap-2 ${className ?? ''}`
          : `flex flex-wrap items-center gap-x-4 gap-y-1.5 ${className ?? ''}`
      }
    >
      {badges.map((b) => (
        <TrustBadge key={b} badge={b} variant={variant} />
      ))}
    </div>
  );
}
