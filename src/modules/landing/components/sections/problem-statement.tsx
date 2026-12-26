import Image from 'next/image';
import { fetchProblemSection } from '@/modules/sections/lib/api-client';

/**
 * Block 3 (per landing-page-blueprint.md) — Problem Statement.
 * Fear-driver block. Copy is sourced from the `sections/problem` CMS singleton;
 * layout, SVG flourishes, and the photo treatment stay in code.
 */
export async function ProblemStatement() {
  const content = await fetchProblemSection();

  return (
    <section className="section section-tint" aria-labelledby="problem-statement-title">
      <div className="container">
        <header className="mx-auto mb-12 max-w-3xl space-y-4 text-center">
          <span className="eyebrow">{content.eyebrow}</span>
          <h2 id="problem-statement-title" className="display-h2">
            {content.headline}{' '}
            <span className="display-accent">{content.headlineAccent}</span>
          </h2>
          <p className="lead mx-auto text-center">{content.lead}</p>
        </header>

        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* LEFT — numbered editorial rows */}
          <ol className="order-2 overflow-hidden rounded-3xl border border-border bg-card/40 lg:order-1">
            {content.painPoints.map((p, i) => (
              <li
                key={p.label}
                className="relative grid items-center gap-5 border-b border-border px-5 py-7 last:border-b-0 sm:px-7 md:grid-cols-[auto_1fr] md:gap-8 md:px-8 md:py-9"
              >
                <span
                  aria-hidden
                  className="font-display font-bold leading-none tracking-tighter tabular-nums text-accent"
                  style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="space-y-3">
                  <h3 className="relative inline-block font-display text-xl leading-tight tracking-tight md:text-2xl">
                    {p.label}
                    <svg
                      aria-hidden
                      viewBox="0 0 220 14"
                      preserveAspectRatio="none"
                      className="absolute inset-x-0 top-[55%] h-2 w-full text-destructive/60"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    >
                      <path d="M2 8 C 40 2, 90 12, 130 6 S 218 4, 218 4" />
                    </svg>
                  </h3>
                  <p className="text-base leading-relaxed text-ink-soft md:text-md">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* RIGHT — fear-anchored photo with overlaid stats */}
          <figure className="relative order-1 mx-auto w-full max-w-md lg:order-2 lg:sticky lg:top-24 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-bg-deep shadow-2xl">
              {/* radial backplate */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(70% 70% at 50% 30%, color-mix(in oklch, var(--destructive) 22%, transparent), transparent 70%)',
                }}
              />
              <Image
                src={content.image}
                alt="A stressed nursing student with hands on their head, staring at a laptop"
                fill
                sizes="(min-width: 1024px) 540px, 90vw"
                className="object-cover"
              />
              {/* glass scrim */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 40%, color-mix(in oklch, var(--background) 65%, transparent) 100%)',
                }}
              />
              {/* grain overlay */}
              <div
                aria-hidden
                className="absolute inset-0 opacity-30 mix-blend-overlay"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.18) 1px, transparent 0)',
                  backgroundSize: '3px 3px',
                }}
              />

              {/* FAIL stamp — rotated top-right. */}
              <div className="absolute right-3 top-3 grid h-16 w-16 rotate-[10deg] place-items-center rounded-full border-2 border-destructive/70 bg-card/90 p-1.5 text-center font-mono text-[0.5rem] uppercase tracking-widest text-destructive shadow-lg backdrop-blur sm:right-4 sm:top-4 sm:h-20 sm:w-20 sm:p-2 sm:text-[0.55rem] md:right-6 md:top-6 md:h-24 md:w-24 md:text-[0.6rem]">
                <div className="grid h-full w-full place-items-center rounded-full border border-dashed border-destructive/40">
                  <div className="leading-tight">
                    {content.failLabel.split(' ')[0]}
                    <br />
                    {content.failLabel.split(' ').slice(1).join(' ')}
                    <br />
                    <span className="font-display text-sm text-foreground sm:text-base md:text-lg">
                      {content.failValue}
                    </span>
                  </div>
                </div>
              </div>

              {/* retake-fee badge — bottom-left. */}
              <div className="absolute bottom-3 left-3 -rotate-2 rounded-xl border border-border bg-card/95 px-3 py-2 shadow-xl backdrop-blur sm:bottom-4 sm:left-4 sm:rounded-2xl sm:px-4 sm:py-3 md:bottom-6 md:left-6">
                <p className="font-display text-xl leading-none tracking-tight tabular-nums text-destructive sm:text-2xl md:text-3xl">
                  {content.retakeValue}
                </p>
                <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-widest text-ink-soft sm:text-[0.6rem]">
                  {content.retakeLabel}
                </p>
              </div>

              {/* waiting-period badge — bottom-right. */}
              <div className="absolute bottom-3 right-3 rotate-2 rounded-xl border border-border bg-card/95 px-3 py-2 shadow-xl backdrop-blur sm:bottom-4 sm:right-4 sm:rounded-2xl sm:px-4 sm:py-3 md:bottom-6 md:right-6">
                <p className="font-display text-xl leading-none tracking-tight tabular-nums text-warning-text sm:text-2xl md:text-3xl">
                  {content.waitValue}
                </p>
                <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-widest text-ink-soft sm:text-[0.6rem]">
                  {content.waitLabel}
                </p>
              </div>
            </div>
            <figcaption className="sr-only">
              The cost of not preparing properly: {content.failValue} fail rate, {content.retakeValue} retake fee,
              {' '}{content.waitValue} waiting period.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
