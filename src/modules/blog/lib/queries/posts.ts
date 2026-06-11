/** Card-level fields for listing surfaces. */
const POST_CARD = /* GraphQL */ `
  ... on Entry_Posts_Post {
    slug
    title
    excerpt
    date
    reading_minutes
    featured
    cover_image
    category { slug }
    author { slug }
  }
`;

/**
 * Full post body — BardText prose runs + every banner/pullquote set.
 * Fields whose nullability differs across set types (text, credentials,
 * subline, steps) are aliased per-set so graphql-php's overlapping-field
 * merge rule doesn't reject the selection.
 */
const POST_BODY = /* GraphQL */ `
  body {
    __typename
    ... on BardText { text }
    ... on Set_Body_Pullquote { pull_text: text attribution }
    ... on Set_Body_Offer { eyebrow headline italic_accent body cta_label cta_href }
    ... on Set_Body_Quote { quote name q_credentials: credentials exam_score avatar_initials cta_label cta_href }
    ... on Set_Body_Stat { eyebrow value label caption cta_label cta_href }
    ... on Set_Body_Checklist { eyebrow title items cta_label cta_href }
    ... on Set_Body_Diagnostic { badge headline italic_accent bullets disclaimer cta_label cta_href }
    ... on Set_Body_Comparison { title us_label us_items them_label them_items cta_label cta_href }
    ... on Set_Body_CohortUrgency { headline cu_subline: subline cohorts { start_date label status { value } } cta_label cta_href }
    ... on Set_Body_Roadmap { title rm_subline: subline rm_steps: steps { week label note } cta_label cta_href }
    ... on Set_Body_Video { eyebrow title subject duration cta_href thumbnail_src }
    ... on Set_Body_Newsletter { eyebrow headline italic_accent value_props submit_label }
    ... on Set_Body_PassGuarantee { headline italic_accent body proof_points cta_label cta_href }
    ... on Set_Body_ClinicalCase { eyebrow case_title stem options correct_index rationale cta_label cta_href }
    ... on Set_Body_DrugCard { drug drug_class mechanism key_teaching watch_for cta_label cta_href }
    ... on Set_Body_LabPanel { title lp_subline: subline rows { label normal critical } cta_label cta_href }
    ... on Set_Body_PriorityFramework { title pf_subline: subline levels { label note } cta_label cta_href }
    ... on Set_Body_CatBand { title cb_subline: subline current_band passing_line marker_caption cta_label cta_href }
    ... on Set_Body_PriceTier { headline pt_subline: subline tiers { name price tagline features highlight } cta_label cta_href }
    ... on Set_Body_ExamCountdown { headline italic_accent days_out exam_label exam_date body cta_label cta_href }
    ... on Set_Body_RetakerSupport { eyebrow headline italic_accent body rs_steps: steps cta_label cta_href }
    ... on Set_Body_InstructorSpotlight { eyebrow name is_credentials: credentials role specialty quote cta_label cta_href author { slug } }
  }
`;

export const GET_ALL_POSTS_QUERY = /* GraphQL */ `
  query GetAllPosts {
    entries(collection: "posts", limit: 200, sort: "date desc") {
      data { ${POST_CARD} }
    }
  }
`;

/**
 * Laravel/Statamic pagination metadata selected alongside `data`. `last_page`
 * drives the pager's page count; `total` backs the "{n} posts" labels.
 */
const PAGE_META = /* GraphQL */ `
  total
  current_page
  per_page
  last_page
  has_more_pages
`;

/**
 * One page of the main blog feed, newest first, EXCLUDING featured posts
 * (`filter: { featured: false }`) — those surface in the page-1 masthead, so
 * keeping them out of the grid avoids duplication. Every post stores `featured`
 * explicitly (true/false, never absent), so the filter matches reliably.
 */
export const GET_PAGINATED_POSTS_QUERY = /* GraphQL */ `
  query GetPaginatedPosts($limit: Int!, $page: Int!) {
    entries(collection: "posts", filter: { featured: false }, limit: $limit, page: $page, sort: "date desc") {
      data { ${POST_CARD} }
      ${PAGE_META}
    }
  }
`;

/** One page of a category archive, newest first. Filters by category slug. */
export const GET_PAGINATED_POSTS_BY_CATEGORY_QUERY = /* GraphQL */ `
  query GetPaginatedPostsByCategory($category: String!, $limit: Int!, $page: Int!) {
    entries(collection: "posts", filter: { category: $category }, limit: $limit, page: $page, sort: "date desc") {
      data { ${POST_CARD} }
      ${PAGE_META}
    }
  }
`;

/**
 * One page of an author archive, newest first. Filters by the author's entry
 * id — posts store the author relation as an id, not a slug.
 */
export const GET_PAGINATED_POSTS_BY_AUTHOR_QUERY = /* GraphQL */ `
  query GetPaginatedPostsByAuthor($author: String!, $limit: Int!, $page: Int!) {
    entries(collection: "posts", filter: { author: $author }, limit: $limit, page: $page, sort: "date desc") {
      data { ${POST_CARD} }
      ${PAGE_META}
    }
  }
`;

export const GET_POST_BY_SLUG_QUERY = /* GraphQL */ `
  query GetPostBySlug($slug: String!) {
    entry(collection: "posts", slug: $slug) {
      ... on Entry_Posts_Post {
        slug
        title
        excerpt
        date
        reading_minutes
        featured
        cover_image
        category { slug }
        author { slug }
        seo_title
        meta_description
        og_title
        og_description
        og_image { url width height }
        og_image_alt
        og_type { value }
        last_modified
        robots_indexing { value }
        robots_follow_links { value }
        enable_structured_data
        schema_type { value }
        reviewers { reviewed_at reviewer { slug } }
        ${POST_BODY}
      }
    }
  }
`;

export const GET_ALL_POST_SLUGS_QUERY = /* GraphQL */ `
  query GetAllPostSlugs {
    entries(collection: "posts", limit: 1000) {
      data { ... on Entry_Posts_Post { slug } }
    }
  }
`;

export const GET_ALL_CATEGORIES_QUERY = /* GraphQL */ `
  query GetAllCategories {
    terms(taxonomy: "categories", limit: 100) {
      data {
        ... on Term_Categories_Category {
          slug
          title
          tagline
          description
          seo_title
          meta_description
          og_title
          og_description
          og_image { url width height }
          og_image_alt
          og_type { value }
          robots_indexing { value }
          robots_follow_links { value }
        }
      }
    }
  }
`;

export const GET_ALL_AUTHORS_QUERY = /* GraphQL */ `
  query GetAllAuthors {
    entries(collection: "authors", limit: 100) {
      data {
        ... on Entry_Authors_Author {
          id
          slug
          name: title
          credentials
          role
          bio(format: "markdown")
          avatar_src
          linkedin_url
          stats { label value }
        }
      }
    }
  }
`;

export const GET_ALL_REVIEWERS_QUERY = /* GraphQL */ `
  query GetAllReviewers {
    entries(collection: "reviewers", limit: 100) {
      data {
        ... on Entry_Reviewers_Reviewer {
          slug
          name: title
          credentials
          specialty
          role
          bio(format: "markdown")
        }
      }
    }
  }
`;
