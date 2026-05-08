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
          reading_minutes
          category
          cover_image: cover {
            url
          }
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
        reading_minutes
        category
        cover_image: cover {
          url
        }
        content
        author_name
        author_bio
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
