'use client';

import { Slider as BaseSlider } from '@base-ui/react/slider';
import * as React from 'react';
import { cn } from '@/modules/core/lib/cn';

export const Slider = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseSlider.Root>
>(({ className, ...props }, ref) => (
  <BaseSlider.Root
    ref={ref}
    className={cn('relative flex w-full touch-none select-none items-center', className)}
    {...props}
  >
    <BaseSlider.Control className="relative flex w-full grow items-center">
      <BaseSlider.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-secondary">
        <BaseSlider.Indicator className="absolute h-full bg-accent" />
        <BaseSlider.Thumb className="block h-5 w-5 rounded-full border-2 border-accent bg-card shadow-md transition-colors hover:border-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" />
      </BaseSlider.Track>
    </BaseSlider.Control>
  </BaseSlider.Root>
));
Slider.displayName = 'Slider';
