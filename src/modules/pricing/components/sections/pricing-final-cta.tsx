import { ArrowRight, ShieldCheck } from 'lucide-react';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';

/**
 * The closing CTA band — restates the guarantee and offers two doors:
 *   - primary: open the signup modal (highest-intent traffic)
 *   - secondary: jump back up to the catalog (still browsing)
 */
export function PricingFinalCta() {
  return (
    <section className="section pb-32 lg:pb-24">
      <div className="container max-w-4xl">
        <div className="relative isolate overflow-hidden rounded-3xl border border-accent/40 bg-card p-8 shadow-glow md:p-12">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
          />

          <div className="relative grid gap-8 md:grid-cols-[2fr_3fr] md:items-center">
            <div className="space-y-3">
              <span className="eyebrow">No-risk start</span>
              <h2 className="display-h2 text-3xl md:text-4xl">
                Pass first try, or get every dollar back.
              </h2>
            </div>
            <div className="space-y-5">
              <p className="text-base text-ink-soft md:text-md">
                Pick a plan. Study for 30 days. If you don&apos;t feel ready — full refund,
                no questions, no &ldquo;winback&rdquo; emails. The guarantee is the
                product.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <SignupTrigger variant="primary" size="lg">
                  Start with the free diagnostic
                </SignupTrigger>
                <a
                  href="#pricing-catalog"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-transparent px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-foreground/40 hover:bg-secondary"
                >
                  Browse courses again
                  <ArrowRight size={14} strokeWidth={2.5} aria-hidden="true" />
                </a>
              </div>

              <p className="flex items-center gap-2 text-xs text-success">
                <ShieldCheck size={14} aria-hidden="true" />
                30-day money-back · Secure Stripe checkout · Pay once, no auto-renew
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
