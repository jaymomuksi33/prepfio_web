/**
 * Site-wide SEO settings from the `seo` global. Per-entry SEO overrides live on
 * the entries themselves (e.g. post `og_*`, `robots_*`); this is the fallback
 * layer + the values that only make sense once (Twitter handles, locale).
 */
export const GET_SEO_GLOBALS_QUERY = /* GraphQL */ `
  query GetSeoGlobals {
    globalSet(handle: "seo") {
      ... on GlobalSet_Seo {
        seo_locale
        seo_keywords
        twitter_card_type { value }
        twitter_site_handle
        twitter_creator_handle
        organization_name
        organization_logo { url }
        organization_email
        organization_phone
        organization_address
        social_links { platform_url }
      }
    }
  }
`;
