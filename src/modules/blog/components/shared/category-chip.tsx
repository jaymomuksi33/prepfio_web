import Link from 'next/link';
import type { Category } from '../../types';
import { cn } from '@/modules/core/lib/cn';

/**
 * `CategoryChip` — pill-shaped link to a category archive.
 *
 * Two styles:
 *   - 'default' — bordered chip in the eyebrow position.
 *   - 'solid'   — filled accent chip used on covers/heroes for higher pop.
 */
export function CategoryChip({
  category,
  variant = 'default',
  className,
}: {
  readonly category: Pick<Category, 'slug' | 'name'>;
  readonly variant?: 'default' | 'solid';
  readonly className?: string;
}) {
  return (
    <Link
      href={`/blog/category/${category.slug}`}
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 font-mono text-[12px] uppercase tracking-[0.22em] transition-colors',
        variant === 'default' &&
          'border border-accent/30 bg-accent/10 text-accent hover:border-accent/60 hover:bg-accent/20',
        variant === 'solid' && 'bg-accent text-accent-foreground hover:brightness-110',
        className,
      )}
    >
      {category.name}
    </Link>
  );
}
