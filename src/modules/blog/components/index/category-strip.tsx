import Link from 'next/link';
import type { Category } from '../../types';

/**
 * `CategoryStrip` — full-width row of category links shown under the
 * index hero.
 *
 * "All posts" links back to `/blog`; the remaining links go to category
 * archives. Horizontal scroll on small screens, wrapped row on desktop.
 *
 * @example
 *   <CategoryStrip categories={await fetchAllCategories()} active={null} />
 */
export function CategoryStrip({
  categories,
  active,
}: {
  readonly categories: readonly Category[];
  readonly active: string | null;
}) {
  const items: readonly { readonly slug: string | null; readonly name: string }[] = [
    { slug: null, name: 'All posts' },
    ...categories.map((c) => ({ slug: c.slug, name: c.name })),
  ];

  return (
    <nav
      aria-label="Filter by category"
      className="-mx-6 overflow-x-auto px-6 py-2 scroll-fade-x md:mx-0 md:overflow-visible md:px-0 md:[mask-image:none]"
    >
      <ul className="flex min-w-max items-center gap-2 md:flex-wrap">
        {items.map((it) => {
          const isActive = it.slug === active;
          const href = it.slug === null ? '/blog' : `/blog/category/${it.slug}`;
          return (
            <li key={it.slug ?? 'all'}>
              <Link
                href={href}
                className={
                  isActive
                    ? 'inline-flex items-center rounded-full bg-accent px-4 py-2 font-mono text-[12px] font-medium uppercase tracking-[0.22em] text-accent-foreground'
                    : 'inline-flex items-center rounded-full border border-border px-4 py-2 font-mono text-[12px] uppercase tracking-[0.22em] text-ink-soft transition-colors hover:border-accent/40 hover:text-foreground'
                }
              >
                {it.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
