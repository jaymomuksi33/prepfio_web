import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { SignupTrigger } from '@/modules/landing/components/signup-modal/signup-trigger';
import { Button } from '@/modules/core/components/ui/button';
import { cn } from '@/modules/core/lib/cn';

interface ExamHeroImage {
  readonly src: string;
  readonly alt: string;
  /** Editorial badge under the photo (e.g. "TEAS · scored 99%") — replace per exam. */
  readonly credentialLabel?: string;
}

interface ExamHeroProps {
  readonly eyebrow: string;
  readonly h1: string;
  readonly h1Accent?: string;
  readonly lead: string;
  readonly secondaryCta?: { readonly label: string; readonly href: string };
  /**
   * Optional nurse photo on the right (md+). When provided, the hero becomes
   * a two-column grid. Image should ideally be transparent-background PNG and
   * exam-specific — see `/public/images/exams/<code>.png` convention.
   */
  readonly image?: ExamHeroImage;
}

export function ExamHero({ eyebrow, h1, h1Accent, lead, secondaryCta, image }: ExamHeroProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(80% 60% at 0% 0%, color-mix(in oklch, var(--accent-soft) 70%, transparent), transparent), radial-gradient(60% 70% at 100% 30%, color-mix(in oklch, var(--bg-deep) 75%, transparent), transparent)',
        }}
      />
      <div
        className={cn(
          'container pb-12 pt-14 md:pt-20',
          image
            ? 'grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-14'
            : 'space-y-7',
        )}
      >
        <div className={cn('space-y-7', image && 'animate-in-up')}>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="display-h1 max-w-[22ch]">
            {h1}
            {h1Accent ? (
              <>
                {' '}
                <span className="display-accent">{h1Accent}</span>
              </>
            ) : null}
          </h1>
          <p className="lead max-w-2xl">{lead}</p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <SignupTrigger size="lg" variant="primary">
              Start free practice test
              <ArrowRight size={18} aria-hidden="true" />
            </SignupTrigger>
            {secondaryCta ? (
              <Button asChild size="lg" variant="ghost">
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            ) : null}
          </div>
        </div>

        {image ? <HeroFigure image={image} /> : null}
      </div>
    </section>
  );
}

function HeroFigure({ image }: { image: ExamHeroImage }) {
  return (
    <div className="relative animate-in-up [animation-delay:120ms]">
      {/* Soft halo behind the figure */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 -z-10"
        style={{
          background:
            'radial-gradient(50% 50% at 50% 50%, color-mix(in oklch, var(--accent) 14%, transparent), transparent 65%)',
        }}
      />

      <div
        className="relative aspect-[4/5] w-full max-w-md mx-auto overflow-hidden rounded-[2rem] border border-border shadow-lg"
        style={{
          backgroundImage:
            'radial-gradient(120% 80% at 0% 0%, color-mix(in oklch, var(--accent) 22%, transparent), transparent 60%), radial-gradient(80% 60% at 100% 100%, color-mix(in oklch, var(--accent) 14%, transparent), transparent 65%)',
        }}
      >
        {/* Clinical underlay grid */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06] text-foreground"
          style={{
            backgroundImage:
              'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="(min-width: 768px) 420px, 90vw"
          className="relative z-10 object-contain object-bottom"
        />

        {image.credentialLabel ? (
          <div className="absolute left-5 top-5 z-20 inline-flex items-center gap-2 rounded-full border border-border bg-card/85 px-3 py-1.5 font-mono text-[0.75rem] uppercase tracking-[0.18em] text-foreground backdrop-blur-sm">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            {image.credentialLabel}
          </div>
        ) : null}
      </div>
    </div>
  );
}
