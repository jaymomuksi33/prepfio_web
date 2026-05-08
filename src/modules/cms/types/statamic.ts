/**
 * Shared Statamic shapes — used by every content-type module so that
 * mock fetchers and live fetchers return identical structures.
 */

export interface StatamicAsset {
  readonly url: string;
  readonly path: string;
  readonly width: number | null;
  readonly height: number | null;
  readonly alt: string | null;
}

export interface StatamicSeo {
  readonly seoTitle: string | null;
  readonly metaDescription: string | null;
  readonly canonical: string | null;
  readonly ogImage: StatamicAsset | null;
}

export type StatamicEntry<T> = T & {
  readonly id: string;
  readonly slug: string;
};
