export const GET_ALL_STATS_QUERY = /* GraphQL */ `
  query GetAllStats {
    entries(collection: "stats", limit: 20) {
      data {
        ... on Entry_Stats_Stat {
          id
          value
          suffix
          format { value }
          label
        }
      }
    }
  }
`;
