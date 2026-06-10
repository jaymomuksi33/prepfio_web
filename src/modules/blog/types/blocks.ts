import type { BannerBlock } from './banners';

/**
 * Block — the atomic unit of post body content.
 *
 * Models a Statamic Bard field: an ordered array of nodes. Prose runs arrive
 * as augmented HTML (`html`) and render directly so tables, inline images,
 * lists, and inline marks come through natively — styled by `.bard-html` in
 * globals.css. Pullquotes and banners are Bard *sets*, fully typed via the
 * `BannerBlock` discriminated union and rendered as React components.
 *
 * The renderer (`PostBody`) exhaustively switches on `kind`. Adding a new
 * block kind is a one-line change here plus one case in the renderer —
 * TypeScript fails the build until both sites are updated.
 */
export type Block =
  | { readonly kind: 'html'; readonly html: string }
  | { readonly kind: 'pullquote'; readonly text: string; readonly attribution?: string }
  | { readonly kind: 'banner'; readonly banner: BannerBlock };

/** The literal `kind` strings — used by adapters and switch maps. */
export type BlockKind = Block['kind'];
