/** Full field selection for the Affiliates page entry (blueprint `affiliates`). */
const AFFILIATES_FRAGMENT = /* GraphQL */ `
  ... on Entry_Pages_Affiliates {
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
    af_perks { icon { value } label body }
    whofor_eyebrow
    whofor_headline
    whofor_headline_accent
    af_personas { icon { value } title body }
    how_eyebrow
    how_headline
    how_headline_accent
    af_steps { step title body }
    fairprint_heading
    af_fair { bold body }
    final_headline
    final_headline_accent
    final_body
    final_email_label
    final_email_href
    final_secondary_label
    final_secondary_href
  }
`;

export const GET_AFFILIATES_PAGE_QUERY = /* GraphQL */ `
  query GetAffiliatesPage {
    entry(collection: "pages", slug: "affiliates") { ${AFFILIATES_FRAGMENT} }
  }
`;
