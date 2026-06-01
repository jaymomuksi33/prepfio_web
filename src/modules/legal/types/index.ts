import type { Block } from '@/modules/blog/types/blocks';

/**
 * A legal / policy document edited as a single entry in the Statamic `legal`
 * collection. Body is authored as Bard rich text in the CP and rendered with
 * the shared blog `PostBody` block renderer.
 */
export interface LegalPage {
  readonly slug: string;
  readonly title: string;
  /** CP-owned SEO title + meta description (from the seo_metadata fieldset). */
  readonly seoTitle: string;
  readonly metaDescription: string;
  /** ISO date string of the last revision, or '' if unset. */
  readonly lastUpdated: string;
  readonly blocks: readonly Block[];
}

/** The legal documents that exist as flat routes + footer links. */
export type LegalSlug = 'privacy' | 'terms' | 'cookie-policy' | 'accessibility';
