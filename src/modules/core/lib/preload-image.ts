/**
 * LCP image preloader.
 * --------------------
 * Emits `<link rel="preload" as="image">` for the Largest Contentful Paint
 * candidate via React 19's `preload()`. The preload flushes before the body
 * streams, so the browser starts fetching the image bytes ~300-500 ms earlier
 * than waiting for the `<img>` to be parsed — directly cutting the "resource
 * load delay" subpart of LCP.
 *
 * Why this and not just `<Image priority>`? `priority` only sets
 * `fetchpriority="high"` on the tag, which matters once the parser reaches it.
 * The preload pushes the request earlier in the critical path. Pair both — the
 * priority hint stops the browser deprioritizing the real `<img>` once it sees
 * the preload's identical href.
 */

import { preload } from 'react-dom';

/**
 * Device widths the Next.js image optimizer is configured to emit. Mirrors
 * `deviceSizes` in next.config.ts — kept in sync manually because importing the
 * config from a runtime module would pull in the whole config graph.
 */
const DEVICE_WIDTHS: readonly number[] = [320, 480, 640, 768, 1024, 1280, 1920];

const DEFAULT_QUALITY = 75;

function buildOptimizedUrl(originalUrl: string, width: number, quality: number): string {
  const encoded = encodeURIComponent(originalUrl);
  return `/_next/image?url=${encoded}&w=${width}&q=${quality}`;
}

function buildSrcSet(originalUrl: string, quality: number): string {
  return DEVICE_WIDTHS.map(
    (width) => `${buildOptimizedUrl(originalUrl, width, quality)} ${width}w`,
  ).join(', ');
}

export interface PreloadLcpImageOptions {
  /** Original (non-optimized) image URL — the same value passed to `<Image src>`. */
  readonly src: string;
  /** `sizes` attribute used on the rendered `<Image>`. Must match exactly. */
  readonly sizes: string;
  /** Quality matching the `<Image quality>` prop (defaults to 75). */
  readonly quality?: number;
}

/**
 * Emits a high-priority `<link rel="preload" as="image">` with imageSrcSet +
 * imageSizes for the LCP image. Safe to call during server render — React 19
 * hoists the preload into the streamed `<head>`.
 *
 * Call once per page with the same `src`/`sizes` passed to the rendered
 * `<Image>`, otherwise the browser fetches the wrong variant and the hint is
 * wasted.
 */
export function preloadLcpImage({
  src,
  sizes,
  quality = DEFAULT_QUALITY,
}: PreloadLcpImageOptions): void {
  if (!src) return;

  const fallbackHref = buildOptimizedUrl(
    src,
    DEVICE_WIDTHS[DEVICE_WIDTHS.length - 1],
    quality,
  );

  preload(fallbackHref, {
    as: 'image',
    fetchPriority: 'high',
    imageSrcSet: buildSrcSet(src, quality),
    imageSizes: sizes,
  });
}
