import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { buildMetadata } from '@/modules/seo/lib/metadata';
import { BANNER_KITS } from '@/modules/blog/lib/banner-kits-fixtures';
import { BannerKitCard } from '@/modules/blog/components/banner-kits/banner-kit-card';

export function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: 'Banner kits — Testavia',
    description:
      'Every in-article banner variant available to Testavia editors, rendered with realistic mock data. A visual reference for the editorial team and a smoke test for every deploy.',
    path: '/blog/banner-kits',
    noIndex: true,
  });
}

const GENERIC_COUNT = 10; // first 10 fixtures are generic; rest are niche.

export default function BannerKitsPage() {
  const generic = BANNER_KITS.slice(0, GENERIC_COUNT);
  const niche = BANNER_KITS.slice(GENERIC_COUNT);

  return (
    <section className="section">
      <div className="container space-y-12">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-widest text-ink-soft transition-colors hover:text-foreground"
        >
          <ChevronLeft size={12} aria-hidden="true" />
          Back to all posts
        </Link>

        <header className="space-y-5 max-w-3xl">
          <span className="eyebrow">Editorial reference</span>
          <h1 className="display-h1">
            Banner kits. <span className="display-accent">Every variant, rendered.</span>
          </h1>
          <p className="lead">
            Twenty in-article banner kits available to editors — ten generic
            editorial blocks, ten purpose-built for NCLEX and nursing prep.
            Every example is the real component rendered with realistic mock
            data, so what you see is what an editor will get.
          </p>
          <ul className="flex flex-wrap items-center gap-3 pt-3">
            <li className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[12px] uppercase tracking-widest text-ink-soft">
              {BANNER_KITS.length} kits
            </li>
            <li className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[12px] uppercase tracking-widest text-accent">
              All CTAs link to money pages
            </li>
            <li className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[12px] uppercase tracking-widest text-ink-soft">
              Statamic Bard-shaped
            </li>
          </ul>
        </header>

        {/* Generic editorial */}
        <section aria-labelledby="generic" className="space-y-8">
          <header className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-4">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-accent">
                Section one
              </p>
              <h2
                id="generic"
                className="font-display text-[clamp(1.6rem,2.4vw,2.1rem)] font-medium tracking-tight"
              >
                Generic editorial blocks
              </h2>
            </div>
            <p className="max-w-md text-[14px] leading-relaxed text-ink-soft">
              Workhorse blocks that show up in most blog templates — adapted
              for the Testavia voice and theme tokens.
            </p>
          </header>
          <div className="grid gap-10">
            {generic.map((kit, i) => (
              <BannerKitCard key={kit.block.kind} kit={kit} index={i} />
            ))}
          </div>
        </section>

        {/* Niche-native */}
        <section aria-labelledby="niche" className="space-y-8">
          <header className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-4">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-accent">
                Section two
              </p>
              <h2
                id="niche"
                className="font-display text-[clamp(1.6rem,2.4vw,2.1rem)] font-medium tracking-tight"
              >
                Niche-native blocks
              </h2>
            </div>
            <p className="max-w-md text-[14px] leading-relaxed text-ink-soft">
              Built specifically for NCLEX and nursing prep. Visual languages a
              nursing reader recognises — Rx pads, vital-signs grids, triage
              tags, ability-band dials.
            </p>
          </header>
          <div className="grid gap-10">
            {niche.map((kit, i) => (
              <BannerKitCard
                key={kit.block.kind}
                kit={kit}
                index={GENERIC_COUNT + i}
              />
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
