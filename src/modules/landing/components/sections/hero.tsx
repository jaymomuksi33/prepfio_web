import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Shield, Star, Users } from 'lucide-react';
import { Button } from '@/modules/core/components/ui/button';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import type { HeroContent } from '@/modules/globals/types';

const TRUST_ICONS = {
  shield: Shield,
  star: Star,
  users: Users,
} as const;

interface HeroProps {
  hero: HeroContent;
}

export function Hero({ hero }: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Atmospheric background — radial wash + soft blob */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(80% 60% at 0% 0%, color-mix(in oklch, var(--accent-soft) 70%, transparent), transparent), radial-gradient(60% 70% at 100% 30%, color-mix(in oklch, var(--bg-deep) 75%, transparent), transparent)',
        }}
      />
      <div className="container grid gap-12 pb-16 pt-14 md:grid-cols-[1.1fr_0.9fr] md:items-center md:pt-20 lg:gap-16 lg:pb-24 lg:pt-24">
        <div className="animate-in-up space-y-7">
          <span className="eyebrow">{hero.eyebrow}</span>

          <h1 className="display-h1 max-w-[15ch]">
            {hero.headline}{' '}
            <span className="display-accent">{hero.headlineAccent}</span>
          </h1>

          <p className="lead">{hero.subheadline}</p>

          <div className="flex flex-wrap items-center gap-3">
            <SignupTrigger size="lg" variant="primary">
              {hero.primaryCta}
              <ArrowRight size={18} />
            </SignupTrigger>
            <Button asChild size="lg" variant="ghost">
              <Link href={hero.secondaryHref}>{hero.secondaryCta}</Link>
            </Button>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-ink-soft">
            {hero.trust.map((item) => {
              const Icon =
                item.icon === 'star'
                  ? TRUST_ICONS.star
                  : item.icon === 'users'
                  ? TRUST_ICONS.users
                  : TRUST_ICONS.shield;
              return (
                <li key={item.text} className="inline-flex items-center gap-1.5">
                  <Icon size={15} className="text-accent" />
                  {item.text}
                </li>
              );
            })}
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative animate-in-up [animation-delay:120ms]">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-bg-deep shadow-xl">
        <Image
          src="/images/students/student-1.jpg"
          alt="Nursing student studying at a table with a laptop and coffee."
          fill
          priority
          sizes="(min-width: 1024px) 540px, 90vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/35 via-transparent to-transparent" />
      </div>

      {/* Floating question card */}
      <div className="absolute -left-4 bottom-10 w-[78%] max-w-sm rounded-2xl border border-border bg-card p-4 shadow-lg sm:-left-6 sm:bottom-12">
        <div className="mb-2 flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
          <span>NCLEX · Pharmacology</span>
          <span className="text-accent">01:24</span>
        </div>
        <p className="mb-3 text-sm font-medium leading-snug">
          A client with heart failure is prescribed furosemide. Which lab value requires immediate
          nursing intervention?
        </p>
        <ul className="space-y-1.5 text-xs">
          <li className="rounded-md border border-border px-2.5 py-1.5">Sodium 138 mEq/L</li>
          <li className="rounded-md border border-success/40 bg-success/10 px-2.5 py-1.5 font-medium text-success">
            Potassium 2.9 mEq/L
          </li>
          <li className="rounded-md border border-border px-2.5 py-1.5">BUN 18 mg/dL</li>
        </ul>
      </div>

      {/* Floating prediction badge */}
      <div className="absolute -right-3 top-10 rounded-2xl border border-border bg-card px-4 py-3 shadow-md sm:-right-5 sm:top-14">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-accent-foreground font-mono text-sm font-bold">
            ✓
          </span>
          <div>
            <div className="font-display text-2xl leading-none tracking-tight">94%</div>
            <div className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
              Pass probability
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
