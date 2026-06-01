/** Field selection for the Home overlay entry (blueprint `home`). */
const HOME_FRAGMENT = /* GraphQL */ `
  ... on Entry_Pages_Home {
    seo_title
    meta_description
    hero_eyebrow
    hero_headline
    hero_headline_accent
    hero_subheadline
    hero_primary_cta
    hero_secondary_cta
    hero_secondary_href
    hm_sections { key { value } enabled }
  }
`;

export const GET_HOME_CONFIG_QUERY = /* GraphQL */ `
  query GetHomeConfig {
    entry(collection: "pages", slug: "home") { ${HOME_FRAGMENT} }
  }
`;
