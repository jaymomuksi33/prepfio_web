import Link from 'next/link';
import { ArrowRight, Quote } from 'lucide-react';
import type { InstructorSpotlightBannerBlock } from '../../types';
import { Button } from '@/modules/core/components/ui/button';
import { BannerShell, bannerEyebrowClass } from './banner-shell';
import { deriveInitials, pickAvatarPalette } from '../../lib/cover-art';

/**
 * `InstructorSpotlightBanner` — featured nurse-educator profile.
 *
 * Visual identity: large square avatar (gradient + initials, same
 * fallback as `AuthorByline`) anchors the left; right column carries
 * an eyebrow, name + credentials, the educator\'s teaching specialty,
 * and a short pull quote about teaching philosophy. A `Quote` mark sits
 * in the corner of the quote block to signal the genre.
 *
 * Used to humanise the brand mid-funnel and link out to /about or the
 * relevant specialty money page.
 */
export function InstructorSpotlightBanner({
  block,
}: {
  block: InstructorSpotlightBannerBlock;
}) {
  const palette = pickAvatarPalette(block.authorSlug);
  const initials = deriveInitials(block.name);

  return (
    <BannerShell tone="surface" accentEdge="left" aria-label={`Educator: ${block.name}`}>
      <div className="grid gap-7 md:grid-cols-[auto_1fr] md:items-start md:gap-10">
        <div
          aria-hidden="true"
          className="grid h-24 w-24 place-items-center rounded-3xl font-display text-3xl font-medium text-background ring-1 ring-border md:h-32 md:w-32 md:text-4xl"
          style={{
            background: `linear-gradient(135deg, ${palette.fromVar}, ${palette.toVar})`,
          }}
        >
          {initials}
        </div>

        <div className="space-y-4">
          {block.eyebrow ? (
            <p className={bannerEyebrowClass}>{block.eyebrow}</p>
          ) : null}
          <div className="space-y-1">
            <h3 className="font-display text-[clamp(1.4rem,2vw,1.7rem)] font-medium leading-tight tracking-tight">
              {block.name}
            </h3>
            <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
              {block.credentials} · {block.role}
            </p>
            <p className="text-sm italic text-accent">{block.specialty}</p>
          </div>

          <figure className="relative rounded-2xl border border-border bg-bg-tint p-5">
            <Quote
              size={24}
              aria-hidden="true"
              className="absolute right-4 top-4 text-accent/40"
            />
            <blockquote className="font-display text-[15px] italic leading-relaxed tracking-tight text-foreground/85">
              &ldquo;{block.quote}&rdquo;
            </blockquote>
          </figure>

          <Button asChild variant="ghost" size="md">
            <Link href={block.cta.href}>
              {block.cta.label}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </BannerShell>
  );
}
