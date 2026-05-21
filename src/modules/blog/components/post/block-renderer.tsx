import Image from 'next/image';
import type { Block } from '../../types';
import { MarkdownText } from '../../lib/markdown-lite';
import { buildToc } from '../../lib/toc';
import { Pullquote } from './pullquote';
import { BannerRenderer } from './banner-renderer';

/**
 * `BlockRenderer` — render one body block.
 *
 * Switches over `block.kind`. The output is a typographically-styled
 * element (heading / paragraph / list / image / divider) OR delegates
 * banner blocks to `BannerRenderer`.
 *
 * Headings receive an `id` (computed by the parent `PostBody` from
 * `buildToc`) so the in-page TOC sidebar can scroll-link to them.
 *
 * Inline emphasis (`**bold**`, `*italic*`, `[link](href)`) is handled by
 * `MarkdownText`. We never emit raw HTML — every dynamic value passes
 * through React's normal text escaping.
 */
export function BlockRenderer({
  block,
  headingId,
}: {
  readonly block: Block;
  readonly headingId?: string;
}) {
  switch (block.kind) {
    case 'heading': {
      const baseClass =
        'font-display font-medium tracking-tight text-foreground scroll-mt-24';
      if (block.level === 2) {
        return (
          <h2
            id={headingId}
            className={`mt-14 mb-4 text-[clamp(1.65rem,2.6vw,2.15rem)] leading-tight ${baseClass}`}
          >
            {block.text}
          </h2>
        );
      }
      return (
        <h3
          id={headingId}
          className={`mt-10 mb-3 text-[clamp(1.25rem,1.8vw,1.5rem)] leading-tight ${baseClass}`}
        >
          {block.text}
        </h3>
      );
    }
    case 'paragraph':
      return (
        <p className="my-5 text-[17px] leading-[1.7] text-foreground/85">
          <MarkdownText>{block.text}</MarkdownText>
        </p>
      );
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul';
      return (
        <Tag
          className={`my-6 space-y-2.5 pl-6 ${
            block.ordered ? 'list-decimal' : 'list-disc'
          } marker:text-accent`}
        >
          {block.items.map((item, i) => (
            <li key={i} className="text-[17px] leading-[1.7] text-foreground/85">
              <MarkdownText>{item}</MarkdownText>
            </li>
          ))}
        </Tag>
      );
    }
    case 'pullquote':
      return <Pullquote text={block.text} attribution={block.attribution} />;
    case 'image':
      return (
        <figure className="my-10 overflow-hidden rounded-2xl border border-border">
          <div className="relative aspect-[16/9] bg-bg-tint">
            <Image
              src={block.src}
              alt={block.alt}
              fill
              sizes="(min-width: 1024px) 720px, 90vw"
              className="object-cover"
            />
          </div>
          {block.caption ? (
            <figcaption className="border-t border-border bg-card px-5 py-3 text-sm italic text-ink-soft">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    case 'divider':
      return <hr className="rule my-10" />;
    case 'banner':
      return <BannerRenderer block={block.banner} />;
  }
}

/**
 * `PostBody` — render an entire `Block[]` array. Thin wrapper so consumers
 * never need to map over blocks themselves.
 *
 * Computes the TOC once and threads heading IDs through to the renderer
 * so anchor IDs match the IDs the sidebar TOC links to. Same input always
 * produces the same IDs.
 *
 * @example
 *   <PostBody blocks={post.blocks} />
 */
export function PostBody({ blocks }: { readonly blocks: readonly Block[] }) {
  const toc = buildToc(blocks);

  // Build a (blockIndex → tocId) lookup before rendering so the render
  // pass is pure. React 19's compiler flags mid-render mutation; this
  // shape avoids it entirely.
  const headingIds = new Map<number, string>();
  let cursor = 0;
  for (let i = 0; i < blocks.length; i += 1) {
    const block = blocks[i];
    if (block?.kind === 'heading') {
      const entry = toc[cursor];
      cursor += 1;
      if (entry) headingIds.set(i, entry.id);
    }
  }

  return (
    <div>
      {blocks.map((block, i) => (
        <BlockRenderer key={i} block={block} headingId={headingIds.get(i)} />
      ))}
    </div>
  );
}
