import { cacheLife, cacheTag } from 'next/cache';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';
import { parseProof, type MarketingProof } from './proof';

const QUERY = /* GraphQL */ `
  query GetMarketingProof {
    globalSet(handle: "marketing") {
      ... on GlobalSet_Marketing {
        students_served
        student_rating
        pass_rate
        pass_guarantee
        reviews { name exam { value label } stars quote }
      }
    }
  }
`;

export async function fetchMarketingProof(): Promise<MarketingProof> {
  'use cache';
  cacheTag('globals');

  // Caught here: a CMS without the global yet must not fail the page.
  try {
    const data: unknown = await executeGraphQLQuery<unknown>(QUERY);
    cacheLife({ revalidate: CACHE_DURATION_CONTENT });

    return parseProof(data);
  } catch (error) {
    console.warn(`[proof] CMS unavailable: ${error instanceof Error ? error.message : String(error)}`);
    cacheLife({ revalidate: 60 });

    return parseProof(null);
  }
}
