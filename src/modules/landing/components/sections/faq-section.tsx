'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/modules/core/components/ui/accordion';
import type { Faq } from '@/modules/faqs/types';

interface FaqSectionProps {
  faqs: readonly Faq[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  return (
    <section id="faq" className="section">
      <div className="container max-w-4xl space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Questions? We&apos;ve got answers.</span>
          <h2 className="display-h2">
            Everything <span className="display-accent">you were about to ask.</span>
          </h2>
        </header>

        <Accordion
          type="single"
          collapsible
          defaultValue={faqs[0]?.id}
          className="rounded-3xl border border-border bg-card px-6 shadow-sm md:px-10"
        >
          {faqs.map((f) => (
            <AccordionItem key={f.id} value={f.id}>
              <AccordionTrigger>{f.question}</AccordionTrigger>
              <AccordionContent>{f.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
