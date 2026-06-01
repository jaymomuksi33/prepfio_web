/** Full field selection for the For Schools page entry (blueprint `for_schools`). */
const FOR_SCHOOLS_FRAGMENT = /* GraphQL */ `
  ... on Entry_Pages_ForSchools {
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
    fs_stats { value label }
    valueprops_eyebrow
    valueprops_headline
    valueprops_headline_accent
    fs_values { icon { value } title body }
    process_eyebrow
    process_headline
    process_headline_accent
    process_lead
    fs_steps { step title body }
    fs_trust { icon { value } tone { value } title body }
    contact_eyebrow
    contact_headline
    contact_headline_accent
    contact_body
    contact_email_label
    contact_email_href
    contact_secondary_label
    contact_secondary_href
    contact_footnote
  }
`;

export const GET_FOR_SCHOOLS_PAGE_QUERY = /* GraphQL */ `
  query GetForSchoolsPage {
    entry(collection: "pages", slug: "for-schools") { ${FOR_SCHOOLS_FRAGMENT} }
  }
`;
