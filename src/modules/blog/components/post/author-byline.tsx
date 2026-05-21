import Link from 'next/link';
import type { Author } from '../../types';
import { deriveInitials, pickAvatarPalette } from '../../lib/cover-art';

/**
 * `AuthorByline` — compact author chip used in post headers and post cards.
 *
 * Avatar is a generated initials block keyed off the author's slug, so it
 * stays stable across renders. Whole chip is a link to the author page.
 *
 * @example
 *   <AuthorByline author={author} />
 */
export function AuthorByline({ author, size = 'sm' }: { readonly author: Author; readonly size?: 'sm' | 'md' }) {
  const palette = pickAvatarPalette(author.slug);
  const initials = deriveInitials(author.name);
  const dim = size === 'md' ? 'h-10 w-10 text-sm' : 'h-8 w-8 text-xs';

  return (
    <Link
      href={`/blog/author/${author.slug}`}
      className="group inline-flex items-center gap-3 text-sm text-ink-soft hover:text-foreground"
    >
      {author.avatarSrc ? null : (
        <span
          aria-hidden="true"
          className={`grid place-items-center rounded-full font-display font-medium text-background ring-1 ring-border ${dim}`}
          style={{
            background: `linear-gradient(135deg, ${palette.fromVar}, ${palette.toVar})`,
          }}
        >
          {initials}
        </span>
      )}
      <span className="grid leading-tight">
        <span className="font-display font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
          {author.name}
        </span>
        <span className="font-mono text-[12px] uppercase tracking-widest text-ink-soft">
          {author.credentials}
        </span>
      </span>
    </Link>
  );
}
