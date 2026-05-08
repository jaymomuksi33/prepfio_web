import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { fetchSiteGlobals } from '@/modules/globals/lib/api-client';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { BrandMark } from './brand-mark';

export async function SiteHeader() {
  const globals = await fetchSiteGlobals();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-6">
        <Link href="/" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md">
          <BrandMark name={globals.brand.name} mark={globals.brand.mark} size="sm" />
          <span className="sr-only">{globals.brand.name} home</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-7 text-sm">
            {globals.nav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-ink-soft transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden text-sm text-ink-soft transition-colors hover:text-foreground sm:inline"
          >
            Log in
          </Link>
          <SignupTrigger size="sm" variant="primary">
            Start free test
            <ArrowRight size={14} />
          </SignupTrigger>
        </div>
      </div>
    </header>
  );
}
