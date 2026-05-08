/**
 * Placeholder GraphQL query for the future Statamic `courses` collection.
 * The shape mirrors the Course interface in ../../types.
 *
 * When the Statamic backend exists and codegen runs, swap this `string`
 * for a `TypedDocumentNode` import from `@/generated`.
 */
export const GET_ALL_COURSES_QUERY = /* GraphQL */ `
  query GetAllCourses {
    entries(collection: "courses", limit: 50) {
      data {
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
  }
`;
