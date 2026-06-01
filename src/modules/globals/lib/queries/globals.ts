export const GET_SITE_GLOBALS_QUERY = /* GraphQL */ `
  query GetSiteGlobals {
    globalSet(handle: "settings") {
      ... on GlobalSet_Settings {
        brand_name
        brand_mark
        brand_tagline
        brand_contact_email
        nav { label href }
        hero_eyebrow
        hero_headline
        hero_headline_accent
        hero_subheadline
        hero_primary_cta
        hero_secondary_cta
        hero_secondary_href
        hero_trust { icon text }
        footer_description
        footer_legal
        footer_columns {
          ... on Set_FooterColumns_Column {
            title
            links { label href }
          }
        }
      }
    }
  }
`;
