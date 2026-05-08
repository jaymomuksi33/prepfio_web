/**
 * Placeholder GraphQL query for fetching a single course entry by slug.
 * Real Statamic blueprint will likely expose every nested field via the
 * `... on Entry_Courses_Course { ... }` fragment.
 */
export const GET_COURSE_BY_SLUG_QUERY = /* GraphQL */ `
  query GetCourseBySlug($slug: String!) {
    entry(collection: "courses", slug: $slug) {
      ... on Entry_Courses_Course {
        id
        slug
        parent_slug
        title
        meta_description
        color
      }
    }
  }
`;
