'use client';

import { useRef } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/modules/core/components/ui/accordion';
import { trackEvent } from '@/modules/core/lib/analytics';

interface TrackedFaqAccordionItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface TrackedFaqAccordionProps {
  readonly items: readonly TrackedFaqAccordionItem[];
}

/**
 * The FAQ accordion as a client island that fires `faq_open` the first time a
 * question is expanded. Kept separate from {@link FaqBlock} so the surrounding
 * section (header, container) stays a Server Component — only the interactive
 * accordion pays the client cost.
 *
 * Base UI's Accordion reports the FULL set of open ids on every change, so we
 * diff against a ref of already-seen ids to emit exactly one event per open —
 * never on collapse, never twice for the same question. The first item is open
 * by default; seeding the ref with it keeps that default from counting as a
 * user-driven open.
 *
 * @param items - The same `{ id, question, answer }` list FaqBlock renders.
 */
export function TrackedFaqAccordion({ items }: TrackedFaqAccordionProps) {
  const defaultOpen = items[0]?.id ? [items[0].id] : [];
  const seen = useRef(new Set<string>(defaultOpen));

  const handleValueChange = (value: string[]) => {
    for (const id of value) {
      if (seen.current.has(id)) continue;
      seen.current.add(id);
      const item = items.find((entry) => entry.id === id);
      trackEvent('faq_open', { faq_id: id, faq_question: item?.question ?? id });
    }
  };

  return (
    <Accordion
      defaultValue={defaultOpen}
      onValueChange={handleValueChange}
      className="rounded-3xl border border-border bg-card px-6 shadow-sm md:px-10"
    >
      {items.map((item) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
