import { Mail, ArrowRight } from 'lucide-react';
import type { NewsletterBannerBlock } from '../../types';
import { BannerShell, bannerEyebrowClass } from './banner-shell';

/**
 * `NewsletterBanner` — email-signup lead capture.
 *
 * Visual-only in the mockup: the form posts nowhere yet. When wiring an
 * ESP later, attach a Server Action to the form's `action` prop — no
 * other surface needs to change.
 *
 * @example
 *   { kind: 'newsletter', headline: 'One page. Every formula.',
 *     italicAccent: 'Delivered.', valueProps: [...],
 *     submitLabel: 'Send me the PDF' }
 */
export function NewsletterBanner({ block }: { block: NewsletterBannerBlock }) {
  return (
    <BannerShell tone="tinted" accentEdge="top" aria-label={block.headline}>
      <div className="grid gap-7 md:grid-cols-[1.2fr_1fr] md:items-center md:gap-10">
        <div className="space-y-4">
          {block.eyebrow ? (
            <p className={bannerEyebrowClass}>{block.eyebrow}</p>
          ) : null}
          <h3 className="font-display text-[clamp(1.45rem,2.3vw,1.9rem)] font-medium leading-[1.15] tracking-tight">
            {block.headline}
            {block.italicAccent ? (
              <>
                {' '}
                <span className="italic text-ink-soft">{block.italicAccent}</span>
              </>
            ) : null}
          </h3>
          <ul className="space-y-2 pt-1">
            {block.valueProps.map((p, i) => (
              <li
                key={i}
                className="grid grid-cols-[auto_1fr] gap-3 text-[15px] text-foreground/80"
              >
                <span aria-hidden="true" className="mt-2 h-px w-5 bg-accent" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <form
          aria-label="Newsletter signup"
          className="grid gap-3 rounded-2xl border border-border bg-card p-5"
        >
          <label
            htmlFor="newsletter-email"
            className={bannerEyebrowClass}
          >
            <Mail size={12} className="inline-block" aria-hidden="true" /> Email
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="you@example.com"
            className="h-11 rounded-full border border-border bg-background px-4 text-sm placeholder:text-ink-soft focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background transition-all hover:bg-primary hover:text-primary-foreground active:translate-y-px"
          >
            {block.submitLabel}
            <ArrowRight size={14} aria-hidden="true" />
          </button>
          <p className="text-center text-xs italic text-ink-soft">
            One-click unsubscribe. No spam, ever.
          </p>
        </form>
      </div>
    </BannerShell>
  );
}
