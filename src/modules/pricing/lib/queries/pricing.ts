export const GET_ALL_PRICING_PLANS_QUERY = /* GraphQL */ `
  query GetAllPricingPlans {
    entries(collection: "pricing_plans", limit: 50) {
      data {
        ... on Entry_PricingPlans_Plan {
          id
          term
          name: title
          price
          description
          popular
          highlight
          features
        }
      }
    }
  }
`;
