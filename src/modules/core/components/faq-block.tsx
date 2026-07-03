import type { ReactNode } from 'react';
import { TrackedFaqAccordion } from '@/modules/core/components/tracking/tracked-faq-accordion';

interface FaqBlockItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface FaqBlockProps {
  readonly items: readonly FaqBlockItem[];
  /** Small-caps eyebrow above the heading. */
  readonly eyebrow: string;
  /** Heading content — a node so callers can include an accent span. */
  readonly headline: ReactNode;
  /** Optional supporting line under the heading. */
  readonly subline?: string;
}

/**
 * The shared `#faq` accordion section used by both the landing FaqSection and
 * the course CourseFaq. The two carried the identical container + header +
 * Accordion scaffold and differed only in eyebrow/headline/subline copy and
 * their (structurally identical) item type, so the markup lives here once.
 * Renders nothing when there are no items.
 */
export function FaqBlock({ items, eyebrow, headline, subline }: FaqBlockProps) {
  if (items.length === 0) return null;
  return (
    <section id="faq" className="section">
      <div className="container max-w-4xl space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="display-h2">{headline}</h2>
          {subline ? <p className="lead mx-auto text-center">{subline}</p> : null}
        </header>
        <TrackedFaqAccordion items={items} />
      </div>
    </section>
  );
}
