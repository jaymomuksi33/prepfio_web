export const GET_PROBLEM_SECTION_QUERY = /* GraphQL */ `
  query GetProblemSection {
    entry(collection: "sections", slug: "problem") {
      ... on Entry_Sections_Problem {
        eyebrow headline headline_accent lead
        ps_pain_points { label body }
        image fail_value fail_label retake_value retake_label wait_value wait_label
      }
    }
  }
`;

export const GET_STEPS_SECTION_QUERY = /* GraphQL */ `
  query GetStepsSection {
    entry(collection: "sections", slug: "steps") {
      ... on Entry_Sections_Steps {
        eyebrow headline headline_accent
        st_steps { n title body }
        cta_label cta_note
      }
    }
  }
`;

export const GET_OUTCOMES_SECTION_QUERY = /* GraphQL */ `
  query GetOutcomesSection {
    entry(collection: "sections", slug: "outcomes") {
      ... on Entry_Sections_Outcomes {
        eyebrow headline headline_accent lead
        oc_items { icon { value } stat stat_label headline body }
      }
    }
  }
`;

export const GET_WHY_CHOOSE_SECTION_QUERY = /* GraphQL */ `
  query GetWhyChooseSection {
    entry(collection: "sections", slug: "why-choose") {
      ... on Entry_Sections_WhyChoose {
        eyebrow headline headline_accent lead
        wc_rows { label others { value } }
        footnote
      }
    }
  }
`;

export const GET_FINAL_CTA_SECTION_QUERY = /* GraphQL */ `
  query GetFinalCtaSection {
    entry(collection: "sections", slug: "final-cta") {
      ... on Entry_Sections_FinalCta {
        eyebrow headline headline_accent lead
        fc_trust_bullets { icon { value } label }
        primary_label secondary_label secondary_href
        quote_text quote_name quote_outcome
        image stat1_label stat1_value stat2_label stat2_value
      }
    }
  }
`;

export const GET_CREDENTIAL_STRIP_SECTION_QUERY = /* GraphQL */ `
  query GetCredentialStripSection {
    entry(collection: "sections", slug: "credential-strip") {
      ... on Entry_Sections_CredentialStrip {
        rating rating_label review_count
        cs_platforms
        cs_live_events { name city exam score time }
        schools_label
        cs_schools { name sub }
      }
    }
  }
`;

export const GET_PASS_PREDICTION_SECTION_QUERY = /* GraphQL */ `
  query GetPassPredictionSection {
    entry(collection: "sections", slug: "pass-prediction") {
      ... on Entry_Sections_PassPrediction {
        eyebrow headline headline_accent lead
        pp_bullets
        widget_title widget_meta widget_score widget_band_caption focus_label
        pp_focus { label value }
      }
    }
  }
`;

export const GET_NGN_DEMO_SECTION_QUERY = /* GraphQL */ `
  query GetNgnDemoSection {
    entry(collection: "sections", slug: "ngn-demo") {
      ... on Entry_Sections_NgnDemo {
        eyebrow headline headline_accent headline_suffix subline
        ngn_cards {
          layout { value }
          item_type_label bank_count category stem rationale
          bowtie_condition
          options { text correct }
          cloze_sentence cloze_blanks cloze_chips
          matrix_columns
          matrix_rows { label correct_column }
          trend_series { time value flag }
          highlight_text
          cluster_steps { label outcome }
        }
      }
    }
  }
`;
