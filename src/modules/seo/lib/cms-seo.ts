/**
 * Shared CMS → SEO field mapping. Every collection that imports the Statamic
 * `seo_metadata` / `og_meta` / `robots_indexing` / `structured_data` fieldsets
 * narrows the same raw select values, so the narrowers + the common override
 * shape live here once instead of being copied per module.
 */

/** Fields common to every entry's per-entry SEO override block. */
export interface CmsSeoOverrides {
  /** seo_title — overrides the entry title in <title>/OG. */
  readonly title?: string;
  /** og_title — OG/Twitter title override. Falls back to the title. */
  readonly ogTitle?: string;
  /** og_description — OG/Twitter description override. Falls back to the description. */
  readonly ogDescription?: string;
  /** og_type, narrowed to the values the metadata builder supports. */
  readonly ogType?: 'website' | 'article' | 'profile';
  /** robots_indexing === 'noindex'. */
  readonly noIndex?: boolean;
  /** robots_follow_links === 'nofollow'. */
  readonly noFollow?: boolean;
}

/** Narrow a Statamic select value to the OG types the metadata builder supports. */
export function toOgType(
  value: string | null | undefined,
): 'website' | 'article' | 'profile' | undefined {
  return value === 'website' || value === 'article' || value === 'profile' ? value : undefined;
}

/** Narrow a Statamic select value to the Article schema @types we allow. */
export function toArticleSchemaType(
  value: string | null | undefined,
): 'Article' | 'BlogPosting' | 'NewsArticle' | undefined {
  return value === 'Article' || value === 'BlogPosting' || value === 'NewsArticle'
    ? value
    : undefined;
}

/** Map the robots_indexing / robots_follow_links select values to metadata flags. */
export function robotsFlags(
  indexing: string | null | undefined,
  follow: string | null | undefined,
): { noIndex?: true; noFollow?: true } {
  return {
    ...(indexing === 'noindex' ? { noIndex: true } : {}),
    ...(follow === 'nofollow' ? { noFollow: true } : {}),
  };
}
