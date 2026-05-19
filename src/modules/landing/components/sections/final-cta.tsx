import Link from 'next/link';
import { ArrowRight, Quote } from 'lucide-react';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';

/**
 * PLACEHOLDER micro-testimonial adjacent to the final CTA. Per blueprint §4 —
 * social proof next to the conversion ask reduces last-minute hesitation.
 * Will be replaced via CMS.
 */
const FINAL_MICRO_QUOTE = {
  text: 'The free practice test got me past the panic. Six weeks later I passed AANP on the first sit.',
  name: 'Rosa P.',
  outcome: 'FNP-BC, Phoenix, AZ',
};

export function FinalCta() {
  return (
    <section className="section">
      <div className="container">
        <div
          className="relative isolate overflow-hidden rounded-[2rem] border border-border p-10 text-center md:p-16"
          style={{
            background:
              'radial-gradient(80% 100% at 0% 0%, color-mix(in oklch, var(--accent-soft) 90%, transparent), transparent), radial-gradient(70% 100% at 100% 100%, color-mix(in oklch, var(--bg-deep) 90%, transparent), transparent), var(--bg-tint)',
          }}
        >
          <span className="eyebrow">Your license is closer than you think</span>
          <h2 className="display-h2 mx-auto mt-5 max-w-3xl">
            Start studying in <span className="display-accent">the next 60 seconds.</span>
          </h2>
          <p className="lead mx-auto mt-4 text-center">
            Free practice test. No credit card. Real questions. You&apos;ll see for yourself.
          </p>

          <figure className="mx-auto mt-7 flex max-w-xl items-start gap-3 rounded-2xl border border-border bg-card/80 px-5 py-4 text-left shadow-sm backdrop-blur-sm">
            <Quote size={16} className="mt-1 shrink-0 text-accent" />
            <div className="flex-1 text-sm leading-snug">
              <blockquote className="italic text-foreground">
                &ldquo;{FINAL_MICRO_QUOTE.text}&rdquo;
              </blockquote>
              <figcaption className="mt-1 font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                {FINAL_MICRO_QUOTE.name} · {FINAL_MICRO_QUOTE.outcome}
              </figcaption>
            </div>
          </figure>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <SignupTrigger size="lg" variant="primary">
              Start free practice test
              <ArrowRight size={18} />
            </SignupTrigger>
            <Button asChild size="lg" variant="ghost">
              <Link href="#pricing">See pricing</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
