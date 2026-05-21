import Link from 'next/link';
import { Play } from 'lucide-react';
import type { VideoBannerBlock } from '../../types';
import { BannerShell, bannerEyebrowClass } from './banner-shell';
import { pickCoverArt } from '../../lib/cover-art';

/**
 * `VideoBanner` — course-preview link with thumbnail and play button.
 *
 * Whole shell is wrapped in a `<Link>` (block-level clickable). When
 * `thumbnailSrc` is omitted (always in mock data), falls back to a
 * generated gradient + glyph in the same style as post covers, keying off
 * the title so each video banner reads distinct.
 *
 * @example
 *   { kind: 'video', title: 'How we teach psychopharmacology.',
 *     subject: 'PMHNP board prep', duration: '4:12',
 *     ctaHref: '/nurse-practitioner/pmhnp' }
 */
export function VideoBanner({ block }: { block: VideoBannerBlock }) {
  const art = pickCoverArt(block.title);

  return (
    <BannerShell tone="inverted" className="!p-0" aria-label={block.title}>
      <Link
        href={block.ctaHref}
        className="group grid gap-0 md:grid-cols-[3fr_2fr]"
      >
        {/* Thumbnail */}
        <div className="relative aspect-[16/9] overflow-hidden">
          {block.thumbnailSrc ? (
            // Reserved for the wired Statamic asset case; mock data always
            // uses generated cover art, so we render the gradient fallback.
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${block.thumbnailSrc})` }} />
          ) : (
            <svg
              viewBox="0 0 400 225"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="h-full w-full"
            >
              <defs>
                <linearGradient id={`vid-${art.glyphName}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={art.fromVar} />
                  <stop offset="100%" stopColor={art.toVar} />
                </linearGradient>
              </defs>
              <rect width="400" height="225" fill={`url(#vid-${art.glyphName})`} />
              <g
                transform="translate(100 12) scale(1)"
                stroke="rgba(255,255,255,0.55)"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={art.glyphPath} />
              </g>
            </svg>
          )}
          <div
            className="absolute inset-0 transition-colors group-hover:bg-foreground/10"
            aria-hidden="true"
          />
          {/* Play button */}
          <div
            aria-hidden="true"
            className="absolute inset-0 grid place-items-center"
          >
            <span className="relative grid h-16 w-16 place-items-center md:h-20 md:w-20">
              <span className="absolute inset-0 rounded-full bg-accent opacity-50 animate-ping" />
              <span className="relative grid h-16 w-16 place-items-center rounded-full bg-accent text-background shadow-lg transition-transform group-hover:scale-110 md:h-20 md:w-20">
                <Play
                  size={26}
                  fill="currentColor"
                  strokeWidth={0}
                  className="ml-1"
                />
              </span>
            </span>
          </div>
          {/* Duration pill */}
          <span className="absolute bottom-3 right-3 rounded-full bg-foreground/90 px-2.5 py-1 font-mono text-[11px] tabular-nums text-background">
            {block.duration}
          </span>
        </div>

        {/* Meta column */}
        <div className="grid content-center gap-2 p-5 sm:p-7 md:p-9">
          {block.eyebrow ? (
            <p className={bannerEyebrowClass} style={{ color: 'var(--accent)' }}>
              {block.eyebrow}
            </p>
          ) : null}
          <h3 className="font-display text-[clamp(1.25rem,1.9vw,1.5rem)] font-medium leading-tight tracking-tight text-background">
            {block.title}
          </h3>
          <p className="font-mono text-xs uppercase tracking-widest text-background/80">
            {block.subject}
          </p>
        </div>
      </Link>
    </BannerShell>
  );
}
