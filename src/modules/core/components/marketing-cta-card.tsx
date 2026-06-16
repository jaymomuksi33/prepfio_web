import type { ReactNode } from 'react';

interface MarketingCtaCardProps {
  /** Optional eyebrow label above the headline. */
  readonly eyebrow?: string;
  /** Headline text. */
  readonly headline: string;
  /** Accent fragment appended to the headline in the brand accent colour. */
  readonly headlineAccent?: string;
  /** Supporting paragraph below the headline. */
  readonly body: string;
  /** Optional small-caps footnote below the action row. */
  readonly footnote?: string;
  /** Optional `id` for the wrapping `<section>` (e.g. an in-page anchor). */
  readonly sectionId?: string;
  /** The call-to-action row — buttons/links vary per page. */
  readonly children: ReactNode;
}

/**
 * The closing "final CTA" card shared by the affiliates, for-schools, and
 * refund marketing pages: a centered glow-orbed card with an accented headline,
 * body copy, and an action row. The action buttons differ per page, so they're
 * passed as `children`; everything else is the shared chrome that was
 * copy-pasted across the three pages.
 */
export function MarketingCtaCard({
  eyebrow,
  headline,
  headlineAccent,
  body,
  footnote,
  sectionId,
  children,
}: MarketingCtaCardProps) {
  return (
    <section id={sectionId} className="section">
      <div className="container max-w-3xl">
        <div className="relative isolate overflow-hidden rounded-3xl border border-accent/40 bg-card p-8 shadow-glow md:p-12">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
          />
          <div className="relative space-y-5 text-center">
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            <h2 className="display-h2 text-2xl md:text-3xl">
              {headline}
              {headlineAccent ? (
                <>
                  {' '}
                  <span className="display-accent">{headlineAccent}</span>
                </>
              ) : null}
            </h2>
            <p className="mx-auto max-w-xl text-base text-ink-soft md:text-md">{body}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">{children}</div>
            {footnote ? (
              <p className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                {footnote}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
