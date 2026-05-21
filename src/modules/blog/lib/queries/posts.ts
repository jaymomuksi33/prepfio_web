/**
 * GraphQL query strings for the Statamic backend.
 *
 * These are stubs for future use — `IS_CMS_MOCK` is `true` until
 * `STATAMIC_API_TOKEN` is set, at which point `api-client.ts` flips to
 * calling these queries via `executeGraphQLQuery`.
 *
 * The shape mirrors the Bard JSON model:
 *   - `category` and `author` are resolved relationships returning slugs.
 *   - `body` is a Bard field returning an array of typed blocks; the
 *     `bardToBlocks` adapter (to be written) translates it to `Block[]`.
 *   - `cover_image` is an asset field returning the public URL.
 */

export const GET_ALL_POSTS_QUERY = /* GraphQL */ `
  query GetAllPosts($limit: Int = 50, $page: Int = 1) {
    entries(collection: "posts", limit: $limit, page: $page, sort: "published_at desc") {
      data {
        ... on Entry_Posts_Post {
          id
          slug
          title
          excerpt
          published_at
          category {
            slug
          }
          author {
            slug
          }
          cover_image: cover {
            url
          }
          featured
        }
      }
      total
      current_page
      per_page
      has_more_pages
    }
  }
`;

export const GET_POST_BY_SLUG_QUERY = /* GraphQL */ `
  query GetPostBySlug($slug: String!) {
    entry(collection: "posts", slug: $slug) {
      ... on Entry_Posts_Post {
        id
        slug
        title
        excerpt
        published_at
        category {
          slug
        }
        author {
          slug
        }
        cover_image: cover {
          url
        }
        featured
        body
        seo_description
        seo_og_image: og_image {
          url
        }
      }
    }
  }
`;

export const GET_ALL_POST_SLUGS_QUERY = /* GraphQL */ `
  query GetAllPostSlugs {
    entries(collection: "posts", limit: 1000) {
      data {
        ... on Entry_Posts_Post {
          slug
        }
      }
    }
  }
`;

export const GET_ALL_CATEGORIES_QUERY = /* GraphQL */ `
  query GetAllCategories {
    terms(taxonomy: "categories") {
      data {
        ... on Term_Categories {
          slug
          title
          description
          tagline
        }
      }
    }
  }
`;

export const GET_ALL_AUTHORS_QUERY = /* GraphQL */ `
  query GetAllAuthors {
    entries(collection: "authors", limit: 100) {
      data {
        ... on Entry_Authors_Author {
          slug
          name
          credentials
          role
          bio
          avatar {
            url
          }
        }
      }
    }
  }
`;
