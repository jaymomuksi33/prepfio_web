'use client';

import * as React from 'react';
import { cn } from '@/modules/core/lib/cn';

/**
 * Standalone styled <label>. Base UI's labelled-control patterns
 * (Field.Label / Slider.Label etc.) are used directly where a Field
 * context is present.
 */
export const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      'font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
      className,
    )}
    {...props}
  />
));
Label.displayName = 'Label';
