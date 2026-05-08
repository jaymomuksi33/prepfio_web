'use client';

import { ArrowRight } from 'lucide-react';
import { Button } from '@/modules/core/components/ui/button';
import { useSignupModal } from '@/modules/landing/components/signup-modal/signup-modal-context';

export function MobileStickyCTA() {
  const { openModal } = useSignupModal();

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
