'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/modules/core/components/ui/navigation-menu';
import { CoursesMegaPanel } from './courses-mega-panel';
import { cn } from '@/modules/core/lib/cn';

/**
 * Desktop top-bar navigation. The mobile drawer lives in
 * `<MobileNavDrawer />` — both files share `<CoursesMegaPanel />` for the
 * actual link data, so the desktop mega-menu and the mobile accordion
 * never drift out of sync.
 */

const FLAT_LINKS: readonly { label: string; href: string }[] = [
  { label: 'Nursing School', href: '/nursing-school' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
];

export function HeaderNav() {
  const pathname = usePathname();

  return (
    <NavigationMenu className="hidden md:flex">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Courses</NavigationMenuTrigger>
          <NavigationMenuContent>
            <CoursesMegaPanel variant="desktop" />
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
  );
}
