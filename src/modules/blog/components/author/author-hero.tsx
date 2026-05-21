import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import type { Author } from '../../types';
import { deriveInitials, pickAvatarPalette } from '../../lib/cover-art';
import { MarkdownText } from '../../lib/markdown-lite';

/**
 * `AuthorHero` — masthead of `/blog/author/[slug]`.
 *
 * Avatar + name + credentials + role + bio + post count. Avatar uses the
 * deterministic gradient + initials fallback when no real image is set.
 */
export function AuthorHero({
  author,
  postCount,
}: {
  readonly author: Author;
  readonly postCount: number;
}) {
  const palette = pickAvatarPalette(author.slug);
  const initials = deriveInitials(author.name);

  return (
    <header className="space-y-7">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-ink-soft transition-colors hover:text-foreground"
      >
        <ChevronLeft size={12} aria-hidden="true" />
        Back to all posts
      </Link>

      <div className="grid gap-7 md:grid-cols-[auto_1fr] md:items-end md:gap-10">
        {author.avatarSrc ? null : (
          <div
            aria-hidden="true"
            className="grid h-28 w-28 place-items-center rounded-3xl font-display text-3xl font-medium text-background ring-1 ring-border md:h-36 md:w-36 md:text-5xl"
            style={{
              background: `linear-gradient(135deg, ${palette.fromVar}, ${palette.toVar})`,
            }}
          >
            {initials}
          </div>
        )}
        <div className="space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            Author · {postCount} {postCount === 1 ? 'post' : 'posts'}
          </p>
          <h1 className="font-display text-[clamp(2rem,4.2vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.035em] text-foreground">
            {author.name}
          </h1>
          <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
            {author.credentials} · {author.role}
          </p>
          <p className="text-[16px] leading-relaxed text-foreground/80 max-w-[60ch]">
            <MarkdownText>{author.bio}</MarkdownText>
          </p>
        </div>
      </div>
    </header>
  );
}
