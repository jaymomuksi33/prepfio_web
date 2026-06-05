import type { Metadata } from 'next';
import { fetchSeoGlobals } from '@/modules/globals/lib/api-client';
import {
  SITE,
  SITE_NAME,
  SITE_LOCALE,
  TWITTER_HANDLE,
  absoluteUrl,
} from './site';

interface BuildMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  /** OG/Twitter image — relative path or absolute URL. */
  ogImage?: string;
  /** Alt text for the OG/Twitter image. Defaults to the title. */
  ogImageAlt?: string;
  /** OG image pixel dimensions — emitted as og:image:width / og:image:height. */
  ogImageWidth?: number;
  ogImageHeight?: number;
  /** Uppercase kicker on the generated OG card (course eyebrow, section name, …). */
  ogImageEyebrow?: string;
  /** OG title/description overrides (CMS `og_title` / `og_description`). Fall back to title/description. */
  ogTitle?: string;
  ogDescription?: string;
  noIndex?: boolean;
  noFollow?: boolean;
  type?: 'website' | 'article' | 'profile';
  /** Article-only. Ignored unless type === 'article'. */
  publishedTime?: string;
  modifiedTime?: string;
  authors?: readonly string[];
}

/**
 * Static site-wide OG image (`app/opengraph-image.tsx`, served at
 * `/opengraph-image`). The BOTTOM tier of the image chain — used only for pages
 * with no title to generate a card from. Named explicitly because — verified
 * locally — a `generateMetadata` that returns an `openGraph` object suppresses
 * the file-convention `opengraph-image` auto-injection entirely (even
 * same-segment), so a page that builds metadata must name its OG image or get none.
 */
const FALLBACK_OG_IMAGE = '/opengraph-image';

/** Both the generated card and the static fallback render at this fixed size. */
const OG_CARD_SIZE = { width: 1200, height: 630 } as const;

/**
 * Build the dynamic OG card url (`/api/og`) for a titled page. Returns undefined
 * when there's no title, so the caller falls through to the static fallback.
 */
function generatedOgImageUrl(
  title: string | undefined,
  eyebrow: string | undefined,
): string | undefined {
  const headline = title?.trim();
  if (!headline) return undefined;
  const params = new URLSearchParams({ title: headline });
  const kicker = eyebrow?.trim();
  if (kicker) params.set('eyebrow', kicker);
  return `${SITE}/api/og?${params.toString()}`;
}

/** Normalize a Twitter handle to a leading '@', or undefined when blank. */
function normalizeHandle(handle: string | undefined): string | undefined {
  const value = handle?.trim();
  if (!value) return undefined;
  return value.startsWith('@') ? value : `@${value}`;
}

/**
 * Single source of truth for page metadata. Produces title/description/keywords/
 * canonical/openGraph/twitter/robots in one shot.
 *
 * Site-wide values — Twitter handles, OG locale, keywords, default card type —
 * come from the CP `seo` global and are resolved HERE, not threaded by every
 * caller, so they land on every page (content, marketing, legal) without
 * per-page wiring. `fetchSeoGlobals` is cached, so this adds no per-page CMS
 * round-trip. Callers only pass page-specific overrides.
 *
 * OG image: a three-tier chain, CMS-first to honor the editor's intent and
 * degrade gracefully —
 *   1. CMS/page `ogImage` (a bespoke uploaded card), else
 *   2. the generated per-title card at `/api/og` (auto-branded per entity), else
 *   3. the static {@link FALLBACK_OG_IMAGE} (untitled pages only).
 * We can't lean on the file-convention default because returning an `openGraph`
 * object here suppresses it (see the note on FALLBACK_OG_IMAGE).
 */
export async function buildMetadata({
  title,
  description,
  path,
  ogImage,
  ogImageAlt,
  ogImageWidth,
  ogImageHeight,
  ogImageEyebrow,
  ogTitle,
  ogDescription,
  noIndex = false,
  noFollow = false,
  type = 'website',
  publishedTime,
  modifiedTime,
  authors,
}: BuildMetadataOptions): Promise<Metadata> {
  const seoGlobals = await fetchSeoGlobals();
  const url = path ? absoluteUrl(path) ?? SITE : SITE;

  // Three-tier OG image chain (see the JSDoc above). Only a CMS image carries
  // its own (possibly unknown) dimensions; the generated card and the static
  // fallback are both a fixed 1200×630.
  const cmsImageUrl = absoluteUrl(ogImage);
  const ogImageUrl =
    cmsImageUrl ?? generatedOgImageUrl(title, ogImageEyebrow) ?? `${SITE}${FALLBACK_OG_IMAGE}`;
  const imageWidth = cmsImageUrl ? ogImageWidth : OG_CARD_SIZE.width;
  const imageHeight = cmsImageUrl ? ogImageHeight : OG_CARD_SIZE.height;
  const ogImages = [
    {
      url: ogImageUrl,
      alt: ogImageAlt ?? title ?? SITE_NAME,
      ...(imageWidth ? { width: imageWidth } : {}),
      ...(imageHeight ? { height: imageHeight } : {}),
    },
  ];
  const isArticle = type === 'article';

  // Site-wide, CP-driven with code-level fallbacks.
  const siteHandle = normalizeHandle(seoGlobals.twitterSite) ?? normalizeHandle(TWITTER_HANDLE);
  const creatorHandle = normalizeHandle(seoGlobals.twitterCreator) ?? siteHandle;
  const locale = seoGlobals.locale || SITE_LOCALE;
  const keywords = seoGlobals.keywords.length > 0 ? seoGlobals.keywords.slice() : undefined;
  const twitterCard = seoGlobals.twitterCard ?? 'summary_large_image';

  return {
    title,
    description,
    keywords,
    // Metadata merges shallowly — a page's `alternates` replaces the layout's
    // wholesale — so the feed link must be re-declared here to survive on every
    // page, not only the layout's own routes.
    alternates: {
      canonical: path,
      types: { 'application/feed+json': '/feed.json' },
    },
    // `max-*` let Google show full-size image previews + untruncated text
    // snippets in Search, Discover, and AI Overviews — pure upside for content.
    robots: {
      index: !noIndex,
      follow: !noFollow,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
    openGraph: {
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      url,
      siteName: SITE_NAME,
      locale,
      type,
      ...(isArticle && publishedTime ? { publishedTime } : {}),
      ...(isArticle && modifiedTime ? { modifiedTime } : {}),
      ...(isArticle && authors ? { authors: authors.slice() } : {}),
      images: ogImages,
    },
    twitter: {
      card: twitterCard,
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      images: ogImages.map((image) => image.url),
      site: siteHandle,
      creator: creatorHandle,
    },
  };
}
