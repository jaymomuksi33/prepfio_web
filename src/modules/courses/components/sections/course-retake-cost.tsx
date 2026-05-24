import type { CourseRetakeCostSection } from '@/modules/courses/types';

interface CourseRetakeCostProps {
  readonly section: CourseRetakeCostSection;
}

/**
 * "Cost of failing" framing rendered between testimonials and FAQ.
 *
 * Conversion intent: testimonials show the upside (acceptances, scores), this
 * shows the explicit downside of not preparing properly — retake fee, wait
 * window, forfeited wages, missed admissions cycle — and closes with a
 * positive-tone line ("Pass first try and skip every line above"). The
 * loss-aversion frame consistently lifts pricing-tier conversion when placed
 * here in the ladder.
 *
 * Layout intent: 2-column on `md:` (lead paragraph left, cost list right);
 * stacks vertically on mobile. The list lives in a soft-bordered card so the
 * cost lines read as receipt-like, anchored.
 */
export function CourseRetakeCost({ section }: CourseRetakeCostProps) {
  return (
    <section className="section section-tint">
      <div className="container max-w-5xl">
        <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-center">
          <div className="space-y-4">
            {section.eyebrow ? (
              <span className="eyebrow">{section.eyebrow}</span>
            ) : null}
            <h2 className="display-h2">{section.headline}</h2>
            <p className="lead">{section.lead}</p>
          </div>

          <ul className="space-y-2.5 rounded-3xl border border-border bg-card p-7 text-sm shadow-sm">
            {section.items.map((item) => {
              const isSuccess = item.tone === 'success';
              return (
                <li
                  key={item.id}
                  className={
                    isSuccess
                      ? 'flex items-start gap-2.5 border-t border-border/60 pt-3'
                      : 'flex items-start gap-2.5'
                  }
                >
                  <span
                    aria-hidden="true"
                    className={
                      isSuccess
                        ? 'mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success'
                        : 'mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent'
                    }
                  />
                  <span>
                    <strong className="text-foreground">{item.amount}</strong>{' '}
                    {item.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
