import Image from 'next/image';
import { pickCoverArt } from '../../lib/cover-art';
import { cn } from '@/modules/core/lib/cn';

/**
 * `PostCover` — renders a post's cover image, or a deterministic generated
 * SVG when no image is provided.
 *
 * The generated cover is keyed off the post slug — so a given post always
 * gets the same gradient and glyph, with no flicker on navigation. Uses
 * theme CSS variables for the gradient stops, so dark/light parity is
 * automatic.
 *
 * Size is controlled by the parent — this component fills its container.
 *
 * @example
 *   <div className="aspect-[16/9]">
 *     <PostCover slug={post.slug} title={post.title} coverImage={post.coverImage} />
 *   </div>
 */
export function PostCover({
  slug,
  title,
  coverImage,
  priority = false,
  rounded = 'rounded-3xl',
  className,
}: {
  readonly slug: string;
  readonly title: string;
  readonly coverImage?: string;
  readonly priority?: boolean;
  readonly rounded?: string;
  readonly className?: string;
}) {
  if (coverImage) {
    return (
      <div className={cn('relative h-full w-full overflow-hidden bg-bg-tint', rounded, className)}>
        <Image
          src={coverImage}
          alt={title}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 720px, 90vw"
          className="object-cover"
        />
      </div>
    );
  }

  const art = pickCoverArt(slug);
  const gradientId = `cover-${slug}`;

  return (
    <div
      className={cn(
        'relative h-full w-full overflow-hidden border border-border',
        rounded,
        className,
      )}
      aria-label={title}
      role="img"
    >
      <svg
        viewBox="0 0 400 225"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={art.fromVar} />
            <stop offset="100%" stopColor={art.toVar} />
          </linearGradient>
          <radialGradient id={`${gradientId}-glow`} cx="0.8" cy="0.2" r="0.6">
            <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>
        <rect width="400" height="225" fill={`url(#${gradientId})`} />
        <rect width="400" height="225" fill={`url(#${gradientId}-glow)`} />
        <g
          transform="translate(100 12)"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <path d={art.glyphPath} />
        </g>
      </svg>
    </div>
  );
}
