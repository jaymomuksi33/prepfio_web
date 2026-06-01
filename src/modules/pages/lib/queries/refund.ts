/** Full field selection for the Refund page entry (blueprint `refund`). */
const REFUND_FRAGMENT = /* GraphQL */ `
  ... on Entry_Pages_Refund {
    seo_title
    meta_description
    hero_eyebrow
    hero_h1
    hero_h1_accent
    hero_lead
    hero_primary_label
    hero_primary_href
    hero_secondary_label
    hero_secondary_href
    hero_trust_line
    how_eyebrow
    how_headline
    how_headline_accent
    how_steps { icon { value } title body }
    fineprint_eyebrow
    fineprint_headline
    fineprint_headline_accent
    fineprint_lead
    covered
    not_covered
    guarantee_eyebrow
    guarantee_headline
    guarantee_headline_accent
    guarantee_body
    guarantee_cta_1_label
    guarantee_cta_1_href
    guarantee_cta_2_label
    guarantee_cta_2_href
    final_headline
    final_headline_accent
    final_body
    final_signup_label
    final_email_label
    final_email_href
  }
`;

export const GET_REFUND_PAGE_QUERY = /* GraphQL */ `
  query GetRefundPage {
    entry(collection: "pages", slug: "refund") { ${REFUND_FRAGMENT} }
  }
`;
