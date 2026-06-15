'use client';

import Link from 'next/link';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Drawer } from '@base-ui/react/drawer';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { appUrls } from '@/modules/core/lib/routes';
import { CoursesMegaPanel } from './courses-mega-panel';
import { cn } from '@/modules/core/lib/cn';
import type { CourseMenu, NavLink } from '@/modules/globals/types';

interface MobileNavDrawerProps {
  readonly nav: readonly NavLink[];
  readonly courseMenu: CourseMenu;
  className?: string;
}

/**
 * Mobile-only navigation drawer, built on Base UI's `Drawer` primitive.
 *
 * Base UI handles the parts that were brittle when hand-rolled:
 *   - focus trap inside the popup (Tab cycles within)
 *   - body scroll-lock while open (no manual document.body.style.overflow)
 *   - ESC + backdrop dismissal
 *   - swipe-to-dismiss from the right edge (swipeDirection="right")
 *   - data-[starting-style] / data-[ending-style] transition state for CSS
 *
 * We keep the `open` state controlled so route changes (pathname effect)
 * still auto-close the drawer when the user navigates from inside it.
 *
 * Layout: Drawer.Root contains Drawer.Trigger (the hamburger sitting in
 * the header bar) and Drawer.Portal (renders the popup outside the header
 * DOM tree — avoids z-index battles with the sticky header).
 */
export function MobileNavDrawer({ nav, courseMenu, className }: MobileNavDrawerProps) {
  const [open, setOpen] = useState(false);
  // Used to mark the active link; the drawer closes via each link's onClick
  // (and Base UI's ESC / backdrop / swipe dismissal), so no route-change effect
  // is needed.
  const pathname = usePathname();

  return (
    <Drawer.Root open={open} onOpenChange={setOpen} swipeDirection="right">
      <Drawer.Trigger
        className={cn(
          'inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent-soft/40 active:bg-accent-soft/60',
          className,
        )}
        aria-label="Open menu"
      >
        <Menu size={20} aria-hidden="true" />
      </Drawer.Trigger>

      <Drawer.Portal>
        <Drawer.Backdrop
          className="fixed inset-0 z-40 bg-foreground/40 backdrop-blur-sm transition-opacity duration-300 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0"
        />
        <Drawer.Viewport>
          <Drawer.Popup
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-background shadow-2xl transition-transform duration-300 ease-out data-[ending-style]:translate-x-full data-[starting-style]:translate-x-full"
          >
            {/* Header bar */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-5">
              <Drawer.Title className="font-display text-lg font-semibold tracking-tight">
                Menu
              </Drawer.Title>
              <Drawer.Close
                className="grid h-11 w-11 place-items-center rounded-full border border-border transition-colors hover:bg-accent-soft/40 active:bg-accent-soft/60"
                aria-label="Close menu"
              >
                <X size={20} aria-hidden="true" />
              </Drawer.Close>
            </div>

            {/* Scrollable body */}
            <div className="min-h-0 flex-1 overflow-y-auto py-4">
              {/* BROWSE — direct destinations sit above the accordion so the
                  most-frequent targets (Pricing, About) are one tap, not two. */}
              <div className="px-4 pb-4">
                <p className="px-2 pb-2 font-mono text-[0.7rem] font-semibold uppercase tracking-widest text-muted-foreground">
                  Browse
                </p>
                <ul className="space-y-0.5">
                  {nav.map((l) => {
                    const isActive = pathname === l.href;
                    return (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          onClick={() => setOpen(false)}
                          aria-current={isActive ? 'page' : undefined}
                          className={cn(
                            'flex min-h-[3rem] items-center rounded-xl px-3 py-3 text-base font-medium transition-colors active:bg-accent-soft/60',
                            isActive
                              ? 'bg-accent-soft/50 text-foreground'
                              : 'text-foreground hover:bg-accent-soft/40',
                          )}
                        >
                          {l.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* COURSES — featured flagship card + collapsible course families. */}
              <div className="border-t border-border px-2 pt-4">
                <p className="px-4 pb-2 font-mono text-[0.7rem] font-semibold uppercase tracking-widest text-muted-foreground">
                  Courses by exam
                </p>
                <CoursesMegaPanel
                  variant="mobile"
                  groups={courseMenu.groups}
                  featured={courseMenu.featured}
                  onLinkClick={() => setOpen(false)}
                />
              </div>
            </div>

            {/* Footer dock */}
            <div className="shrink-0 border-t border-border bg-card/60 p-4">
              <div className="flex flex-col gap-2">
                <SignupTrigger size="md" variant="primary" className="w-full">
                  Get started free
                  <ArrowRight size={14} aria-hidden="true" />
                </SignupTrigger>
                <Button asChild size="md" variant="ghost" className="w-full">
                  <a href={appUrls.login}>Log in</a>
                </Button>
              </div>
            </div>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
