import type { Block } from '../../types';
import { transformBardHtml } from '../../lib/bard-html';
import { Pullquote } from './pullquote';
import { BannerRenderer } from './banner-renderer';

/**
 * `PostBody` — render a post's `Block[]` body.
 *
 * Prose runs (`html`) are Statamic's augmented Bard HTML, rendered directly
 * inside `.bard-html` so headings, paragraphs, lists, tables, inline images,
 * and inline marks all come through natively — styled by `.bard-html` in
 * globals.css. `transformBardHtml` injects the heading `id` anchors the TOC
 * scroll-links to. Pullquotes and banners are typed Bard *sets* rendered as
 * React components.
 *
 * The content is first-party (authored in our own CMS), so rendering its
 * augmented HTML directly is safe and matches the sibling guides app.
 *
 * @example
 *   <PostBody blocks={post.blocks} />
 */
export function PostBody({ blocks }: { readonly blocks: readonly Block[] }) {
  return (
    <div>
      {blocks.map((block, i) => {
        switch (block.kind) {
          case 'html':
            return (
              <div
                key={i}
                className="bard-html"
                dangerouslySetInnerHTML={{ __html: transformBardHtml(block.html) }}
              />
            );
          case 'pullquote':
            return <Pullquote key={i} text={block.text} attribution={block.attribution} />;
          case 'banner':
            return <BannerRenderer key={i} block={block.banner} />;
        }
      })}
    </div>
  );
}
