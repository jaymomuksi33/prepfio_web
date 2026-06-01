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
    "\n  query GetAllStats {\n    entries(collection: \"stats\", limit: 20) {\n      data {\n        ... on Entry_Stats_Stat {\n          id\n          value\n          suffix\n          format { value }\n          label\n        }\n      }\n    }\n  }\n": typeof types.GetAllStatsDocument,
    "\n  query GetAllTestimonials {\n    entries(collection: \"testimonials\", limit: 50) {\n      data {\n        ... on Entry_Testimonials_Testimonial {\n          slug\n          name\n          role\n          exam\n          quote\n          score\n          initial\n          photo\n        }\n      }\n    }\n  }\n": typeof types.GetAllTestimonialsDocument,
};
const documents: Documents = {
    "\n  query GetAllExams {\n    entries(collection: \"exams\", limit: 50) {\n      data {\n        ... on Entry_Exams_Exam {\n          id\n          slug\n          code\n          title\n          meta\n          mockup { value }\n          color { value }\n          features\n        }\n      }\n    }\n  }\n": types.GetAllExamsDocument,
    "\n  query GetAllFaqs {\n    entries(collection: \"faqs\", limit: 100) {\n      data {\n        ... on Entry_Faqs_Faq {\n          slug\n          question\n          answer(format: \"markdown\")\n        }\n      }\n    }\n  }\n": types.GetAllFaqsDocument,
    "\n  query GetAllFeatures {\n    entries(collection: \"features\", limit: 50) {\n      data {\n        ... on Entry_Features_Feature {\n          id\n          icon { value }\n          title\n          body\n        }\n      }\n    }\n  }\n": types.GetAllFeaturesDocument,
    "\n  query GetSiteGlobals {\n    globalSet(handle: \"settings\") {\n      ... on GlobalSet_Settings {\n        brand_name\n        brand_mark\n        brand_tagline\n        brand_contact_email\n        nav { label href }\n        hero_eyebrow\n        hero_headline\n        hero_headline_accent\n        hero_subheadline\n        hero_primary_cta\n        hero_secondary_cta\n        hero_secondary_href\n        hero_trust { icon text }\n        footer_description\n        footer_legal\n        footer_columns {\n          ... on Set_FooterColumns_Column {\n            title\n            links { label href }\n          }\n        }\n      }\n    }\n  }\n": types.GetSiteGlobalsDocument,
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
export function graphql(source: "\n  query GetAllStats {\n    entries(collection: \"stats\", limit: 20) {\n      data {\n        ... on Entry_Stats_Stat {\n          id\n          value\n          suffix\n          format { value }\n          label\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetAllStats {\n    entries(collection: \"stats\", limit: 20) {\n      data {\n        ... on Entry_Stats_Stat {\n          id\n          value\n          suffix\n          format { value }\n          label\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAllTestimonials {\n    entries(collection: \"testimonials\", limit: 50) {\n      data {\n        ... on Entry_Testimonials_Testimonial {\n          slug\n          name\n          role\n          exam\n          quote\n          score\n          initial\n          photo\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetAllTestimonials {\n    entries(collection: \"testimonials\", limit: 50) {\n      data {\n        ... on Entry_Testimonials_Testimonial {\n          slug\n          name\n          role\n          exam\n          quote\n          score\n          initial\n          photo\n        }\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;