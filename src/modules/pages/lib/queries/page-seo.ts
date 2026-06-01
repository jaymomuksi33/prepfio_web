/**
 * SEO-only `pages` entry (blueprint `page_seo`) for index/aggregate pages
 * (pricing, courses, blog) whose body is composed from other collections but
 * whose page metadata is CP-owned.
 */
export const GET_PAGE_SEO_QUERY = /* GraphQL */ `
  query GetPageSeo($slug: String!) {
    entry(collection: "pages", slug: $slug) {
      ... on Entry_Pages_PageSeo {
        seo_title
        meta_description
      }
    }
  }
`;
