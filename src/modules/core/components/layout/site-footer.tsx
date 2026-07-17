import Link from 'next/link';
import { Globe, X, type LucideIcon } from 'lucide-react';
import { Facebook, Instagram, Linkedin, Pinterest, Tiktok, Youtube } from '@/modules/core/components/brand-icons';
import { fetchSiteGlobals } from '@/modules/globals/lib/api-client';
import { BrandMark } from './brand-mark';
import { ThemeToggle } from '@/modules/core/components/theme/theme-toggle';

/**
 * Platform key (from the CP `footer_social` select) → icon + accessible label.
 * Lucide dropped brand glyphs in 1.0, so these come from `brand-icons`. Threads
 * still has no glyph and falls back to a generic globe; the CP lets a VA add the
 * URL regardless. Unknown keys also resolve to the globe.
 */
const SOCIAL_META: Record<string, { label: string; Icon: LucideIcon }> = {
  instagram: { label: 'Instagram', Icon: Instagram },
  youtube: { label: 'YouTube', Icon: Youtube },
  x: { label: 'X (Twitter)', Icon: X },
  linkedin: { label: 'LinkedIn', Icon: Linkedin },
  facebook: { label: 'Facebook', Icon: Facebook },
  tiktok: { label: 'TikTok', Icon: Tiktok },
  pinterest: { label: 'Pinterest', Icon: Pinterest },
};

function socialMeta(platform: string): { label: string; Icon: LucideIcon } {
  return SOCIAL_META[platform] ?? { label: platform, Icon: Globe };
}

export async function SiteFooter() {
  const globals = await fetchSiteGlobals();

  return (
    <footer className="relative mt-12 border-t border-border bg-bg-tint">
      <div className="container py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <BrandMark name={globals.brand.name} mark={globals.brand.mark} />
            <p className="max-w-xs text-sm text-ink-soft leading-relaxed">
              {globals.footer.description}
            </p>
            <a
              href={`mailto:${globals.brand.contactEmail}`}
              className="inline-block font-mono text-xs text-muted-foreground hover:text-foreground"
            >
              {globals.brand.contactEmail}
            </a>

            {/* Social icons — 44px tap targets (Apple HIG), aria-labels for
                screen readers, target="_blank" + rel="noopener noreferrer"
                so the external nav doesn't share the opener's window. */}
            <ul className="flex flex-wrap items-center gap-1 pt-2">
              {globals.footer.social.map(({ platform, href }) => {
                const { label, Icon } = socialMeta(platform);
                return (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${globals.brand.name} on ${label}`}
                      className="grid h-11 w-11 place-items-center rounded-full text-ink-soft transition-colors hover:bg-card hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Icon size={18} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          {globals.footer.columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 font-mono text-[0.75rem] font-medium uppercase tracking-widest text-muted-foreground">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-soft transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 md:flex-row md:items-center">
          <p className="text-xs text-muted-foreground">{globals.footer.legal}</p>
          <ThemeToggle />
          <p className="text-xs text-muted-foreground">Built by nurses, for nurses.</p>
        </div>
      </div>
    </footer>
  );
}
