import { cn } from '@/modules/core/lib/cn';
import type { CoursePriceCell } from '@/modules/courses/types';

interface PriceDisplayProps {
  price: CoursePriceCell;
  durationLabel?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<PriceDisplayProps['size']>, string> = {
  sm: 'text-2xl',
  md: 'text-3xl',
  lg: 'text-4xl',
  xl: 'text-5xl',
};

export function PriceDisplay({
  price,
  durationLabel,
  size = 'lg',
  className,
}: PriceDisplayProps) {
  const showStrike = price.original && price.original > price.sale;
  return (
    <div className={cn('flex flex-wrap items-baseline gap-2', className)}>
      {showStrike ? (
        <span className="font-mono text-sm text-muted-foreground line-through decoration-2 decoration-destructive/60">
          ${price.original}
        </span>
      ) : null}
      <span
        className={cn(
          'font-display leading-none tracking-tight',
          SIZE_CLASSES[size],
        )}
      >
        ${price.sale}
      </span>
      {durationLabel ? (
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          / {durationLabel}
        </span>
      ) : null}
    </div>
  );
}
