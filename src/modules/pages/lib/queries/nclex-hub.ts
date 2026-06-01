/** Field selection for the NCLEX hub entry (blueprint `nclex_hub`). */
const NCLEX_HUB_FRAGMENT = /* GraphQL */ `
  ... on Entry_Pages_NclexHub {
    seo_title
    meta_description
    hero_eyebrow
    hero_h
    hero_h_accent
    hero_lead
    hero_cta_caption
    hero_rating_value
    hero_rating_caption
    hero_stats { value label emphasis }
    pf_events { name city outcome time }
    se_eyebrow
    se_headline
    se_subline
    se_cards {
      eyebrow title badge href image image_alt description cta_label
      card_stats { value label }
      bullets
    }
    fg_eyebrow
    fg_headline
    fg_headline_accent
    fg_subline
    fg_features { icon { value } headline description }
    ngn_eyebrow
    ngn_headline
    ngn_headline_accent
    ngn_headline_suffix
    ngn_subline
    wc_eyebrow
    wc_headline
    wc_headline_accent
    wc_headline_suffix
    wc_subline
    wc_benefits { icon { value } outcome explainer }
    hiw_eyebrow
    hiw_headline
    hiw_headline_accent
    hiw_headline_suffix
    hiw_subline
    hiw_steps { title description meta }
    tst_eyebrow
    tst_headline
    tst_headline_accent
    tst_headline_suffix
    tst_subline
    tst_items { name role outcome rating quote }
    cof_eyebrow
    cof_headline
    cof_headline_accent
    cof_lead
    cof_cards { exam total rows { value label } }
    faq { question answer }
    cta_eyebrow
    cta_headline
    cta_headline_accent
    cta_lead
    cta_footnote
    cta_rn_eyebrow
    cta_rn_title
    cta_rn_stats_suffix
    cta_pn_eyebrow
    cta_pn_title
    cta_pn_stats_suffix
  }
`;

export const GET_NCLEX_HUB_QUERY = /* GraphQL */ `
  query GetNclexHub {
    entry(collection: "pages", slug: "nclex-hub") { ${NCLEX_HUB_FRAGMENT} }
  }
`;
