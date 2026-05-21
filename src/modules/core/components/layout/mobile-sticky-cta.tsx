'use client';

import { ArrowRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { Button } from '@/modules/core/components/ui/button';
import { useSignupModal } from '@/modules/landing/components/signup-modal/signup-modal-context';

/**
 * Routes that render their own responsive sticky CTA — course pages use
 * `course-sticky-cta-bar.tsx`, and /pricing uses `pricing-sticky-bar.tsx`.
 * Suppress the global mobile CTA on these routes to avoid double-stacking.
 */
const SELF_STICKY_ROUTE_PREFIXES = [
  '/courses',
  '/pre-nursing',
  '/nursing-school',
  '/nclex-rn',
  '/nclex-pn',
  '/nurse-practitioner',
  '/ccrn',
  '/pricing',
] as const;

function isCourseRoute(pathname: string | null): boolean {
  if (!pathname) return false;
  return SELF_STICKY_ROUTE_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
}

export function MobileStickyCTA() {
  const { openModal } = useSignupModal();
  const pathname = usePathname();

  if (isCourseRoute(pathname)) return null;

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
