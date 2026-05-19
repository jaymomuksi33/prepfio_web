'use client';

import Link from 'next/link';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/modules/core/components/ui/navigation-menu';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { ExamsMegaPanel } from './exams-mega-panel';
import { cn } from '@/modules/core/lib/cn';

const FLAT_LINKS: readonly { label: string; href: string }[] = [
  { label: 'Nursing School', href: '/nursing-school' },
  { label: 'For schools', href: '/for-schools' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
];

export function HeaderNav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile drawer when route changes.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (mobileOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop nav */}
      <NavigationMenu className="hidden md:flex">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Exams</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ExamsMegaPanel variant="desktop" />
            </NavigationMenuContent>
          </NavigationMenuItem>
          {FLAT_LINKS.map((l) => (
            <NavigationMenuItem key={l.href}>
              <Link
                href={l.href}
                className={cn(
                  'inline-flex h-9 items-center rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
                  pathname === l.href
                    ? 'text-foreground'
                    : 'text-ink-soft hover:text-foreground',
                )}
              >
                {l.label}
              </Link>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>

      {/* Mobile hamburger */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
        aria-expanded={mobileOpen}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
      >
        <Menu size={18} aria-hidden="true" />
      </button>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col bg-background md:hidden"
        >
          <div className="flex items-center justify-between border-b border-border px-5 h-16">
            <span className="font-display text-lg font-semibold tracking-tight">Menu</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-border"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto py-4">
            <p className="px-6 pb-2 font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
              Exams
            </p>
            <ExamsMegaPanel
              variant="mobile"
              onLinkClick={() => setMobileOpen(false)}
            />
            <div className="mt-4 border-t border-border px-4 pt-5">
              <p className="px-2 pb-2 font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                More
              </p>
              <ul className="space-y-0.5">
                {FLAT_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-3 py-3 text-base font-medium text-foreground hover:bg-card active:bg-card"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-border bg-card/60 p-4">
            <div className="flex flex-col gap-2">
              <SignupTrigger size="md" variant="accent" className="w-full">
                Start free practice test
                <ArrowRight size={14} aria-hidden="true" />
              </SignupTrigger>
              <Button asChild size="md" variant="ghost" className="w-full">
                <Link href="/login">Log in</Link>
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
