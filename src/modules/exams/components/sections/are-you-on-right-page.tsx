import Link from 'next/link';
import { ArrowRight, HelpCircle } from 'lucide-react';

interface AreYouOnRightPageProps {
  readonly headline: string;
  readonly body: string;
  readonly link: { readonly label: string; readonly href: string };
}

/**
 * Small cross-link callout — helps confused visitors find the right exam page
 * (e.g. an LPN/LVN candidate who landed on `/exams/nclex/rn` by accident, or
 * vice-versa). Intentionally restrained — small badge, single sentence,
 * single link. Not a hero block; sits below the hero as a quick redirect.
 */
export function AreYouOnRightPage({ headline, body, link }: AreYouOnRightPageProps) {
  return (
    <section className="border-y border-border bg-bg-tint/40">
      <div className="container flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3 sm:items-center">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-soft-foreground">
            <HelpCircle size={16} aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-base leading-tight tracking-tight">{headline}</p>
            <p className="text-base text-ink-soft md:text-md">{body}</p>
          </div>
        </div>
        <Link
          href={link.href}
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-bg-tint/40 sm:self-auto"
        >
          {link.label}
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
