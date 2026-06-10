import Image from 'next/image';
import { Quote } from 'lucide-react';
import { getInitials } from '@/modules/testimonials/lib/initials';
import { isPlaceholderPhoto } from '@/modules/courses/lib/placeholder-photo';
import type { CourseSocialProof } from '@/modules/courses/types';

interface CourseSocialProofBarProps {
  proof: CourseSocialProof;
}

export function CourseSocialProofBar({ proof }: CourseSocialProofBarProps) {
  return (
    <section aria-label="Social proof" className="border-y border-border bg-bg-tint">
      <div className="container grid gap-8 py-10 lg:grid-cols-[1fr_1fr_2fr] lg:items-center lg:gap-12">
        <div className="space-y-1">
          <div className="font-display text-4xl leading-none tracking-tighter text-foreground sm:text-5xl">
            {proof.boldNumber.value}
          </div>
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {proof.boldNumber.label}
          </div>
        </div>
        <div className="space-y-1 lg:border-l lg:border-border lg:pl-8">
          <div className="font-display text-4xl leading-none tracking-tighter text-accent sm:text-5xl">
            {proof.passRate.value}
          </div>
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {proof.passRate.label}
          </div>
        </div>
        <figure className="flex gap-4 rounded-2xl border border-border bg-card/60 p-4 lg:p-5">
          {isPlaceholderPhoto(proof.featuredQuote.photoSrc) ? (
            <div className="grid size-16 shrink-0 place-items-center rounded-xl bg-accent-soft font-display text-xl text-accent">
              {getInitials(proof.featuredQuote.name)}
            </div>
          ) : (
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-bg-deep">
              <Image
                src={proof.featuredQuote.photoSrc}
                alt={proof.featuredQuote.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
          )}
          <div className="flex flex-col gap-2">
            <Quote size={16} className="text-accent" aria-hidden="true" />
            <blockquote className="text-sm italic leading-snug text-foreground">
              &ldquo;{proof.featuredQuote.quote}&rdquo;
            </blockquote>
            <figcaption className="text-xs text-ink-soft">
              <span className="font-semibold text-foreground">{proof.featuredQuote.name}</span>
              <span className="mx-1 text-muted-foreground">·</span>
              <span>{proof.featuredQuote.credentials}</span>
              <span className="mx-1 text-muted-foreground">·</span>
              <span>{proof.featuredQuote.title}</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
