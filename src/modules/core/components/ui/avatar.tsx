'use client';

import { Avatar as BaseAvatar } from '@base-ui/react/avatar';
import * as React from 'react';
import { cn } from '@/modules/core/lib/cn';

/**
 * Avatar — circular profile/identity primitive.
 *
 * Vendors Base UI's Avatar primitive
 * (https://base-ui.com/react/components/avatar) so we get the built-in
 * loading-state machine (idle / loading / loaded / error) and automatic
 * fallback rendering for free, with Testavia styling defaults applied.
 *
 * Usage — initials only (no photo):
 * ```tsx
 * <Avatar>
 *   <AvatarFallback>{getInitials(name)}</AvatarFallback>
 * </Avatar>
 * ```
 *
 * Usage — photo with initials fallback:
 * ```tsx
 * <Avatar>
 *   <AvatarImage src={photo} alt={name} />
 *   <AvatarFallback>{getInitials(name)}</AvatarFallback>
 * </Avatar>
 * ```
 *
 * Size is controlled via Tailwind `h-*` / `w-*` on the Root via className —
 * defaults to h-11 w-11 (44px) which matches the prior hand-rolled
 * testimonial avatars across the site.
 */
export const Avatar = React.forwardRef<
  HTMLSpanElement,
  React.ComponentPropsWithoutRef<typeof BaseAvatar.Root>
>(({ className, ...props }, ref) => (
  <BaseAvatar.Root
    ref={ref}
    className={cn(
      'relative inline-flex h-11 w-11 shrink-0 select-none overflow-hidden rounded-full bg-accent/15 align-middle',
      className,
    )}
    {...props}
  />
));
Avatar.displayName = 'Avatar';

export const AvatarImage = React.forwardRef<
  HTMLImageElement,
  React.ComponentPropsWithoutRef<typeof BaseAvatar.Image>
>(({ className, ...props }, ref) => (
  <BaseAvatar.Image
    ref={ref}
    className={cn('aspect-square h-full w-full object-cover', className)}
    {...props}
  />
));
AvatarImage.displayName = 'AvatarImage';

export const AvatarFallback = React.forwardRef<
  HTMLSpanElement,
  React.ComponentPropsWithoutRef<typeof BaseAvatar.Fallback>
>(({ className, ...props }, ref) => (
  <BaseAvatar.Fallback
    ref={ref}
    className={cn(
      'grid h-full w-full place-items-center font-mono text-sm font-semibold tracking-wider text-accent',
      className,
    )}
    {...props}
  />
));
AvatarFallback.displayName = 'AvatarFallback';
