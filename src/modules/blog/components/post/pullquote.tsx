import { MarkdownText } from '../../lib/markdown-lite';

/**
 * `Pullquote` — magazine-style inline pull quote inside a post body.
 *
 * Distinct from `QuoteBanner` (which is a testimonial card with avatar). A
 * pullquote is a typographic device — short, italic, large display type,
 * accented left rule. Attribution is optional.
 *
 * @example
 *   <Pullquote text="Highlighters are nostalgia. Practice questions are the test." />
 */
export function Pullquote({
  text,
  attribution,
}: {
  readonly text: string;
  readonly attribution?: string;
}) {
  return (
    <figure className="my-10 border-l-2 border-accent pl-6 md:pl-8">
      <blockquote className="font-display text-[clamp(1.35rem,2.4vw,1.75rem)] font-medium italic leading-[1.35] tracking-tight text-foreground">
        <MarkdownText>{text}</MarkdownText>
      </blockquote>
      {attribution ? (
        <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-widest text-ink-soft">
          — {attribution}
        </figcaption>
      ) : null}
    </figure>
  );
}
