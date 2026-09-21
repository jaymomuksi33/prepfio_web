import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { fetchSiteGlobals } from '@/modules/globals/lib/api-client';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { appUrls } from '@/modules/core/lib/routes';
import { BrandMark } from './brand-mark';
import { HeaderNav } from './header-nav';
import { MobileNavDrawer } from './mobile-nav-drawer';

export async function SiteHeader() {
  const globals = await fetchSiteGlobals();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-3 md:gap-4">
        <Link
          href="/"
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <BrandMark name={globals.brand.name} size="sm" />
          {/* BrandMark's <img alt> already supplies the brand name, so this
              only adds the destination — together the link reads
              "<brand> home". */}
          <span className="sr-only">home</span>
        </Link>

        <HeaderNav nav={globals.nav} courseMenu={globals.courseMenu} />

        <div className="flex items-center gap-2 md:gap-3">
          <a
            href={appUrls.login}
            className="hidden text-sm text-ink-soft transition-colors hover:text-foreground md:inline-flex"
          >
            Log in
          </a>
          <SignupTrigger size="sm" variant="primary">
            Get started free
            <ArrowRight size={14} aria-hidden="true" />
          </SignupTrigger>
          <MobileNavDrawer
            nav={globals.nav}
            courseMenu={globals.courseMenu}
            className="md:hidden"
          />
        </div>
      </div>
    </header>
  );
}
