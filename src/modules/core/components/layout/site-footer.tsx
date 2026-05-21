import Link from 'next/link';
import { fetchSiteGlobals } from '@/modules/globals/lib/api-client';
import { BrandMark } from './brand-mark';
import { ThemeToggle } from '@/modules/core/components/theme/theme-toggle';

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
