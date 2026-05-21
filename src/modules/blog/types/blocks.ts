import type { BannerBlock } from './banners';

/**
 * Block — the atomic unit of post body content.
 *
 * Models a Statamic Bard field: an ordered array of typed blocks. Paragraphs
 * carry a markdown-lite string (`**bold**`, `*italic*`, `[label](href)`) which
 * the `MarkdownText` component parses into typed React nodes. Banners are
 * fully typed via the `BannerBlock` discriminated union.
 *
 * The renderer (`BlockRenderer`) exhaustively switches on `kind`. Adding a
 * new block kind is a one-line change here plus one case in the renderer —
 * TypeScript fails the build until both sites are updated.
 */
export type Block =
  | { readonly kind: 'heading'; readonly level: 2 | 3; readonly text: string }
  | { readonly kind: 'paragraph'; readonly text: string }
  | { readonly kind: 'list'; readonly ordered: boolean; readonly items: readonly string[] }
  | { readonly kind: 'pullquote'; readonly text: string; readonly attribution?: string }
  | { readonly kind: 'image'; readonly src: string; readonly alt: string; readonly caption?: string }
  | { readonly kind: 'divider' }
  | { readonly kind: 'banner'; readonly banner: BannerBlock };

/** The literal `kind` strings — used by adapters and switch maps. */
export type BlockKind = Block['kind'];
