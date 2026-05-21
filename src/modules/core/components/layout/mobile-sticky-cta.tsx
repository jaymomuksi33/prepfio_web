'use client';

import { ArrowRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { Button } from '@/modules/core/components/ui/button';
import { useSignupModal } from '@/modules/landing/components/signup-modal/signup-modal-context';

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
  const { openModal } = useSignupModal();
  const pathname = usePathname();

  if (isCourseRoute(pathname)) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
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
