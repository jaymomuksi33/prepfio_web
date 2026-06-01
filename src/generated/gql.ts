/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  query GetAllExams {\n    entries(collection: \"exams\", limit: 50) {\n      data {\n        ... on Entry_Exams_Exam {\n          id\n          slug\n          code\n          title\n          meta\n          mockup { value }\n          color { value }\n          features\n        }\n      }\n    }\n  }\n": typeof types.GetAllExamsDocument,
    "\n  query GetAllFaqs {\n    entries(collection: \"faqs\", limit: 100) {\n      data {\n        ... on Entry_Faqs_Faq {\n          slug\n          question\n          answer(format: \"markdown\")\n        }\n      }\n    }\n  }\n": typeof types.GetAllFaqsDocument,
    "\n  query GetAllFeatures {\n    entries(collection: \"features\", limit: 50) {\n      data {\n        ... on Entry_Features_Feature {\n          id\n          icon { value }\n          title\n          body\n        }\n      }\n    }\n  }\n": typeof types.GetAllFeaturesDocument,
    "\n  query GetSiteGlobals {\n    globalSet(handle: \"settings\") {\n      ... on GlobalSet_Settings {\n        brand_name\n        brand_mark\n        brand_tagline\n        brand_contact_email\n        nav { label href }\n        hero_eyebrow\n        hero_headline\n        hero_headline_accent\n        hero_subheadline\n        hero_primary_cta\n        hero_secondary_cta\n        hero_secondary_href\n        hero_trust { icon text }\n        footer_description\n        footer_legal\n        footer_columns {\n          ... on Set_FooterColumns_Column {\n            title\n            links { label href }\n          }\n        }\n      }\n    }\n  }\n": typeof types.GetSiteGlobalsDocument,
    "\n  query GetLegalPageBySlug($slug: String!) {\n    entry(collection: \"legal\", slug: $slug) {\n      ... on Entry_Legal_Legal {\n        slug\n        title\n        seo_title\n        meta_description\n        last_updated\n        legal_body\n      }\n    }\n  }\n": typeof types.GetLegalPageBySlugDocument,
    "\n  query GetPageSeo($slug: String!) {\n    entry(collection: \"pages\", slug: $slug) {\n      ... on Entry_Pages_PageSeo {\n        seo_title\n        meta_description\n      }\n    }\n  }\n": typeof types.GetPageSeoDocument,
    "\n  query GetProblemSection {\n    entry(collection: \"sections\", slug: \"problem\") {\n      ... on Entry_Sections_Problem {\n        eyebrow headline headline_accent lead\n        ps_pain_points { label body }\n        image fail_value fail_label retake_value retake_label wait_value wait_label\n      }\n    }\n  }\n": typeof types.GetProblemSectionDocument,
    "\n  query GetStepsSection {\n    entry(collection: \"sections\", slug: \"steps\") {\n      ... on Entry_Sections_Steps {\n        eyebrow headline headline_accent\n        st_steps { n title body }\n        cta_label cta_note\n      }\n    }\n  }\n": typeof types.GetStepsSectionDocument,
    "\n  query GetOutcomesSection {\n    entry(collection: \"sections\", slug: \"outcomes\") {\n      ... on Entry_Sections_Outcomes {\n        eyebrow headline headline_accent lead\n        oc_items { icon { value } stat stat_label headline body }\n      }\n    }\n  }\n": typeof types.GetOutcomesSectionDocument,
    "\n  query GetWhyChooseSection {\n    entry(collection: \"sections\", slug: \"why-choose\") {\n      ... on Entry_Sections_WhyChoose {\n        eyebrow headline headline_accent lead\n        wc_rows { label others { value } }\n        footnote\n      }\n    }\n  }\n": typeof types.GetWhyChooseSectionDocument,
    "\n  query GetFinalCtaSection {\n    entry(collection: \"sections\", slug: \"final-cta\") {\n      ... on Entry_Sections_FinalCta {\n        eyebrow headline headline_accent lead\n        fc_trust_bullets { icon { value } label }\n        primary_label secondary_label secondary_href\n        quote_text quote_name quote_outcome\n        image stat1_label stat1_value stat2_label stat2_value\n      }\n    }\n  }\n": typeof types.GetFinalCtaSectionDocument,
    "\n  query GetCredentialStripSection {\n    entry(collection: \"sections\", slug: \"credential-strip\") {\n      ... on Entry_Sections_CredentialStrip {\n        rating rating_label review_count\n        cs_platforms\n        cs_live_events { name city exam score time }\n        schools_label\n        cs_schools { name sub }\n      }\n    }\n  }\n": typeof types.GetCredentialStripSectionDocument,
    "\n  query GetPassPredictionSection {\n    entry(collection: \"sections\", slug: \"pass-prediction\") {\n      ... on Entry_Sections_PassPrediction {\n        eyebrow headline headline_accent lead\n        pp_bullets\n        widget_title widget_meta widget_score widget_band_caption focus_label\n        pp_focus { label value }\n      }\n    }\n  }\n": typeof types.GetPassPredictionSectionDocument,
    "\n  query GetNgnDemoSection {\n    entry(collection: \"sections\", slug: \"ngn-demo\") {\n      ... on Entry_Sections_NgnDemo {\n        eyebrow headline headline_accent headline_suffix subline\n        ngn_cards {\n          layout { value }\n          item_type_label bank_count category stem rationale\n          bowtie_condition\n          options { text correct }\n          cloze_sentence cloze_blanks cloze_chips\n          matrix_columns\n          matrix_rows { label correct_column }\n          trend_series { time value flag }\n          highlight_text\n          cluster_steps { label outcome }\n        }\n      }\n    }\n  }\n": typeof types.GetNgnDemoSectionDocument,
    "\n  query GetAllStats {\n    entries(collection: \"stats\", limit: 20) {\n      data {\n        ... on Entry_Stats_Stat {\n          id\n          value\n          suffix\n          format { value }\n          label\n        }\n      }\n    }\n  }\n": typeof types.GetAllStatsDocument,
    "\n  query GetAllTestimonials {\n    entries(collection: \"testimonials\", limit: 50) {\n      data {\n        ... on Entry_Testimonials_Testimonial {\n          slug\n          name\n          role\n          exam\n          quote\n          score\n          initial\n          photo\n        }\n      }\n    }\n  }\n": typeof types.GetAllTestimonialsDocument,
};
const documents: Documents = {
    "\n  query GetAllExams {\n    entries(collection: \"exams\", limit: 50) {\n      data {\n        ... on Entry_Exams_Exam {\n          id\n          slug\n          code\n          title\n          meta\n          mockup { value }\n          color { value }\n          features\n        }\n      }\n    }\n  }\n": types.GetAllExamsDocument,
    "\n  query GetAllFaqs {\n    entries(collection: \"faqs\", limit: 100) {\n      data {\n        ... on Entry_Faqs_Faq {\n          slug\n          question\n          answer(format: \"markdown\")\n        }\n      }\n    }\n  }\n": types.GetAllFaqsDocument,
    "\n  query GetAllFeatures {\n    entries(collection: \"features\", limit: 50) {\n      data {\n        ... on Entry_Features_Feature {\n          id\n          icon { value }\n          title\n          body\n        }\n      }\n    }\n  }\n": types.GetAllFeaturesDocument,
    "\n  query GetSiteGlobals {\n    globalSet(handle: \"settings\") {\n      ... on GlobalSet_Settings {\n        brand_name\n        brand_mark\n        brand_tagline\n        brand_contact_email\n        nav { label href }\n        hero_eyebrow\n        hero_headline\n        hero_headline_accent\n        hero_subheadline\n        hero_primary_cta\n        hero_secondary_cta\n        hero_secondary_href\n        hero_trust { icon text }\n        footer_description\n        footer_legal\n        footer_columns {\n          ... on Set_FooterColumns_Column {\n            title\n            links { label href }\n          }\n        }\n      }\n    }\n  }\n": types.GetSiteGlobalsDocument,
    "\n  query GetLegalPageBySlug($slug: String!) {\n    entry(collection: \"legal\", slug: $slug) {\n      ... on Entry_Legal_Legal {\n        slug\n        title\n        seo_title\n        meta_description\n        last_updated\n        legal_body\n      }\n    }\n  }\n": types.GetLegalPageBySlugDocument,
    "\n  query GetPageSeo($slug: String!) {\n    entry(collection: \"pages\", slug: $slug) {\n      ... on Entry_Pages_PageSeo {\n        seo_title\n        meta_description\n      }\n    }\n  }\n": types.GetPageSeoDocument,
    "\n  query GetProblemSection {\n    entry(collection: \"sections\", slug: \"problem\") {\n      ... on Entry_Sections_Problem {\n        eyebrow headline headline_accent lead\n        ps_pain_points { label body }\n        image fail_value fail_label retake_value retake_label wait_value wait_label\n      }\n    }\n  }\n": types.GetProblemSectionDocument,
    "\n  query GetStepsSection {\n    entry(collection: \"sections\", slug: \"steps\") {\n      ... on Entry_Sections_Steps {\n        eyebrow headline headline_accent\n        st_steps { n title body }\n        cta_label cta_note\n      }\n    }\n  }\n": types.GetStepsSectionDocument,
    "\n  query GetOutcomesSection {\n    entry(collection: \"sections\", slug: \"outcomes\") {\n      ... on Entry_Sections_Outcomes {\n        eyebrow headline headline_accent lead\n        oc_items { icon { value } stat stat_label headline body }\n      }\n    }\n  }\n": types.GetOutcomesSectionDocument,
    "\n  query GetWhyChooseSection {\n    entry(collection: \"sections\", slug: \"why-choose\") {\n      ... on Entry_Sections_WhyChoose {\n        eyebrow headline headline_accent lead\n        wc_rows { label others { value } }\n        footnote\n      }\n    }\n  }\n": types.GetWhyChooseSectionDocument,
    "\n  query GetFinalCtaSection {\n    entry(collection: \"sections\", slug: \"final-cta\") {\n      ... on Entry_Sections_FinalCta {\n        eyebrow headline headline_accent lead\n        fc_trust_bullets { icon { value } label }\n        primary_label secondary_label secondary_href\n        quote_text quote_name quote_outcome\n        image stat1_label stat1_value stat2_label stat2_value\n      }\n    }\n  }\n": types.GetFinalCtaSectionDocument,
    "\n  query GetCredentialStripSection {\n    entry(collection: \"sections\", slug: \"credential-strip\") {\n      ... on Entry_Sections_CredentialStrip {\n        rating rating_label review_count\n        cs_platforms\n        cs_live_events { name city exam score time }\n        schools_label\n        cs_schools { name sub }\n      }\n    }\n  }\n": types.GetCredentialStripSectionDocument,
    "\n  query GetPassPredictionSection {\n    entry(collection: \"sections\", slug: \"pass-prediction\") {\n      ... on Entry_Sections_PassPrediction {\n        eyebrow headline headline_accent lead\n        pp_bullets\n        widget_title widget_meta widget_score widget_band_caption focus_label\n        pp_focus { label value }\n      }\n    }\n  }\n": types.GetPassPredictionSectionDocument,
    "\n  query GetNgnDemoSection {\n    entry(collection: \"sections\", slug: \"ngn-demo\") {\n      ... on Entry_Sections_NgnDemo {\n        eyebrow headline headline_accent headline_suffix subline\n        ngn_cards {\n          layout { value }\n          item_type_label bank_count category stem rationale\n          bowtie_condition\n          options { text correct }\n          cloze_sentence cloze_blanks cloze_chips\n          matrix_columns\n          matrix_rows { label correct_column }\n          trend_series { time value flag }\n          highlight_text\n          cluster_steps { label outcome }\n        }\n      }\n    }\n  }\n": types.GetNgnDemoSectionDocument,
    "\n  query GetAllStats {\n    entries(collection: \"stats\", limit: 20) {\n      data {\n        ... on Entry_Stats_Stat {\n          id\n          value\n          suffix\n          format { value }\n          label\n        }\n      }\n    }\n  }\n": types.GetAllStatsDocument,
    "\n  query GetAllTestimonials {\n    entries(collection: \"testimonials\", limit: 50) {\n      data {\n        ... on Entry_Testimonials_Testimonial {\n          slug\n          name\n          role\n          exam\n          quote\n          score\n          initial\n          photo\n        }\n      }\n    }\n  }\n": types.GetAllTestimonialsDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAllExams {\n    entries(collection: \"exams\", limit: 50) {\n      data {\n        ... on Entry_Exams_Exam {\n          id\n          slug\n          code\n          title\n          meta\n          mockup { value }\n          color { value }\n          features\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetAllExams {\n    entries(collection: \"exams\", limit: 50) {\n      data {\n        ... on Entry_Exams_Exam {\n          id\n          slug\n          code\n          title\n          meta\n          mockup { value }\n          color { value }\n          features\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAllFaqs {\n    entries(collection: \"faqs\", limit: 100) {\n      data {\n        ... on Entry_Faqs_Faq {\n          slug\n          question\n          answer(format: \"markdown\")\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetAllFaqs {\n    entries(collection: \"faqs\", limit: 100) {\n      data {\n        ... on Entry_Faqs_Faq {\n          slug\n          question\n          answer(format: \"markdown\")\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAllFeatures {\n    entries(collection: \"features\", limit: 50) {\n      data {\n        ... on Entry_Features_Feature {\n          id\n          icon { value }\n          title\n          body\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetAllFeatures {\n    entries(collection: \"features\", limit: 50) {\n      data {\n        ... on Entry_Features_Feature {\n          id\n          icon { value }\n          title\n          body\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetSiteGlobals {\n    globalSet(handle: \"settings\") {\n      ... on GlobalSet_Settings {\n        brand_name\n        brand_mark\n        brand_tagline\n        brand_contact_email\n        nav { label href }\n        hero_eyebrow\n        hero_headline\n        hero_headline_accent\n        hero_subheadline\n        hero_primary_cta\n        hero_secondary_cta\n        hero_secondary_href\n        hero_trust { icon text }\n        footer_description\n        footer_legal\n        footer_columns {\n          ... on Set_FooterColumns_Column {\n            title\n            links { label href }\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetSiteGlobals {\n    globalSet(handle: \"settings\") {\n      ... on GlobalSet_Settings {\n        brand_name\n        brand_mark\n        brand_tagline\n        brand_contact_email\n        nav { label href }\n        hero_eyebrow\n        hero_headline\n        hero_headline_accent\n        hero_subheadline\n        hero_primary_cta\n        hero_secondary_cta\n        hero_secondary_href\n        hero_trust { icon text }\n        footer_description\n        footer_legal\n        footer_columns {\n          ... on Set_FooterColumns_Column {\n            title\n            links { label href }\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetLegalPageBySlug($slug: String!) {\n    entry(collection: \"legal\", slug: $slug) {\n      ... on Entry_Legal_Legal {\n        slug\n        title\n        seo_title\n        meta_description\n        last_updated\n        legal_body\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetLegalPageBySlug($slug: String!) {\n    entry(collection: \"legal\", slug: $slug) {\n      ... on Entry_Legal_Legal {\n        slug\n        title\n        seo_title\n        meta_description\n        last_updated\n        legal_body\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetPageSeo($slug: String!) {\n    entry(collection: \"pages\", slug: $slug) {\n      ... on Entry_Pages_PageSeo {\n        seo_title\n        meta_description\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetPageSeo($slug: String!) {\n    entry(collection: \"pages\", slug: $slug) {\n      ... on Entry_Pages_PageSeo {\n        seo_title\n        meta_description\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetProblemSection {\n    entry(collection: \"sections\", slug: \"problem\") {\n      ... on Entry_Sections_Problem {\n        eyebrow headline headline_accent lead\n        ps_pain_points { label body }\n        image fail_value fail_label retake_value retake_label wait_value wait_label\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetProblemSection {\n    entry(collection: \"sections\", slug: \"problem\") {\n      ... on Entry_Sections_Problem {\n        eyebrow headline headline_accent lead\n        ps_pain_points { label body }\n        image fail_value fail_label retake_value retake_label wait_value wait_label\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetStepsSection {\n    entry(collection: \"sections\", slug: \"steps\") {\n      ... on Entry_Sections_Steps {\n        eyebrow headline headline_accent\n        st_steps { n title body }\n        cta_label cta_note\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetStepsSection {\n    entry(collection: \"sections\", slug: \"steps\") {\n      ... on Entry_Sections_Steps {\n        eyebrow headline headline_accent\n        st_steps { n title body }\n        cta_label cta_note\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetOutcomesSection {\n    entry(collection: \"sections\", slug: \"outcomes\") {\n      ... on Entry_Sections_Outcomes {\n        eyebrow headline headline_accent lead\n        oc_items { icon { value } stat stat_label headline body }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetOutcomesSection {\n    entry(collection: \"sections\", slug: \"outcomes\") {\n      ... on Entry_Sections_Outcomes {\n        eyebrow headline headline_accent lead\n        oc_items { icon { value } stat stat_label headline body }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetWhyChooseSection {\n    entry(collection: \"sections\", slug: \"why-choose\") {\n      ... on Entry_Sections_WhyChoose {\n        eyebrow headline headline_accent lead\n        wc_rows { label others { value } }\n        footnote\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetWhyChooseSection {\n    entry(collection: \"sections\", slug: \"why-choose\") {\n      ... on Entry_Sections_WhyChoose {\n        eyebrow headline headline_accent lead\n        wc_rows { label others { value } }\n        footnote\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetFinalCtaSection {\n    entry(collection: \"sections\", slug: \"final-cta\") {\n      ... on Entry_Sections_FinalCta {\n        eyebrow headline headline_accent lead\n        fc_trust_bullets { icon { value } label }\n        primary_label secondary_label secondary_href\n        quote_text quote_name quote_outcome\n        image stat1_label stat1_value stat2_label stat2_value\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetFinalCtaSection {\n    entry(collection: \"sections\", slug: \"final-cta\") {\n      ... on Entry_Sections_FinalCta {\n        eyebrow headline headline_accent lead\n        fc_trust_bullets { icon { value } label }\n        primary_label secondary_label secondary_href\n        quote_text quote_name quote_outcome\n        image stat1_label stat1_value stat2_label stat2_value\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCredentialStripSection {\n    entry(collection: \"sections\", slug: \"credential-strip\") {\n      ... on Entry_Sections_CredentialStrip {\n        rating rating_label review_count\n        cs_platforms\n        cs_live_events { name city exam score time }\n        schools_label\n        cs_schools { name sub }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCredentialStripSection {\n    entry(collection: \"sections\", slug: \"credential-strip\") {\n      ... on Entry_Sections_CredentialStrip {\n        rating rating_label review_count\n        cs_platforms\n        cs_live_events { name city exam score time }\n        schools_label\n        cs_schools { name sub }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetPassPredictionSection {\n    entry(collection: \"sections\", slug: \"pass-prediction\") {\n      ... on Entry_Sections_PassPrediction {\n        eyebrow headline headline_accent lead\n        pp_bullets\n        widget_title widget_meta widget_score widget_band_caption focus_label\n        pp_focus { label value }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetPassPredictionSection {\n    entry(collection: \"sections\", slug: \"pass-prediction\") {\n      ... on Entry_Sections_PassPrediction {\n        eyebrow headline headline_accent lead\n        pp_bullets\n        widget_title widget_meta widget_score widget_band_caption focus_label\n        pp_focus { label value }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetNgnDemoSection {\n    entry(collection: \"sections\", slug: \"ngn-demo\") {\n      ... on Entry_Sections_NgnDemo {\n        eyebrow headline headline_accent headline_suffix subline\n        ngn_cards {\n          layout { value }\n          item_type_label bank_count category stem rationale\n          bowtie_condition\n          options { text correct }\n          cloze_sentence cloze_blanks cloze_chips\n          matrix_columns\n          matrix_rows { label correct_column }\n          trend_series { time value flag }\n          highlight_text\n          cluster_steps { label outcome }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetNgnDemoSection {\n    entry(collection: \"sections\", slug: \"ngn-demo\") {\n      ... on Entry_Sections_NgnDemo {\n        eyebrow headline headline_accent headline_suffix subline\n        ngn_cards {\n          layout { value }\n          item_type_label bank_count category stem rationale\n          bowtie_condition\n          options { text correct }\n          cloze_sentence cloze_blanks cloze_chips\n          matrix_columns\n          matrix_rows { label correct_column }\n          trend_series { time value flag }\n          highlight_text\n          cluster_steps { label outcome }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAllStats {\n    entries(collection: \"stats\", limit: 20) {\n      data {\n        ... on Entry_Stats_Stat {\n          id\n          value\n          suffix\n          format { value }\n          label\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetAllStats {\n    entries(collection: \"stats\", limit: 20) {\n      data {\n        ... on Entry_Stats_Stat {\n          id\n          value\n          suffix\n          format { value }\n          label\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAllTestimonials {\n    entries(collection: \"testimonials\", limit: 50) {\n      data {\n        ... on Entry_Testimonials_Testimonial {\n          slug\n          name\n          role\n          exam\n          quote\n          score\n          initial\n          photo\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetAllTestimonials {\n    entries(collection: \"testimonials\", limit: 50) {\n      data {\n        ... on Entry_Testimonials_Testimonial {\n          slug\n          name\n          role\n          exam\n          quote\n          score\n          initial\n          photo\n        }\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;