import Link from 'next/link';
import { Facebook, Instagram, Linkedin, X, Youtube, type LucideIcon } from 'lucide-react';
import { fetchSiteGlobals } from '@/modules/globals/lib/api-client';
import { BrandMark } from './brand-mark';
import { ThemeToggle } from '@/modules/core/components/theme/theme-toggle';

const SOCIAL_LINKS: ReadonlyArray<{ label: string; href: string; Icon: LucideIcon }> = [
  { label: 'Instagram', href: 'https://instagram.com/testavia', Icon: Instagram },
  { label: 'YouTube', href: 'https://youtube.com/@testavia', Icon: Youtube },
  { label: 'X (Twitter)', href: 'https://x.com/testavia', Icon: X },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/testavia', Icon: Linkedin },
  { label: 'Facebook', href: 'https://facebook.com/testavia', Icon: Facebook },
];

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
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Testavia on ${label}`}
                    className="grid h-11 w-11 place-items-center rounded-full text-ink-soft transition-colors hover:bg-card hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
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
