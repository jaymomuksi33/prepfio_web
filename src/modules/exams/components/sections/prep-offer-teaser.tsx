import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';

interface PrepOfferTeaserProps {
  readonly examName: string;
  readonly freeFeatures: readonly string[];
  readonly paidFeatures: readonly string[];
  readonly pricingHref?: string;
}

/**
 * Soft two-tier prep offer — Free vs Full Prep. Lives on exam-info pages in
 * place of the full pricing-tier grid. Full tier comparison lives at /pricing.
 *
 * Per the "not a landing page" framing: this is informational ("here's what we
 * offer") rather than a hard sale.
 */
export function PrepOfferTeaser({
  examName,
  freeFeatures,
  paidFeatures,
  pricingHref = '/pricing',
}: PrepOfferTeaserProps) {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-3 text-center">
          <span className="eyebrow">How Testavia preps you</span>
          <h2 className="display-h2 mx-auto max-w-3xl">
            Start free. <span className="display-accent">Upgrade when you&apos;re ready.</span>
          </h2>
          <p className="lead mx-auto text-center max-w-2xl">
            Sign up gets you the study notes and a real slice of the question bank — for the {examName}.
            Paid tiers unlock the full bank, NGN items, pass prediction, and the guarantee.
          </p>
        </header>

        <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
          {/* Free tier */}
          <div className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-7 shadow-sm">
            <div>
              <span className="font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                Tier 1
              </span>
              <h3 className="mt-1 font-display text-2xl tracking-tight">Free</h3>
              <p className="mt-1 text-sm text-ink-soft">No credit card. Just signup.</p>
            </div>
            <ul className="space-y-2.5 text-sm">
              {freeFeatures.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check
                    size={14}
                    strokeWidth={2.5}
                    className="mt-0.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto">
              <SignupTrigger size="md" variant="primary" className="w-full">
                Start free
                <ArrowRight size={16} aria-hidden="true" />
              </SignupTrigger>
            </div>
          </div>

          {/* Paid tier */}
          <div
            className="relative flex flex-col gap-5 overflow-hidden rounded-3xl border border-accent/40 p-7 shadow-md"
            style={{
              background:
                'radial-gradient(70% 100% at 0% 0%, color-mix(in oklch, var(--accent-soft) 80%, transparent), transparent), var(--bg-tint)',
            }}
          >
            <span className="absolute right-5 top-5 rounded-full bg-accent px-2.5 py-1 font-mono text-[0.75rem] uppercase tracking-widest text-accent-foreground">
              Pass-guaranteed
            </span>
            <div>
              <span className="font-mono text-[0.75rem] uppercase tracking-widest text-accent">
                Tier 2
              </span>
              <h3 className="mt-1 font-display text-2xl tracking-tight">Full Prep</h3>
              <p className="mt-1 text-base text-ink-soft md:text-md">                Everything you need to pass — backed by the Triple Pass Guarantee.
              </p>
            </div>
            <ul className="space-y-2.5 text-sm">
              {paidFeatures.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check
                    size={14}
                    strokeWidth={2.5}
                    className="mt-0.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto">
              <Link
                href={pricingHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
              >
                See full pricing
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
