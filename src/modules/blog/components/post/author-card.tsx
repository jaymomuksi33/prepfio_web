import Link from 'next/link';
import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import { Linkedin } from '@/modules/core/components/brand-icons';
import type { Author } from '../../types';
import { deriveInitials, pickAvatarPalette } from '../../lib/cover-art';
import { MarkdownText } from '../../lib/markdown-lite';

/**
 * `AuthorCard` — full author block rendered at the foot of a post.
 *
 * Magazine-masthead layout (deliberately distinct from the standard
 * "avatar-left, bio-right" pattern):
 *
 *   1. Eyebrow strip: "Written by · Verified educator" with a check
 *      badge to reinforce trust.
 *   2. Byline row: large square avatar (gradient + initials) + name +
 *      credentials + role.
 *   3. Bio in a styled italic pull-quote treatment with a left accent
 *      rail — reads as testimony, not bio prose.
 *   4. Stats bar — three (label, value) tuples with value-leading
 *      tabular typography and vertical dividers.
 *   5. Footer: dual CTAs — author archive link + optional LinkedIn.
 *
 * Pure server component. Uses the same `pickAvatarPalette` /
 * `deriveInitials` helpers as `AuthorByline` so avatar art stays
 * consistent across surfaces.
 *
 * @example
 *   <AuthorCard author={author} />
 */
export function AuthorCard({ author }: { readonly author: Author }) {
  const palette = pickAvatarPalette(author.slug);
  const initials = deriveInitials(author.name);
  const firstName = author.name.split(' ').slice(-1)[0] ?? author.name;

  return (
    <section
      aria-labelledby={`author-${author.slug}`}
      className="my-12 overflow-hidden rounded-3xl border border-border bg-card"
    >
      {/* Eyebrow strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-bg-tint px-5 py-3 sm:px-6 md:px-8">
        <p className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.22em] text-accent">
          <BadgeCheck size={12} aria-hidden="true" strokeWidth={2.5} />
          Written by · Verified educator
        </p>
        <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-ink-soft">
          Testavia editorial
        </p>
      </div>

      <div className="space-y-7 p-5 sm:p-6 md:p-8">
        {/* Byline row */}
        <header className="flex flex-wrap items-start gap-5 md:gap-6">
          {author.avatarSrc ? null : (
            <div
              aria-hidden="true"
              className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl font-display text-xl font-medium text-background ring-1 ring-border md:h-20 md:w-20 md:text-2xl"
              style={{
                background: `linear-gradient(135deg, ${palette.fromVar}, ${palette.toVar})`,
              }}
            >
              {initials}
            </div>
          )}
          <div className="min-w-0 space-y-1">
            <h2
              id={`author-${author.slug}`}
              className="font-display text-[clamp(1.4rem,2vw,1.75rem)] font-medium leading-tight tracking-tight"
            >
              {author.name}
            </h2>
            <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">
              {author.credentials}
            </p>
            <p className="text-sm italic text-accent">{author.role}</p>
          </div>
        </header>

        {/* Bio — pull-quote treatment with left rail */}
        <blockquote className="border-l-2 border-accent pl-5 font-display text-[16px] italic leading-relaxed tracking-tight text-foreground/85 md:pl-6">
          <MarkdownText>{author.bio}</MarkdownText>
        </blockquote>

        {/* Stats bar */}
        {author.stats && author.stats.length > 0 ? (
          <ul className="grid divide-y divide-border rounded-2xl border border-border bg-bg-tint sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {author.stats.slice(0, 3).map((stat) => (
              <li key={stat.label} className="space-y-0.5 px-5 py-4">
                <p className="font-display text-[clamp(1.3rem,1.8vw,1.6rem)] font-medium tracking-tight tabular-nums text-foreground">
                  {stat.value}
                </p>
                <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-ink-soft">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        ) : null}

        {/* Footer: dual CTAs */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5">
          <Link
            href={`/blog/author/${author.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.22em] text-accent underline-offset-4 hover:underline"
          >
            All posts by {firstName}
            <ArrowUpRight size={12} aria-hidden="true" />
          </Link>
          {author.linkedinUrl ? (
            <a
              href={author.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.22em] text-ink-soft transition-colors hover:text-accent"
            >
              <Linkedin size={12} aria-hidden="true" />
              LinkedIn
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
