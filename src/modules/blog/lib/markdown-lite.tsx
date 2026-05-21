import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';

/**
 * Markdown-lite — a tiny inline syntax supported in paragraph, list-item,
 * pullquote, and bio text.
 *
 *   **bold**         → <strong>
 *   *italic*         → <em>
 *   [label](href)    → <Link> (internal) or <a target="_blank"> (external)
 *
 * Pure function: input string → ReactNode. No raw-HTML injection — every
 * dynamic value becomes a React text node, so user-controlled content is
 * automatically escaped by React's renderer.
 *
 * When Statamic Bard is wired, paragraphs can either be flattened back to
 * this syntax in the adapter, OR this component can be extended to also
 * accept a structured `InlineNode[]` shape — the callers won't notice.
 *
 * @example
 *   <MarkdownText>{"Pass NCLEX in **85 questions** with [our method](/nclex)"}</MarkdownText>
 */

// Order matters: link must be tested before bold/italic so that `[**bold**](href)`
// is treated as a link with bold inside rather than two separate marks.
const INLINE_PATTERN = /(\[([^\]]+)\]\(([^)]+)\))|(\*\*([^*]+)\*\*)|(\*([^*]+)\*)/u;

function isExternal(href: string): boolean {
  return /^(https?:)?\/\//u.test(href) || href.startsWith('mailto:');
}

function parseInline(text: string, keyPrefix: string): readonly ReactNode[] {
  const nodes: ReactNode[] = [];
  let remaining = text;
  let counter = 0;

  while (remaining.length > 0) {
    const match = remaining.match(INLINE_PATTERN);
    if (!match || typeof match.index !== 'number') {
      nodes.push(remaining);
      break;
    }
    const matchIndex = match.index;
    if (matchIndex > 0) {
      nodes.push(remaining.slice(0, matchIndex));
    }
    const key = `${keyPrefix}-${counter}`;
    counter += 1;

    if (match[1]) {
      const label = match[2] ?? '';
      const href = match[3] ?? '#';
      if (isExternal(href)) {
        nodes.push(
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-accent/40 underline-offset-4 hover:text-accent hover:decoration-accent"
          >
            {parseInline(label, `${key}-l`)}
          </a>,
        );
      } else {
        nodes.push(
          <Link
            key={key}
            href={href}
            className="underline decoration-accent/40 underline-offset-4 hover:text-accent hover:decoration-accent"
          >
            {parseInline(label, `${key}-l`)}
          </Link>,
        );
      }
    } else if (match[4]) {
      const inner = match[5] ?? '';
      nodes.push(
        <strong key={key} className="font-semibold text-foreground">
          {parseInline(inner, `${key}-b`)}
        </strong>,
      );
    } else if (match[6]) {
      const inner = match[7] ?? '';
      nodes.push(
        <em key={key} className="italic">
          {parseInline(inner, `${key}-i`)}
        </em>,
      );
    }

    remaining = remaining.slice(matchIndex + match[0].length);
  }

  return nodes;
}

/**
 * Render a markdown-lite string as React nodes.
 */
export function MarkdownText({ children }: { children: string }) {
  const nodes = parseInline(children, 'md');
  return (
    <>
      {nodes.map((node, idx) => (
        <Fragment key={idx}>{node}</Fragment>
      ))}
    </>
  );
}
