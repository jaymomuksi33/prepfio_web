import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { fetchSiteGlobals } from '@/modules/globals/lib/api-client';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { BrandMark } from './brand-mark';
import { HeaderNav } from './header-nav';

export async function SiteHeader() {
  const globals = await fetchSiteGlobals();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <BrandMark name={globals.brand.name} mark={globals.brand.mark} size="sm" />
          <span className="sr-only">{globals.brand.name} home</span>
        </Link>

        <HeaderNav />

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="text-sm text-ink-soft transition-colors hover:text-foreground"
          >
            Log in
          </Link>
          <SignupTrigger size="sm" variant="primary">
            Start free practice test
            <ArrowRight size={14} />
          </SignupTrigger>
        </div>
      </div>
    </header>
  );
}
