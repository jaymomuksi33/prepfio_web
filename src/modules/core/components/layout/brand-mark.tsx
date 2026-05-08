import { cn } from '@/modules/core/lib/cn';

interface BrandMarkProps {
  name: string;
  mark: string;
  className?: string;
  size?: 'sm' | 'md';
}

export function BrandMark({ name, mark, className, size = 'md' }: BrandMarkProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 font-display', className)}>
      <span
        className={cn(
          'grid place-items-center rounded-full border border-foreground/20 bg-foreground text-background font-mono font-semibold tracking-wide',
          size === 'sm' ? 'h-7 w-7 text-xs' : 'h-9 w-9 text-sm',
        )}
      >
        {mark}
      </span>
      <span className={cn('font-medium tracking-tight', size === 'sm' ? 'text-base' : 'text-xl')}>
        {name}
      </span>
    </span>
  );
}
