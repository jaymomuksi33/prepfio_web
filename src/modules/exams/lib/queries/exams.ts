/**
 * Placeholder GraphQL query for the future Statamic `exams` collection.
 * The shape is what we expect the blueprint to expose:
 *   - id, slug, code, title, meta, mockup, color, features
 *
 * When the Statamic backend exists, this query string is passed to
 * executeGraphQLQuery like every other collection query.
 */
export const GET_ALL_EXAMS_QUERY = /* GraphQL */ `
  query GetAllExams {
    entries(collection: "exams", limit: 50) {
      data {
        ... on Entry_Exams_Exam {
          id
          slug
          code
          title
          meta
          mockup { value }
          color { value }
          features
        }
      }
    }
  }
`;
