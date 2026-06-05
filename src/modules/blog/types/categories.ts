import type { CmsSeoOverrides } from '@/modules/seo/lib/cms-seo';

/**
 * Category — taxonomy term used to group blog posts.
 *
 * Mirrors a Statamic taxonomy term: a slug-keyed entity with a display name,
 * a short description, and a tagline used as the category hero subheading.
 * Categories are referenced from `BlogPost.categorySlug` (foreign key); the
 * fetcher layer joins them at read time so renderers never need to do
 * lookups inline.
 */
export interface Category {
  readonly slug: string;
  readonly name: string;
  readonly description: string;
  readonly tagline: string;
  /**
   * Per-entry SEO overrides from the category blueprint (seo_metadata + og_meta
   * + robots_indexing). All optional — blank means inherit code/global
   * defaults. Unlike course routes, category pages have no dynamic
   * `opengraph-image`, so a CMS `ogImage` here does take effect. Common fields
   * come from {@link CmsSeoOverrides}.
   */
  readonly seo?: CmsSeoOverrides & {
    readonly description?: string;
    readonly ogImage?: string;
    readonly ogImageAlt?: string;
    readonly ogImageWidth?: number;
    readonly ogImageHeight?: number;
  };
}
