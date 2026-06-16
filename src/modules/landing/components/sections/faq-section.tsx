import { FaqBlock } from '@/modules/core/components/faq-block';
import type { Faq } from '@/modules/faqs/types';

interface FaqSectionProps {
  faqs: readonly Faq[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  return (
    <FaqBlock
      items={faqs}
      eyebrow="Questions? We've got answers."
      headline={
        <>
          Everything <span className="display-accent">you were about to ask.</span>
        </>
      }
    />
  );
}
