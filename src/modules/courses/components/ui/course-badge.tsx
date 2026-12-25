import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/modules/core/lib/cn';

const courseBadgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full font-mono text-[0.75rem] font-semibold uppercase tracking-widest',
  {
    variants: {
      variant: {
        popular: 'bg-accent text-accent-foreground shadow-sm',
        recommended:
          'border border-accent/40 bg-accent-soft text-accent-soft-foreground',
        bestValue:
          'bg-success/15 text-success-text border border-success/40',
        free:
          'border border-border bg-card text-ink-soft',
        neutral:
          'border border-border bg-card text-ink-soft',
      },
      size: {
        sm: 'px-2 py-0.5',
        md: 'px-2.5 py-1',
      },
    },
    defaultVariants: { variant: 'popular', size: 'md' },
  },
);

export interface CourseBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof courseBadgeVariants> {}

export function CourseBadge({
  className,
  variant,
  size,
  ...props
}: CourseBadgeProps) {
  return (
    <span
      className={cn(courseBadgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export function badgeVariantFor(
  badge: 'Most Popular' | 'Recommended' | 'Best Value' | 'Free' | undefined,
): 'popular' | 'recommended' | 'bestValue' | 'free' | 'neutral' {
  switch (badge) {
    case 'Most Popular':
      return 'popular';
    case 'Recommended':
      return 'recommended';
    case 'Best Value':
      return 'bestValue';
    case 'Free':
      return 'free';
    default:
      return 'neutral';
  }
}
