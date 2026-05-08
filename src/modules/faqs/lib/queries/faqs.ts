export const GET_ALL_FAQS_QUERY = /* GraphQL */ `
  query GetAllFaqs {
    entries(collection: "faqs", limit: 50, sort: "order asc") {
      data {
        ... on Entry_Faqs_Faq {
          id
          question: title
          answer
        }
      }
    }
  }
`;
