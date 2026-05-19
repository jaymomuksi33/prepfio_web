'use client';

import { Popover as BasePopover } from '@base-ui/react/popover';
import * as React from 'react';
import { cn } from '@/modules/core/lib/cn';

export const Popover = BasePopover.Root;
export const PopoverTrigger = BasePopover.Trigger;
export const PopoverClose = BasePopover.Close;

type PopoverContentProps = React.ComponentPropsWithoutRef<typeof BasePopover.Popup> & {
  align?: React.ComponentProps<typeof BasePopover.Positioner>['align'];
  sideOffset?: React.ComponentProps<typeof BasePopover.Positioner>['sideOffset'];
  side?: React.ComponentProps<typeof BasePopover.Positioner>['side'];
};

export const PopoverContent = React.forwardRef<HTMLDivElement, PopoverContentProps>(
  ({ className, align = 'center', sideOffset = 8, side, ...props }, ref) => (
    <BasePopover.Portal>
      <BasePopover.Positioner align={align} sideOffset={sideOffset} side={side}>
        <BasePopover.Popup
          ref={ref}
          className={cn(
            'z-50 w-72 rounded-2xl border border-border bg-popover p-4 text-popover-foreground shadow-xl outline-none',
            'data-[open]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[open]:fade-in-0 data-[closed]:zoom-out-95 data-[open]:zoom-in-95',
            className,
          )}
          {...props}
        />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  ),
);
PopoverContent.displayName = 'PopoverContent';
