import { BannerRenderer } from '../post/banner-renderer';
import type { BannerKitFixture } from '../../lib/banner-kits-fixtures';

/**
 * `BannerKitCard` — one entry on the `/blog/banner-kits` showcase.
 *
 * Renders the banner with realistic mock data, plus an editorial header
 * (name + tagline) and a footer with usage context and the field list.
 * The visible banner uses the real `BannerRenderer` so this page is
 * effectively a visual smoke test for every variant.
 */
export function BannerKitCard({
  kit,
  index,
}: {
  readonly kit: BannerKitFixture;
  readonly index: number;
}) {
  return (
    <article
      aria-labelledby={`kit-${kit.block.kind}`}
      className="space-y-5 rounded-3xl border border-border bg-card/40 p-5 sm:p-6 md:p-8"
    >
      <header className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
            Kit · {String(index + 1).padStart(2, '0')}
          </p>
          <h2
            id={`kit-${kit.block.kind}`}
            className="font-display text-[clamp(1.35rem,2vw,1.65rem)] font-medium leading-tight tracking-tight"
          >
            {kit.name}
          </h2>
          <p className="mt-1 text-[15px] italic text-ink-soft">{kit.tagline}</p>
        </div>
        <code className="rounded-full border border-border bg-bg-tint px-3 py-1 font-mono text-[11px] tracking-tight text-ink-soft">
          kind: &lsquo;{kit.block.kind}&rsquo;
        </code>
      </header>

      {/* Live render — neutralise the banner's default `my-*` margins so the
          preview sits flush inside the card. The banner still has its own
          padding/chrome so it reads correctly. */}
      <div className="not-prose [&_aside]:my-0">
        <BannerRenderer block={kit.block} />
      </div>

      <footer className="grid gap-4 rounded-2xl border border-border bg-bg-tint p-5 md:grid-cols-[1fr_1fr] md:gap-7">
        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-soft">
            Best used
          </p>
          <p className="text-[14px] leading-relaxed text-foreground/85">{kit.usage}</p>
        </div>
        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-soft">
            Fields
          </p>
          <ul className="flex flex-wrap gap-2">
            {kit.fields.map((f) => (
              <li
                key={f}
                className="rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-foreground/85"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </article>
  );
}
