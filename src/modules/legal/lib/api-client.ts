import { cacheLife, cacheTag } from 'next/cache';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import type { EntryResult } from '@/modules/cms/lib/map';
import { bardToBlocks, type PostBodyNode } from '@/modules/blog/lib/bard-to-blocks';
import { GET_LEGAL_PAGE_BY_SLUG_QUERY } from './queries';
import type { LegalPage, LegalSlug } from '../types';

interface LegalResponse {
  readonly slug: string;
  readonly title: string;
  readonly seo_title: string | null;
  readonly meta_description: string | null;
  readonly last_updated: string | null;
  // A set-less Bard field is exposed by Statamic GraphQL as a single HTML
  // string (not a node union), so we wrap it as one BardText node and reuse
  // the shared bardToBlocks HTML→Block[] adapter. The handle is `legal_body`
  // (not `body`) to avoid colliding with the blog's set-union `body` type.
  readonly legal_body: string | null;
}

function mapLegal(e: LegalResponse): LegalPage {
  const nodes: PostBodyNode[] = e.legal_body ? [{ __typename: 'BardText' as const, text: e.legal_body }] : [];
  return {
    slug: e.slug,
    title: e.title,
    seoTitle: e.seo_title ?? '',
    metaDescription: e.meta_description ?? '',
    lastUpdated: e.last_updated ?? '',
    blocks: bardToBlocks(nodes),
  };
}

export async function fetchLegalPage(slug: LegalSlug): Promise<LegalPage | null> {
  'use cache';
  cacheTag('legal');
  cacheTag(`legal:${slug}`);
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  const result = await executeGraphQLQuery<EntryResult<LegalResponse>>(GET_LEGAL_PAGE_BY_SLUG_QUERY, { slug });
  // A missing legal page is a legitimate 404 (caller renders notFound), not a
  // silent failure — a failed query already throws inside executeGraphQLQuery.
  return result.entry ? mapLegal(result.entry) : null;
}
