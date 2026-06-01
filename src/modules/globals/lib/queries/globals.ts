export const GET_SITE_GLOBALS_QUERY = /* GraphQL */ `
  query GetSiteGlobals {
    globalSet(handle: "settings") {
      ... on GlobalSet_Settings {
        brand_name
        brand_mark
        brand_tagline
        brand_contact_email
        nav { label href }
        course_menu {
          ... on Set_CourseMenu_Group {
            label
            icon { value }
            hub_href
            links { label href meta }
          }
        }
        featured_eyebrow
        featured_href
        featured_title
        featured_title_accent
        featured_description
        featured_cta_label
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
        footer_social { platform { value } href }
        gtm_id
        ga4_id
        meta_pixel_id
      }
    }
  }
`;
