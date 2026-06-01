/** Full field selection for the About page entry (blueprint `about`). */
const ABOUT_FRAGMENT = /* GraphQL */ `
  ... on Entry_Pages_About {
    seo_title
    meta_description
    hero_eyebrow
    hero_h1_pre
    hero_h1_accent
    hero_h1_post
    hero_lead
    hero_primary_label
    hero_secondary_label
    hero_secondary_href
    hero_image
    hero_stat_value
    hero_stat_label
    hero_quote_text
    ab_hero_micro { tone { value } text }
    trust_rating
    trust_rating_label
    trust_review_count
    ab_trust_props
    press_eyebrow
    press_subline
    ab_press_logos { name style { value } }
    story_eyebrow
    story_headline
    story_headline_accent
    ab_story_acts { year month title body }
    programs_eyebrow
    programs_headline
    programs_headline_accent
    programs_body
    programs_cta_label
    programs_cta_href
    ab_families {
      family_id
      eyebrow
      name
      body
      hub_href
      photo
      icon { value }
      ab_products { href name stat blurb }
    }
    letter_portrait
    letter_caption
    letter_stamp
    letter_eyebrow
    letter_headline
    letter_headline_accent
    ab_letter_paras
    letter_signature_names
    letter_signature_credentials
    letter_location_date
    video_eyebrow
    video_headline
    video_headline_accent
    video_lead
    video_poster
    video_duration
    video_chapters
    methodology_eyebrow
    methodology_headline
    methodology_headline_accent
    methodology_lead
    ab_pipeline { icon { value } step title body }
    principles_eyebrow
    principles_headline
    principles_headline_accent
    ab_principles { icon { value } title body }
    team_eyebrow
    team_headline
    team_headline_accent
    team_lead
    ab_team { photo role creds }
    receipts_eyebrow
    receipts_headline
    receipts_headline_accent
    ab_receipts { value label note }
    receipts_footnote
    guarantee_eyebrow
    guarantee_headline
    guarantee_headline_accent
    guarantee_seal_text
    ab_guarantee_bullets
    guarantee_footnote
    testimonials_eyebrow
    testimonials_headline
    testimonials_headline_accent
    faq_eyebrow
    faq_headline
    faq_headline_accent
    faq_aside_note
    faq_contact_email
    ab_faq { q a }
    finalcta_image
    finalcta_eyebrow
    finalcta_headline
    finalcta_headline_accent
    finalcta_lead
    finalcta_primary_label
    finalcta_secondary_label
    finalcta_secondary_href
    finalcta_tertiary_label
    finalcta_tertiary_href
  }
`;

export const GET_ABOUT_PAGE_QUERY = /* GraphQL */ `
  query GetAboutPage {
    entry(collection: "pages", slug: "about") { ${ABOUT_FRAGMENT} }
  }
`;
