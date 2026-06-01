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
import type { CourseMenu, NavLink } from '@/modules/globals/types';

/**
 * Desktop top-bar navigation. The flat links and the grouped "Courses"
 * dropdown both come from the `settings` global (CP-editable), threaded in
 * as props by the server `<SiteHeader />`. The mobile drawer lives in
 * `<MobileNavDrawer />`; both share `<CoursesMegaPanel />` for the actual
 * link data, so the desktop mega-menu and the mobile accordion never drift.
 */

interface HeaderNavProps {
  readonly nav: readonly NavLink[];
  readonly courseMenu: CourseMenu;
}

export function HeaderNav({ nav, courseMenu }: HeaderNavProps) {
  const pathname = usePathname();

  return (
    <NavigationMenu className="hidden md:flex">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Courses</NavigationMenuTrigger>
          <NavigationMenuContent>
            <CoursesMegaPanel
              variant="desktop"
              groups={courseMenu.groups}
              featured={courseMenu.featured}
            />
          </NavigationMenuContent>
        </NavigationMenuItem>
        {nav.map((l) => (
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
