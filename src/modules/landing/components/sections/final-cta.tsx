import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Quote, ShieldCheck, Sparkles, Timer } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { fetchFinalCtaSection } from '@/modules/sections/lib/api-client';
import type { FinalCtaIcon } from '@/modules/sections/types';

/**
 * FinalCta — closing conversion block. Copy sourced from the
 * `sections/final-cta` CMS singleton (reused on home, course pages, about);
 * the portrait + grid backdrop layout stays in code.
 */
const TRUST_ICONS: Record<FinalCtaIcon, LucideIcon> = {
  timer: Timer,
  shield: ShieldCheck,
  sparkles: Sparkles,
};

export async function FinalCta() {
  const content = await fetchFinalCtaSection();

  return (
    <section className="section">
      <div className="container">
        <div
          className="relative isolate overflow-hidden rounded-[2.25rem] border border-border shadow-[0_30px_80px_-30px_color-mix(in_oklch,var(--accent)_35%,transparent)]"
          style={{
            background:
              'radial-gradient(60% 80% at 90% 100%, color-mix(in oklch, var(--accent) 28%, transparent), transparent 65%), radial-gradient(70% 90% at 0% 0%, color-mix(in oklch, var(--accent-soft) 90%, transparent), transparent 60%), var(--bg-tint)',
          }}
        >
          {/* Grid backdrop — texture under the nurse cutout */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage:
                'linear-gradient(to right, color-mix(in oklch, var(--accent) 30%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--accent) 30%, transparent) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              maskImage:
                'radial-gradient(80% 80% at 80% 100%, black, transparent 70%)',
            }}
          />

          <div className="relative grid items-end gap-10 p-8 md:p-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:p-16">
            {/* LEFT — copy + CTAs */}
            <div className="space-y-7">
              <span className="eyebrow">{content.eyebrow}</span>
              <h2 className="display-h2 max-w-2xl">
                {content.headline}{' '}
                <span className="display-accent">{content.headlineAccent}</span>
              </h2>
              <p className="lead max-w-xl">{content.lead}</p>

              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {content.trustBullets.map((b) => {
                  const Icon = TRUST_ICONS[b.icon];
                  return (
                    <li
                      key={b.label}
                      className="inline-flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground"
                    >
                      <Icon size={14} className="text-accent" aria-hidden="true" />
                      {b.label}
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <SignupTrigger size="lg" variant="primary">
                  {content.primaryLabel}
                  <ArrowRight size={18} />
                </SignupTrigger>
                <Button asChild size="lg" variant="ghost">
                  <Link href={content.secondaryHref}>{content.secondaryLabel}</Link>
                </Button>
              </div>

              <figure className="mt-4 flex max-w-lg items-start gap-3 rounded-2xl border border-border bg-card/80 px-5 py-4 text-left shadow-sm backdrop-blur-sm">
                <Quote size={16} className="mt-1 shrink-0 text-accent" />
                <div className="flex-1 text-sm leading-snug">
                  <blockquote className="italic text-foreground">
                    &ldquo;{content.quoteText}&rdquo;
                  </blockquote>
                  <figcaption className="mt-1 font-mono text-[0.75rem] uppercase tracking-widest text-muted-foreground">
                    {content.quoteName} · {content.quoteOutcome}
                  </figcaption>
                </div>
              </figure>
            </div>

            {/* RIGHT — nurse portrait with NURSING PREP card */}
            <div className="relative mx-auto w-full max-w-sm self-end lg:max-w-md">
              {/* Cyan glow disc behind the nurse */}
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 -z-10 mx-auto h-[90%] w-[90%] rounded-full blur-3xl"
                style={{
                  background:
                    'radial-gradient(closest-side, color-mix(in oklch, var(--accent) 55%, transparent), transparent 70%)',
                }}
              />

              {/* Floating stat tags — flank the nurse, sm+ only */}
              <div className="absolute -left-2 top-8 hidden rounded-2xl border border-border bg-card/95 px-4 py-3 text-left shadow-lg backdrop-blur-sm sm:block">
                <p className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                  {content.stat1Label}
                </p>
                <p className="font-display text-2xl tracking-tight text-foreground">
                  {content.stat1Value}
                </p>
              </div>

              <div className="absolute -right-2 top-32 hidden rounded-2xl border border-border bg-card/95 px-4 py-3 text-left shadow-lg backdrop-blur-sm sm:block">
                <p className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                  {content.stat2Label}
                </p>
                <p className="font-display text-2xl tracking-tight text-foreground">
                  {content.stat2Value}
                </p>
              </div>

              <Image
                src={content.image}
                alt="Smiling nurse in blue scrubs holding a NURSING PREP card"
                width={796}
                height={1250}
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 360px, 80vw"
                className="relative block h-auto w-full select-none drop-shadow-[0_30px_40px_color-mix(in_oklch,var(--bg-deep)_45%,transparent)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
