/**
 * Legal entry by slug. Body is a prose-only Bard field; Statamic exposes a
 * set-less Bard as a single HTML String, which the api-client wraps as one
 * BardText node for the shared bardToBlocks adapter.
 */
export const GET_LEGAL_PAGE_BY_SLUG_QUERY = /* GraphQL */ `
  query GetLegalPageBySlug($slug: String!) {
    entry(collection: "legal", slug: $slug) {
      ... on Entry_Legal_Legal {
        slug
        title
        seo_title
        meta_description
        last_updated
        legal_body
      }
    }
  }
`;
