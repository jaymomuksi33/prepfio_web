export const GET_ALL_TESTIMONIALS_QUERY = /* GraphQL */ `
  query GetAllTestimonials {
    entries(collection: "testimonials", limit: 50) {
      data {
        ... on Entry_Testimonials_Testimonial {
          slug
          name
          role
          exam
          quote
          score
          initial
          photo
        }
      }
    }
  }
`;
