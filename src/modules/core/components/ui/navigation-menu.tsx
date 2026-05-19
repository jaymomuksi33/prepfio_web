'use client';

import { NavigationMenu as BaseNavigationMenu } from '@base-ui/react/navigation-menu';
import { ChevronDown } from 'lucide-react';
import * as React from 'react';
import { cn } from '@/modules/core/lib/cn';

/**
 * Base UI flips the mega-menu architecture: List/Item/Trigger/Content live
 * inline, while Portal → Positioner → Popup → Viewport is a sibling layer
 * inside Root. We render both branches here so call sites keep the same
 * shape as the old Radix wrapper.
 */
export const NavigationMenu = React.forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.Root>
>(({ className, children, ...props }, ref) => (
  <BaseNavigationMenu.Root
    ref={ref}
    className={cn('relative z-30 flex max-w-max flex-1 items-center justify-center', className)}
    {...props}
  >
    {children}
    <BaseNavigationMenu.Portal>
      <BaseNavigationMenu.Positioner
        sideOffset={8}
        className="z-50"
        collisionPadding={16}
      >
        <BaseNavigationMenu.Popup
          className={cn(
            'origin-[var(--transform-origin)] overflow-hidden rounded-3xl border border-border bg-popover text-popover-foreground shadow-2xl',
            'data-[open]:animate-in data-[closed]:animate-out data-[closed]:zoom-out-95 data-[open]:zoom-in-95',
          )}
        >
          <BaseNavigationMenu.Viewport />
        </BaseNavigationMenu.Popup>
      </BaseNavigationMenu.Positioner>
    </BaseNavigationMenu.Portal>
  </BaseNavigationMenu.Root>
));
NavigationMenu.displayName = 'NavigationMenu';

export const NavigationMenuList = React.forwardRef<
  HTMLUListElement,
  React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.List>
>(({ className, ...props }, ref) => (
  <BaseNavigationMenu.List
    ref={ref}
    className={cn('group flex flex-1 list-none items-center justify-center gap-1', className)}
    {...props}
  />
));
NavigationMenuList.displayName = 'NavigationMenuList';

export const NavigationMenuItem = BaseNavigationMenu.Item;

const navigationMenuTriggerBase =
  'group inline-flex h-9 items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[popup-open]:text-foreground';

export const NavigationMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.Trigger>
>(({ className, children, ...props }, ref) => (
  <BaseNavigationMenu.Trigger
    ref={ref}
    className={cn(navigationMenuTriggerBase, className)}
    {...props}
  >
    {children}
    <ChevronDown
      size={14}
      aria-hidden="true"
      className="relative top-px transition-transform duration-200 group-data-[popup-open]:rotate-180"
    />
  </BaseNavigationMenu.Trigger>
));
NavigationMenuTrigger.displayName = 'NavigationMenuTrigger';

export const NavigationMenuContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseNavigationMenu.Content>
>(({ className, ...props }, ref) => (
  <BaseNavigationMenu.Content ref={ref} className={cn(className)} {...props} />
));
NavigationMenuContent.displayName = 'NavigationMenuContent';

export const NavigationMenuLink = BaseNavigationMenu.Link;
