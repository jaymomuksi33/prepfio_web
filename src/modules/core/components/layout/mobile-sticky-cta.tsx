'use client';

import { ArrowRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';

/**
 * The diagnostic preview asks for answers on the spot: a floating button would cover the choices, and leaving through
 * it would drop what the visitor already answered.
 */
const DIAGNOSTIC_ROUTE = '/free-diagnostic';

/** Pages drawn from the approved design carry their own calls to action, and the design has no floating one. */
const DESIGNED_ROUTES: ReadonlySet<string> = new Set(['/', '/about', '/fio-method']);

/**
 * Course routes render their own responsive sticky CTA bar
 * (`course-sticky-cta-bar.tsx`), so suppress the global mobile CTA
 * on those routes to avoid double-stacking.
 */
const COURSE_ROUTE_PREFIXES = [
  '/courses',
  '/pre-nursing',
  '/nursing-school',
  '/nclex-rn',
  '/nclex-pn',
  '/nurse-practitioner',
  '/ccrn',
] as const;

function isCourseRoute(pathname: string | null): boolean {
  if (!pathname) return false;
  return COURSE_ROUTE_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
}

export function MobileStickyCTA() {
  const pathname = usePathname();

  if (pathname === DIAGNOSTIC_ROUTE || isCourseRoute(pathname) || DESIGNED_ROUTES.has(pathname ?? '')) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <SignupTrigger
        variant="primary"
        size="md"
        className="pointer-events-auto w-full max-w-sm shadow-xl"
        ctaLocation="mobile_sticky"
      >
        Get started free
        <ArrowRight size={16} />
      </SignupTrigger>
    </div>
  );
}
