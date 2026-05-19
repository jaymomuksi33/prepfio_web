'use client';

import { ArrowRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { Button } from '@/modules/core/components/ui/button';
import { useSignupModal } from '@/modules/landing/components/signup-modal/signup-modal-context';

/**
 * Routes that render their own responsive sticky CTA bar
 * (`course-sticky-cta-bar.tsx`) suppress the global mobile CTA
 * to avoid double-stacking. Leaf exam pages with ported pricing
 * tiers + guarantee fall into this category once their content is
 * rich enough to bring its own CTA.
 */
const RICH_CTA_ROUTE_PREFIXES = [
  '/exams',
  '/nursing-school',
] as const;

function hasRichCta(pathname: string | null): boolean {
  if (!pathname) return false;
  return RICH_CTA_ROUTE_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
}

export function MobileStickyCTA() {
  const { openModal } = useSignupModal();
  const pathname = usePathname();

  if (hasRichCta(pathname)) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center p-3 md:hidden">
      <Button
        onClick={openModal}
        variant="accent"
        size="md"
        className="pointer-events-auto w-full max-w-sm shadow-xl"
      >
        Start free practice test
        <ArrowRight size={16} />
      </Button>
    </div>
  );
}
