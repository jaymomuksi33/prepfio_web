export const GET_ALL_FEATURES_QUERY = /* GraphQL */ `
  query GetAllFeatures {
    entries(collection: "features", limit: 50) {
      data {
        ... on Entry_Features_Feature {
          id
          icon { value }
          title
          body
        }
      }
    }
  }
`;
