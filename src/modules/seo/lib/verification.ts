import { cacheLife, cacheTag } from 'next/cache';
import type { Metadata } from 'next';
import * as z from 'zod';
import { executeGraphQLQuery } from '@/modules/cms/lib/graphql-client';
import { CACHE_DURATION_CONTENT } from '@/modules/core/lib/cache';

// Asked for on its own: a CMS that does not have these fields yet must not cost the site its other SEO settings.
const QUERY = /* GraphQL */ `
  query GetSiteVerification {
    globalSet(handle: "seo") {
      ... on GlobalSet_Seo {
        google_site_verification
        bing_site_verification
        facebook_domain_verification
      }
    }
  }
`;

/** A code as the services issue them; anything else, such as a whole pasted tag, is not published. */
const code = z
  .string()
  .regex(/^[A-Za-z0-9_=-]+$/)
  .optional()
  .catch(undefined);

const ResponseSchema = z.object({
  globalSet: z
    .object({ google_site_verification: code, bing_site_verification: code, facebook_domain_verification: code })
    .nullable(),
});

/** The ownership codes for Google, Bing and Facebook, as page metadata. */
export async function fetchSiteVerification(): Promise<NonNullable<Metadata['verification']>> {
  'use cache';
  cacheTag('globals');
  cacheLife({ revalidate: CACHE_DURATION_CONTENT });

  let codes: z.infer<typeof ResponseSchema>['globalSet'] = null;
  try {
    codes = ResponseSchema.parse(await executeGraphQLQuery(QUERY)).globalSet;
  } catch (error) {
    console.warn(`[seo] verification codes unavailable: ${error instanceof Error ? error.message : String(error)}`);
  }

  const other: Record<string, string> = {};
  if (codes?.bing_site_verification) other['msvalidate.01'] = codes.bing_site_verification;
  if (codes?.facebook_domain_verification) other['facebook-domain-verification'] = codes.facebook_domain_verification;

  return { google: codes?.google_site_verification, other };
}
