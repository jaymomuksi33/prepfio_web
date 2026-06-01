export const GET_ALL_FAQS_QUERY = /* GraphQL */ `
  query GetAllFaqs {
    entries(collection: "faqs", limit: 100) {
      data {
        ... on Entry_Faqs_Faq {
          slug
          question
          answer(format: "markdown")
        }
      }
    }
  }
`;
