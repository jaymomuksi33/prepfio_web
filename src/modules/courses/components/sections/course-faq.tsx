import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/modules/core/components/ui/accordion';
import type { CourseFaqItem } from '@/modules/courses/types';

interface CourseFaqProps {
  items: readonly CourseFaqItem[];
  headline?: string;
  subline?: string;
}

export function CourseFaq({
  items,
  headline = "Everything you'd ask before paying.",
  subline = "Don't see your question? Email support@nurseace.com — we respond within 4 hours.",
}: CourseFaqProps) {
  if (items.length === 0) return null;
  return (
    <section id="faq" className="section">
      <div className="container max-w-4xl space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Frequently asked</span>
          <h2 className="display-h2">{headline}</h2>
          <p className="lead mx-auto text-center">{subline}</p>
        </header>
        <Accordion
          type="single"
          collapsible
          defaultValue={items[0]?.id}
          className="rounded-3xl border border-border bg-card px-6 shadow-sm md:px-10"
        >
          {items.map((it) => (
            <AccordionItem key={it.id} value={it.id}>
              <AccordionTrigger>{it.question}</AccordionTrigger>
              <AccordionContent>{it.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
