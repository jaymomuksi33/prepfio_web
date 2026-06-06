/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Array: { input: ReadonlyArray<unknown>; output: ReadonlyArray<unknown>; }
  JsonArgument: { input: any; output: any; }
};

export type AssetContainer = {
  readonly __typename?: 'AssetContainer';
  readonly handle: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
};

export type AssetInterface = {
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly container: AssetContainer;
  readonly duration: Maybe<Scalars['Float']['output']>;
  readonly edit_url: Maybe<Scalars['String']['output']>;
  readonly extension: Scalars['String']['output'];
  readonly focus_css: Maybe<Scalars['String']['output']>;
  readonly folder: Maybe<Scalars['String']['output']>;
  readonly height: Maybe<Scalars['Float']['output']>;
  readonly id: Scalars['String']['output'];
  readonly is_audio: Maybe<Scalars['Boolean']['output']>;
  readonly is_image: Maybe<Scalars['Boolean']['output']>;
  readonly is_video: Maybe<Scalars['Boolean']['output']>;
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly orientation: Maybe<Scalars['String']['output']>;
  readonly path: Scalars['String']['output'];
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly ratio: Maybe<Scalars['Float']['output']>;
  readonly size: Maybe<Scalars['String']['output']>;
  readonly size_b: Maybe<Scalars['Int']['output']>;
  readonly size_bytes: Maybe<Scalars['Int']['output']>;
  readonly size_gb: Maybe<Scalars['Float']['output']>;
  readonly size_gigabytes: Maybe<Scalars['Float']['output']>;
  readonly size_kb: Maybe<Scalars['Float']['output']>;
  readonly size_kilobytes: Maybe<Scalars['Float']['output']>;
  readonly size_mb: Maybe<Scalars['Float']['output']>;
  readonly size_megabytes: Maybe<Scalars['Float']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly width: Maybe<Scalars['Float']['output']>;
};

export type AssetInterfacePagination = {
  readonly __typename?: 'AssetInterfacePagination';
  /** Current page of the cursor */
  readonly current_page: Scalars['Int']['output'];
  /** List of items on the current page */
  readonly data: ReadonlyArray<AssetInterface>;
  /** Number of the first item returned */
  readonly from: Maybe<Scalars['Int']['output']>;
  /** Determines if cursor has more pages after the current page */
  readonly has_more_pages: Scalars['Boolean']['output'];
  /** The last page (number of pages) */
  readonly last_page: Scalars['Int']['output'];
  /** Number of items returned per page */
  readonly per_page: Scalars['Int']['output'];
  /** Number of the last item returned */
  readonly to: Maybe<Scalars['Int']['output']>;
  /** Number of total items selected by the query */
  readonly total: Scalars['Int']['output'];
};

export type Asset_Assets = AssetInterface & {
  readonly __typename?: 'Asset_Assets';
  readonly alt: Maybe<Scalars['String']['output']>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly container: AssetContainer;
  readonly duration: Maybe<Scalars['Float']['output']>;
  readonly edit_url: Maybe<Scalars['String']['output']>;
  readonly extension: Scalars['String']['output'];
  readonly focus_css: Maybe<Scalars['String']['output']>;
  readonly folder: Maybe<Scalars['String']['output']>;
  readonly height: Maybe<Scalars['Float']['output']>;
  readonly id: Scalars['String']['output'];
  readonly is_audio: Maybe<Scalars['Boolean']['output']>;
  readonly is_image: Maybe<Scalars['Boolean']['output']>;
  readonly is_video: Maybe<Scalars['Boolean']['output']>;
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly orientation: Maybe<Scalars['String']['output']>;
  readonly path: Scalars['String']['output'];
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly ratio: Maybe<Scalars['Float']['output']>;
  readonly size: Maybe<Scalars['String']['output']>;
  readonly size_b: Maybe<Scalars['Int']['output']>;
  readonly size_bytes: Maybe<Scalars['Int']['output']>;
  readonly size_gb: Maybe<Scalars['Float']['output']>;
  readonly size_gigabytes: Maybe<Scalars['Float']['output']>;
  readonly size_kb: Maybe<Scalars['Float']['output']>;
  readonly size_kilobytes: Maybe<Scalars['Float']['output']>;
  readonly size_mb: Maybe<Scalars['Float']['output']>;
  readonly size_megabytes: Maybe<Scalars['Float']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly width: Maybe<Scalars['Float']['output']>;
};

export type BardText = {
  readonly __typename?: 'BardText';
  readonly text: Maybe<Scalars['String']['output']>;
  readonly type: Scalars['String']['output'];
};

export type Code = {
  readonly __typename?: 'Code';
  readonly code: Scalars['String']['output'];
  readonly mode: Scalars['String']['output'];
};

export type Collection = {
  readonly __typename?: 'Collection';
  readonly handle: Scalars['String']['output'];
  readonly mount: Maybe<EntryInterface>;
  readonly structure: Maybe<CollectionStructure>;
  readonly title: Scalars['String']['output'];
};

export type CollectionStructure = {
  readonly __typename?: 'CollectionStructure';
  readonly expects_root: Scalars['Boolean']['output'];
  readonly handle: Scalars['String']['output'];
  readonly max_depth: Maybe<Scalars['Int']['output']>;
  readonly title: Scalars['String']['output'];
  readonly tree: Maybe<ReadonlyArray<Maybe<CollectionTreeBranch>>>;
};


export type CollectionStructureTreeArgs = {
  site?: InputMaybe<Scalars['String']['input']>;
};

export type CollectionTreeBranch = {
  readonly __typename?: 'CollectionTreeBranch';
  readonly children: Maybe<ReadonlyArray<Maybe<CollectionTreeBranch>>>;
  readonly depth: Scalars['Int']['output'];
  readonly entry: Maybe<EntryInterface>;
  /** @deprecated Replaced by `entry` */
  readonly page: Maybe<EntryInterface>;
};

export type DateRange = {
  readonly __typename?: 'DateRange';
  readonly end: Maybe<Scalars['String']['output']>;
  readonly start: Maybe<Scalars['String']['output']>;
};


export type DateRangeEndArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type DateRangeStartArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type EntryInterface = {
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type EntryInterfaceDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type EntryInterfaceLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type EntryInterfacePagination = {
  readonly __typename?: 'EntryInterfacePagination';
  /** Current page of the cursor */
  readonly current_page: Scalars['Int']['output'];
  /** List of items on the current page */
  readonly data: ReadonlyArray<EntryInterface>;
  /** Number of the first item returned */
  readonly from: Maybe<Scalars['Int']['output']>;
  /** Determines if cursor has more pages after the current page */
  readonly has_more_pages: Scalars['Boolean']['output'];
  /** The last page (number of pages) */
  readonly last_page: Scalars['Int']['output'];
  /** Number of items returned per page */
  readonly per_page: Scalars['Int']['output'];
  /** Number of the last item returned */
  readonly to: Maybe<Scalars['Int']['output']>;
  /** Number of total items selected by the query */
  readonly total: Scalars['Int']['output'];
};

export type Entry_Authors_Author = EntryInterface & {
  readonly __typename?: 'Entry_Authors_Author';
  readonly avatar_src: Maybe<Scalars['String']['output']>;
  readonly bio: Maybe<Scalars['String']['output']>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly credentials: Maybe<Scalars['String']['output']>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly linkedin_url: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly role: Maybe<Scalars['String']['output']>;
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly stats: Maybe<ReadonlyArray<Maybe<GridItem_Stats>>>;
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Entry_Authors_AuthorBioArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Authors_AuthorDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Authors_AuthorLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Courses_Course = EntryInterface & {
  readonly __typename?: 'Entry_Courses_Course';
  readonly authorship_eyebrow: Maybe<Scalars['String']['output']>;
  readonly authorship_headline: Maybe<Scalars['String']['output']>;
  readonly authorship_headline_accent: Maybe<Scalars['String']['output']>;
  readonly authorship_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly authorship_qc_steps: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly authorship_stats: Maybe<ReadonlyArray<Maybe<GridItem_AuthorshipStats>>>;
  readonly authorship_subline: Maybe<Scalars['String']['output']>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly board_comparator_headline: Maybe<Scalars['String']['output']>;
  readonly board_comparator_rows: Maybe<ReadonlyArray<Maybe<GridItem_BoardComparatorRows>>>;
  readonly career_avg_salary_lift: Maybe<Scalars['String']['output']>;
  readonly career_bullets: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly career_description: Maybe<Scalars['String']['output']>;
  readonly career_headline: Maybe<Scalars['String']['output']>;
  readonly case_studies: Maybe<ReadonlyArray<Maybe<GridItem_CaseStudies>>>;
  readonly ce_accreditation: Maybe<Scalars['String']['output']>;
  readonly ce_badge_image_alt: Maybe<Scalars['String']['output']>;
  readonly ce_contact_hours: Maybe<Scalars['Float']['output']>;
  readonly collection: Collection;
  readonly color: LabeledValue;
  readonly comparison_rows: Maybe<ReadonlyArray<Maybe<GridItem_ComparisonRows>>>;
  readonly curriculum: Maybe<ReadonlyArray<Maybe<Sets_Curriculum>>>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly employer_bullets: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly employer_description: Maybe<Scalars['String']['output']>;
  readonly employer_download_href: Maybe<Scalars['String']['output']>;
  readonly employer_download_label: Maybe<Scalars['String']['output']>;
  readonly employer_headline: Maybe<Scalars['String']['output']>;
  readonly enable_structured_data: Maybe<Scalars['Boolean']['output']>;
  readonly exam_diff_a_name: Maybe<Scalars['String']['output']>;
  readonly exam_diff_b_name: Maybe<Scalars['String']['output']>;
  readonly exam_diff_headline: Maybe<Scalars['String']['output']>;
  readonly exam_diff_rows: Maybe<ReadonlyArray<Maybe<GridItem_ExamDiffRows>>>;
  readonly exit_disclaimer: Maybe<Scalars['String']['output']>;
  readonly exit_discount_pct: Maybe<Scalars['Int']['output']>;
  readonly exit_headline: Maybe<Scalars['String']['output']>;
  readonly exit_offer_label: Maybe<Scalars['String']['output']>;
  readonly faq: Maybe<ReadonlyArray<Maybe<GridItem_Faq>>>;
  readonly feature_grid_eyebrow: Maybe<Scalars['String']['output']>;
  readonly feature_grid_features: Maybe<ReadonlyArray<Maybe<GridItem_FeatureGridFeatures>>>;
  readonly feature_grid_headline: Maybe<Scalars['String']['output']>;
  readonly feature_grid_headline_accent: Maybe<Scalars['String']['output']>;
  readonly feature_grid_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly feature_grid_subline: Maybe<Scalars['String']['output']>;
  readonly guarantee_badge_text: Maybe<Scalars['String']['output']>;
  readonly guarantee_bullets: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly guarantee_eligibility: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly guarantee_headline: Maybe<Scalars['String']['output']>;
  readonly hero_badges: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly hero_credibility_subline: Scalars['String']['output'];
  readonly hero_eyebrow: Maybe<Scalars['String']['output']>;
  readonly hero_free_trial_headline: Maybe<Scalars['String']['output']>;
  readonly hero_free_trial_sublabel: Maybe<Scalars['String']['output']>;
  readonly hero_h1: Scalars['String']['output'];
  readonly hero_h1_accent: Maybe<Scalars['String']['output']>;
  readonly hero_primary_action: LabeledValue;
  readonly hero_primary_href: Maybe<Scalars['String']['output']>;
  readonly hero_primary_label: Scalars['String']['output'];
  readonly hero_secondary_action: LabeledValue;
  readonly hero_secondary_href: Maybe<Scalars['String']['output']>;
  readonly hero_secondary_label: Scalars['String']['output'];
  readonly hero_video_poster: Maybe<Scalars['String']['output']>;
  readonly hero_video_url: Maybe<Scalars['String']['output']>;
  readonly how_it_works_cta_label: Maybe<Scalars['String']['output']>;
  readonly how_it_works_eyebrow: Maybe<Scalars['String']['output']>;
  readonly how_it_works_headline: Maybe<Scalars['String']['output']>;
  readonly how_it_works_headline_accent: Maybe<Scalars['String']['output']>;
  readonly how_it_works_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly how_it_works_steps: Maybe<ReadonlyArray<Maybe<GridItem_HowItWorksSteps>>>;
  readonly how_it_works_subline: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly instructors: Maybe<ReadonlyArray<Maybe<GridItem_Instructors>>>;
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly og_description: Maybe<Scalars['String']['output']>;
  readonly og_image: Maybe<AssetInterface>;
  readonly og_image_alt: Maybe<Scalars['String']['output']>;
  readonly og_title: Maybe<Scalars['String']['output']>;
  readonly og_type: Maybe<LabeledValue>;
  readonly og_url: Maybe<Scalars['String']['output']>;
  readonly parent: Maybe<EntryInterface>;
  readonly parent_course: Maybe<EntryInterface>;
  readonly pass_feed_events: Maybe<ReadonlyArray<Maybe<GridItem_PassFeedEvents>>>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly pricing_tiers: Maybe<ReadonlyArray<Maybe<GridItem_PricingTiers>>>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly related_courses: Maybe<ReadonlyArray<Maybe<GridItem_RelatedCourses>>>;
  readonly retake_eyebrow: Maybe<Scalars['String']['output']>;
  readonly retake_headline: Maybe<Scalars['String']['output']>;
  readonly retake_items: Maybe<ReadonlyArray<Maybe<GridItem_RetakeItems>>>;
  readonly retake_lead: Maybe<Scalars['String']['output']>;
  readonly robots_follow_links: Maybe<LabeledValue>;
  readonly robots_indexing: Maybe<LabeledValue>;
  readonly schema_type: Maybe<LabeledValue>;
  readonly school_cutoffs_eyebrow: Maybe<Scalars['String']['output']>;
  readonly school_cutoffs_headline: Maybe<Scalars['String']['output']>;
  readonly school_cutoffs_headline_accent: Maybe<Scalars['String']['output']>;
  readonly school_cutoffs_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly school_cutoffs_schools: Maybe<ReadonlyArray<Maybe<GridItem_SchoolCutoffsSchools>>>;
  readonly school_cutoffs_subline: Maybe<Scalars['String']['output']>;
  readonly school_cutoffs_suffix: Maybe<Scalars['String']['output']>;
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly social_bold_label: Maybe<Scalars['String']['output']>;
  readonly social_bold_value: Maybe<Scalars['String']['output']>;
  readonly social_passrate_label: Maybe<Scalars['String']['output']>;
  readonly social_passrate_value: Maybe<Scalars['String']['output']>;
  readonly social_quote_credentials: Maybe<Scalars['String']['output']>;
  readonly social_quote_name: Maybe<Scalars['String']['output']>;
  readonly social_quote_photo: Maybe<Scalars['String']['output']>;
  readonly social_quote_text: Maybe<Scalars['String']['output']>;
  readonly social_quote_title: Maybe<Scalars['String']['output']>;
  readonly specialty_tabs: Maybe<ReadonlyArray<Maybe<GridItem_SpecialtyTabs>>>;
  readonly stats_strip: Maybe<ReadonlyArray<Maybe<GridItem_StatsStrip>>>;
  readonly status: Scalars['String']['output'];
  readonly sub_product_cards: Maybe<ReadonlyArray<Maybe<GridItem_SubProductCards>>>;
  readonly subject_matrix_eyebrow: Maybe<Scalars['String']['output']>;
  readonly subject_matrix_headline: Maybe<Scalars['String']['output']>;
  readonly subject_matrix_headline_accent: Maybe<Scalars['String']['output']>;
  readonly subject_matrix_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly subject_matrix_subjects: Maybe<ReadonlyArray<Maybe<GridItem_SubjectMatrixSubjects>>>;
  readonly subject_matrix_subline: Maybe<Scalars['String']['output']>;
  readonly testimonials_block_eyebrow: Maybe<Scalars['String']['output']>;
  readonly testimonials_block_headline: Maybe<Scalars['String']['output']>;
  readonly testimonials_block_headline_accent: Maybe<Scalars['String']['output']>;
  readonly testimonials_block_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly testimonials_block_items: Maybe<ReadonlyArray<Maybe<GridItem_TestimonialsBlockItems>>>;
  readonly testimonials_block_subline: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly whofor_eyebrow: Maybe<Scalars['String']['output']>;
  readonly whofor_headline: Maybe<Scalars['String']['output']>;
  readonly whofor_headline_accent: Maybe<Scalars['String']['output']>;
  readonly whofor_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly whofor_personas: Maybe<ReadonlyArray<Maybe<GridItem_WhoforPersonas>>>;
  readonly whofor_subline: Maybe<Scalars['String']['output']>;
  readonly why_choose_benefits: Maybe<ReadonlyArray<Maybe<GridItem_WhyChooseBenefits>>>;
  readonly why_choose_eyebrow: Maybe<Scalars['String']['output']>;
  readonly why_choose_headline: Maybe<Scalars['String']['output']>;
  readonly why_choose_headline_accent: Maybe<Scalars['String']['output']>;
  readonly why_choose_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly why_choose_subline: Maybe<Scalars['String']['output']>;
};


export type Entry_Courses_CourseDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Courses_CourseLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Exams_Exam = EntryInterface & {
  readonly __typename?: 'Entry_Exams_Exam';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly code: Scalars['String']['output'];
  readonly collection: Collection;
  readonly color: LabeledValue;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly features: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta: Scalars['String']['output'];
  readonly mockup: LabeledValue;
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Entry_Exams_ExamDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Exams_ExamLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Faqs_Faq = EntryInterface & {
  readonly __typename?: 'Entry_Faqs_Faq';
  readonly answer: Scalars['String']['output'];
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly course: Maybe<EntryInterface>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly question: Scalars['String']['output'];
  readonly scope: LabeledValue;
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Entry_Faqs_FaqAnswerArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Faqs_FaqDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Faqs_FaqLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Features_Feature = EntryInterface & {
  readonly __typename?: 'Entry_Features_Feature';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly body: Scalars['String']['output'];
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly icon: LabeledValue;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Entry_Features_FeatureDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Features_FeatureLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Legal_Legal = EntryInterface & {
  readonly __typename?: 'Entry_Legal_Legal';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly last_updated: Maybe<Scalars['String']['output']>;
  readonly legal_body: Scalars['String']['output'];
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Entry_Legal_LegalDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Legal_LegalLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Legal_LegalLast_UpdatedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Pages_About = EntryInterface & {
  readonly __typename?: 'Entry_Pages_About';
  readonly ab_families: Maybe<ReadonlyArray<Maybe<GridItem_AbFamilies>>>;
  readonly ab_faq: Maybe<ReadonlyArray<Maybe<GridItem_AbFaq>>>;
  readonly ab_guarantee_bullets: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly ab_hero_micro: Maybe<ReadonlyArray<Maybe<GridItem_AbHeroMicro>>>;
  readonly ab_letter_paras: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly ab_pipeline: Maybe<ReadonlyArray<Maybe<GridItem_AbPipeline>>>;
  readonly ab_press_logos: Maybe<ReadonlyArray<Maybe<GridItem_AbPressLogos>>>;
  readonly ab_principles: Maybe<ReadonlyArray<Maybe<GridItem_AbPrinciples>>>;
  readonly ab_receipts: Maybe<ReadonlyArray<Maybe<GridItem_AbReceipts>>>;
  readonly ab_story_acts: Maybe<ReadonlyArray<Maybe<GridItem_AbStoryActs>>>;
  readonly ab_team: Maybe<ReadonlyArray<Maybe<GridItem_AbTeam>>>;
  readonly ab_trust_props: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly faq_aside_note: Maybe<Scalars['String']['output']>;
  readonly faq_contact_email: Maybe<Scalars['String']['output']>;
  readonly faq_eyebrow: Scalars['String']['output'];
  readonly faq_headline: Scalars['String']['output'];
  readonly faq_headline_accent: Maybe<Scalars['String']['output']>;
  readonly finalcta_eyebrow: Scalars['String']['output'];
  readonly finalcta_headline: Scalars['String']['output'];
  readonly finalcta_headline_accent: Maybe<Scalars['String']['output']>;
  readonly finalcta_image: Maybe<Scalars['String']['output']>;
  readonly finalcta_lead: Maybe<Scalars['String']['output']>;
  readonly finalcta_primary_label: Maybe<Scalars['String']['output']>;
  readonly finalcta_secondary_href: Maybe<Scalars['String']['output']>;
  readonly finalcta_secondary_label: Maybe<Scalars['String']['output']>;
  readonly finalcta_tertiary_href: Maybe<Scalars['String']['output']>;
  readonly finalcta_tertiary_label: Maybe<Scalars['String']['output']>;
  readonly guarantee_eyebrow: Scalars['String']['output'];
  readonly guarantee_footnote: Maybe<Scalars['String']['output']>;
  readonly guarantee_headline: Scalars['String']['output'];
  readonly guarantee_headline_accent: Maybe<Scalars['String']['output']>;
  readonly guarantee_seal_text: Maybe<Scalars['String']['output']>;
  readonly hero_eyebrow: Scalars['String']['output'];
  readonly hero_h1_accent: Maybe<Scalars['String']['output']>;
  readonly hero_h1_post: Maybe<Scalars['String']['output']>;
  readonly hero_h1_pre: Scalars['String']['output'];
  readonly hero_image: Maybe<Scalars['String']['output']>;
  readonly hero_lead: Scalars['String']['output'];
  readonly hero_primary_label: Scalars['String']['output'];
  readonly hero_quote_text: Maybe<Scalars['String']['output']>;
  readonly hero_secondary_href: Maybe<Scalars['String']['output']>;
  readonly hero_secondary_label: Maybe<Scalars['String']['output']>;
  readonly hero_stat_label: Maybe<Scalars['String']['output']>;
  readonly hero_stat_value: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly letter_caption: Maybe<Scalars['String']['output']>;
  readonly letter_eyebrow: Maybe<Scalars['String']['output']>;
  readonly letter_headline: Maybe<Scalars['String']['output']>;
  readonly letter_headline_accent: Maybe<Scalars['String']['output']>;
  readonly letter_location_date: Maybe<Scalars['String']['output']>;
  readonly letter_portrait: Maybe<Scalars['String']['output']>;
  readonly letter_signature_credentials: Maybe<Scalars['String']['output']>;
  readonly letter_signature_names: Maybe<Scalars['String']['output']>;
  readonly letter_stamp: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly methodology_eyebrow: Scalars['String']['output'];
  readonly methodology_headline: Scalars['String']['output'];
  readonly methodology_headline_accent: Maybe<Scalars['String']['output']>;
  readonly methodology_lead: Maybe<Scalars['String']['output']>;
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly press_eyebrow: Scalars['String']['output'];
  readonly press_subline: Maybe<Scalars['String']['output']>;
  readonly principles_eyebrow: Scalars['String']['output'];
  readonly principles_headline: Scalars['String']['output'];
  readonly principles_headline_accent: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly programs_body: Maybe<Scalars['String']['output']>;
  readonly programs_cta_href: Maybe<Scalars['String']['output']>;
  readonly programs_cta_label: Maybe<Scalars['String']['output']>;
  readonly programs_eyebrow: Scalars['String']['output'];
  readonly programs_headline: Scalars['String']['output'];
  readonly programs_headline_accent: Maybe<Scalars['String']['output']>;
  readonly published: Scalars['Boolean']['output'];
  readonly receipts_eyebrow: Scalars['String']['output'];
  readonly receipts_footnote: Maybe<Scalars['String']['output']>;
  readonly receipts_headline: Scalars['String']['output'];
  readonly receipts_headline_accent: Maybe<Scalars['String']['output']>;
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly story_eyebrow: Scalars['String']['output'];
  readonly story_headline: Scalars['String']['output'];
  readonly story_headline_accent: Maybe<Scalars['String']['output']>;
  readonly team_eyebrow: Scalars['String']['output'];
  readonly team_headline: Scalars['String']['output'];
  readonly team_headline_accent: Maybe<Scalars['String']['output']>;
  readonly team_lead: Maybe<Scalars['String']['output']>;
  readonly testimonials_eyebrow: Scalars['String']['output'];
  readonly testimonials_headline: Scalars['String']['output'];
  readonly testimonials_headline_accent: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
  readonly trust_rating: Scalars['String']['output'];
  readonly trust_rating_label: Maybe<Scalars['String']['output']>;
  readonly trust_review_count: Maybe<Scalars['String']['output']>;
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly video_chapters: Maybe<Scalars['String']['output']>;
  readonly video_duration: Maybe<Scalars['String']['output']>;
  readonly video_eyebrow: Scalars['String']['output'];
  readonly video_headline: Scalars['String']['output'];
  readonly video_headline_accent: Maybe<Scalars['String']['output']>;
  readonly video_lead: Maybe<Scalars['String']['output']>;
  readonly video_poster: Maybe<Scalars['String']['output']>;
};


export type Entry_Pages_AboutDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Pages_AboutLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Pages_Affiliates = EntryInterface & {
  readonly __typename?: 'Entry_Pages_Affiliates';
  readonly af_fair: Maybe<ReadonlyArray<Maybe<GridItem_AfFair>>>;
  readonly af_perks: Maybe<ReadonlyArray<Maybe<GridItem_AfPerks>>>;
  readonly af_personas: Maybe<ReadonlyArray<Maybe<GridItem_AfPersonas>>>;
  readonly af_steps: Maybe<ReadonlyArray<Maybe<GridItem_AfSteps>>>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly fairprint_heading: Scalars['String']['output'];
  readonly final_body: Scalars['String']['output'];
  readonly final_email_href: Maybe<Scalars['String']['output']>;
  readonly final_email_label: Maybe<Scalars['String']['output']>;
  readonly final_headline: Scalars['String']['output'];
  readonly final_headline_accent: Maybe<Scalars['String']['output']>;
  readonly final_secondary_href: Maybe<Scalars['String']['output']>;
  readonly final_secondary_label: Maybe<Scalars['String']['output']>;
  readonly hero_eyebrow: Scalars['String']['output'];
  readonly hero_h1: Scalars['String']['output'];
  readonly hero_h1_accent: Maybe<Scalars['String']['output']>;
  readonly hero_lead: Scalars['String']['output'];
  readonly hero_primary_href: Scalars['String']['output'];
  readonly hero_primary_label: Scalars['String']['output'];
  readonly hero_secondary_href: Scalars['String']['output'];
  readonly hero_secondary_label: Scalars['String']['output'];
  readonly how_eyebrow: Scalars['String']['output'];
  readonly how_headline: Scalars['String']['output'];
  readonly how_headline_accent: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly whofor_eyebrow: Scalars['String']['output'];
  readonly whofor_headline: Scalars['String']['output'];
  readonly whofor_headline_accent: Maybe<Scalars['String']['output']>;
};


export type Entry_Pages_AffiliatesDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Pages_AffiliatesLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Pages_ForSchools = EntryInterface & {
  readonly __typename?: 'Entry_Pages_ForSchools';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly contact_body: Scalars['String']['output'];
  readonly contact_email_href: Maybe<Scalars['String']['output']>;
  readonly contact_email_label: Maybe<Scalars['String']['output']>;
  readonly contact_eyebrow: Scalars['String']['output'];
  readonly contact_footnote: Maybe<Scalars['String']['output']>;
  readonly contact_headline: Scalars['String']['output'];
  readonly contact_headline_accent: Maybe<Scalars['String']['output']>;
  readonly contact_secondary_href: Maybe<Scalars['String']['output']>;
  readonly contact_secondary_label: Maybe<Scalars['String']['output']>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly fs_stats: Maybe<ReadonlyArray<Maybe<GridItem_FsStats>>>;
  readonly fs_steps: Maybe<ReadonlyArray<Maybe<GridItem_FsSteps>>>;
  readonly fs_trust: Maybe<ReadonlyArray<Maybe<GridItem_FsTrust>>>;
  readonly fs_values: Maybe<ReadonlyArray<Maybe<GridItem_FsValues>>>;
  readonly hero_eyebrow: Scalars['String']['output'];
  readonly hero_h1: Scalars['String']['output'];
  readonly hero_h1_accent: Maybe<Scalars['String']['output']>;
  readonly hero_lead: Scalars['String']['output'];
  readonly hero_primary_href: Scalars['String']['output'];
  readonly hero_primary_label: Scalars['String']['output'];
  readonly hero_secondary_href: Scalars['String']['output'];
  readonly hero_secondary_label: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly process_eyebrow: Scalars['String']['output'];
  readonly process_headline: Scalars['String']['output'];
  readonly process_headline_accent: Maybe<Scalars['String']['output']>;
  readonly process_lead: Maybe<Scalars['String']['output']>;
  readonly published: Scalars['Boolean']['output'];
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly valueprops_eyebrow: Scalars['String']['output'];
  readonly valueprops_headline: Scalars['String']['output'];
  readonly valueprops_headline_accent: Maybe<Scalars['String']['output']>;
};


export type Entry_Pages_ForSchoolsDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Pages_ForSchoolsLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Pages_Home = EntryInterface & {
  readonly __typename?: 'Entry_Pages_Home';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly hero_eyebrow: Maybe<Scalars['String']['output']>;
  readonly hero_headline: Maybe<Scalars['String']['output']>;
  readonly hero_headline_accent: Maybe<Scalars['String']['output']>;
  readonly hero_primary_cta: Maybe<Scalars['String']['output']>;
  readonly hero_secondary_cta: Maybe<Scalars['String']['output']>;
  readonly hero_secondary_href: Maybe<Scalars['String']['output']>;
  readonly hero_subheadline: Maybe<Scalars['String']['output']>;
  readonly hm_sections: Maybe<ReadonlyArray<Maybe<GridItem_HmSections>>>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Entry_Pages_HomeDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Pages_HomeLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Pages_NclexHub = EntryInterface & {
  readonly __typename?: 'Entry_Pages_NclexHub';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly cof_cards: Maybe<ReadonlyArray<Maybe<GridItem_CofCards>>>;
  readonly cof_eyebrow: Maybe<Scalars['String']['output']>;
  readonly cof_headline: Scalars['String']['output'];
  readonly cof_headline_accent: Maybe<Scalars['String']['output']>;
  readonly cof_lead: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly cta_eyebrow: Maybe<Scalars['String']['output']>;
  readonly cta_footnote: Maybe<Scalars['String']['output']>;
  readonly cta_headline: Scalars['String']['output'];
  readonly cta_headline_accent: Maybe<Scalars['String']['output']>;
  readonly cta_lead: Maybe<Scalars['String']['output']>;
  readonly cta_pn_eyebrow: Maybe<Scalars['String']['output']>;
  readonly cta_pn_stats_suffix: Maybe<Scalars['String']['output']>;
  readonly cta_pn_title: Maybe<Scalars['String']['output']>;
  readonly cta_rn_eyebrow: Maybe<Scalars['String']['output']>;
  readonly cta_rn_stats_suffix: Maybe<Scalars['String']['output']>;
  readonly cta_rn_title: Maybe<Scalars['String']['output']>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly faq: Maybe<ReadonlyArray<Maybe<GridItem_Faq>>>;
  readonly fg_eyebrow: Maybe<Scalars['String']['output']>;
  readonly fg_features: Maybe<ReadonlyArray<Maybe<GridItem_FgFeatures>>>;
  readonly fg_headline: Scalars['String']['output'];
  readonly fg_headline_accent: Maybe<Scalars['String']['output']>;
  readonly fg_subline: Maybe<Scalars['String']['output']>;
  readonly hero_cta_caption: Maybe<Scalars['String']['output']>;
  readonly hero_eyebrow: Maybe<Scalars['String']['output']>;
  readonly hero_h: Scalars['String']['output'];
  readonly hero_h_accent: Maybe<Scalars['String']['output']>;
  readonly hero_lead: Maybe<Scalars['String']['output']>;
  readonly hero_rating_caption: Maybe<Scalars['String']['output']>;
  readonly hero_rating_value: Maybe<Scalars['String']['output']>;
  readonly hero_stats: Maybe<ReadonlyArray<Maybe<GridItem_HeroStats>>>;
  readonly hiw_eyebrow: Maybe<Scalars['String']['output']>;
  readonly hiw_headline: Maybe<Scalars['String']['output']>;
  readonly hiw_headline_accent: Maybe<Scalars['String']['output']>;
  readonly hiw_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly hiw_steps: Maybe<ReadonlyArray<Maybe<GridItem_HiwSteps>>>;
  readonly hiw_subline: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly ngn_eyebrow: Maybe<Scalars['String']['output']>;
  readonly ngn_headline: Maybe<Scalars['String']['output']>;
  readonly ngn_headline_accent: Maybe<Scalars['String']['output']>;
  readonly ngn_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly ngn_subline: Maybe<Scalars['String']['output']>;
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly pf_events: Maybe<ReadonlyArray<Maybe<GridItem_PfEvents>>>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly se_cards: Maybe<ReadonlyArray<Maybe<GridItem_SeCards>>>;
  readonly se_eyebrow: Maybe<Scalars['String']['output']>;
  readonly se_headline: Scalars['String']['output'];
  readonly se_subline: Maybe<Scalars['String']['output']>;
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly tst_eyebrow: Maybe<Scalars['String']['output']>;
  readonly tst_headline: Maybe<Scalars['String']['output']>;
  readonly tst_headline_accent: Maybe<Scalars['String']['output']>;
  readonly tst_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly tst_items: Maybe<ReadonlyArray<Maybe<GridItem_TstItems>>>;
  readonly tst_subline: Maybe<Scalars['String']['output']>;
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly wc_benefits: Maybe<ReadonlyArray<Maybe<GridItem_WcBenefits>>>;
  readonly wc_eyebrow: Maybe<Scalars['String']['output']>;
  readonly wc_headline: Maybe<Scalars['String']['output']>;
  readonly wc_headline_accent: Maybe<Scalars['String']['output']>;
  readonly wc_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly wc_subline: Maybe<Scalars['String']['output']>;
};


export type Entry_Pages_NclexHubDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Pages_NclexHubLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Pages_PageSeo = EntryInterface & {
  readonly __typename?: 'Entry_Pages_PageSeo';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Entry_Pages_PageSeoDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Pages_PageSeoLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Pages_Refund = EntryInterface & {
  readonly __typename?: 'Entry_Pages_Refund';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly covered: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly final_body: Scalars['String']['output'];
  readonly final_email_href: Maybe<Scalars['String']['output']>;
  readonly final_email_label: Maybe<Scalars['String']['output']>;
  readonly final_headline: Scalars['String']['output'];
  readonly final_headline_accent: Maybe<Scalars['String']['output']>;
  readonly final_signup_label: Scalars['String']['output'];
  readonly fineprint_eyebrow: Scalars['String']['output'];
  readonly fineprint_headline: Scalars['String']['output'];
  readonly fineprint_headline_accent: Maybe<Scalars['String']['output']>;
  readonly fineprint_lead: Maybe<Scalars['String']['output']>;
  readonly guarantee_body: Scalars['String']['output'];
  readonly guarantee_cta_1_href: Maybe<Scalars['String']['output']>;
  readonly guarantee_cta_1_label: Maybe<Scalars['String']['output']>;
  readonly guarantee_cta_2_href: Maybe<Scalars['String']['output']>;
  readonly guarantee_cta_2_label: Maybe<Scalars['String']['output']>;
  readonly guarantee_eyebrow: Scalars['String']['output'];
  readonly guarantee_headline: Scalars['String']['output'];
  readonly guarantee_headline_accent: Maybe<Scalars['String']['output']>;
  readonly hero_eyebrow: Scalars['String']['output'];
  readonly hero_h1: Scalars['String']['output'];
  readonly hero_h1_accent: Maybe<Scalars['String']['output']>;
  readonly hero_lead: Scalars['String']['output'];
  readonly hero_primary_href: Scalars['String']['output'];
  readonly hero_primary_label: Scalars['String']['output'];
  readonly hero_secondary_href: Scalars['String']['output'];
  readonly hero_secondary_label: Scalars['String']['output'];
  readonly hero_trust_line: Maybe<Scalars['String']['output']>;
  readonly how_eyebrow: Scalars['String']['output'];
  readonly how_headline: Scalars['String']['output'];
  readonly how_headline_accent: Maybe<Scalars['String']['output']>;
  readonly how_steps: Maybe<ReadonlyArray<Maybe<GridItem_HowSteps>>>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly not_covered: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Entry_Pages_RefundDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Pages_RefundLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Posts_Post = EntryInterface & {
  readonly __typename?: 'Entry_Posts_Post';
  readonly author: EntryInterface;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly body: Maybe<ReadonlyArray<Maybe<Sets_Body>>>;
  readonly categories: Maybe<ReadonlyArray<Maybe<TermInterface>>>;
  readonly category: TermInterface;
  readonly collection: Collection;
  readonly cover_image: Maybe<Scalars['String']['output']>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly enable_structured_data: Maybe<Scalars['Boolean']['output']>;
  readonly excerpt: Scalars['String']['output'];
  readonly featured: Maybe<Scalars['Boolean']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly og_description: Maybe<Scalars['String']['output']>;
  readonly og_image: Maybe<AssetInterface>;
  readonly og_image_alt: Maybe<Scalars['String']['output']>;
  readonly og_title: Maybe<Scalars['String']['output']>;
  readonly og_type: Maybe<LabeledValue>;
  readonly og_url: Maybe<Scalars['String']['output']>;
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly reading_minutes: Scalars['Int']['output'];
  readonly reviewers: Maybe<ReadonlyArray<Maybe<GridItem_Reviewers>>>;
  readonly robots_follow_links: Maybe<LabeledValue>;
  readonly robots_indexing: Maybe<LabeledValue>;
  readonly schema_type: Maybe<LabeledValue>;
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Entry_Posts_PostDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Posts_PostLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Reviewers_Reviewer = EntryInterface & {
  readonly __typename?: 'Entry_Reviewers_Reviewer';
  readonly bio: Maybe<Scalars['String']['output']>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly credentials: Scalars['String']['output'];
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly role: Maybe<Scalars['String']['output']>;
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly specialty: Maybe<Scalars['String']['output']>;
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Entry_Reviewers_ReviewerBioArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Reviewers_ReviewerDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Reviewers_ReviewerLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Sections_CredentialStrip = EntryInterface & {
  readonly __typename?: 'Entry_Sections_CredentialStrip';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly cs_live_events: Maybe<ReadonlyArray<Maybe<GridItem_CsLiveEvents>>>;
  readonly cs_platforms: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly cs_schools: Maybe<ReadonlyArray<Maybe<GridItem_CsSchools>>>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly rating: Scalars['String']['output'];
  readonly rating_label: Maybe<Scalars['String']['output']>;
  readonly review_count: Maybe<Scalars['String']['output']>;
  readonly schools_label: Maybe<Scalars['String']['output']>;
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Entry_Sections_CredentialStripDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Sections_CredentialStripLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Sections_FinalCta = EntryInterface & {
  readonly __typename?: 'Entry_Sections_FinalCta';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly eyebrow: Scalars['String']['output'];
  readonly fc_trust_bullets: Maybe<ReadonlyArray<Maybe<GridItem_FcTrustBullets>>>;
  readonly headline: Scalars['String']['output'];
  readonly headline_accent: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly image: Maybe<Scalars['String']['output']>;
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly lead: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly primary_label: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly quote_name: Maybe<Scalars['String']['output']>;
  readonly quote_outcome: Maybe<Scalars['String']['output']>;
  readonly quote_text: Maybe<Scalars['String']['output']>;
  readonly secondary_href: Maybe<Scalars['String']['output']>;
  readonly secondary_label: Maybe<Scalars['String']['output']>;
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly stat1_label: Maybe<Scalars['String']['output']>;
  readonly stat1_value: Maybe<Scalars['String']['output']>;
  readonly stat2_label: Maybe<Scalars['String']['output']>;
  readonly stat2_value: Maybe<Scalars['String']['output']>;
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Entry_Sections_FinalCtaDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Sections_FinalCtaLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Sections_NgnDemo = EntryInterface & {
  readonly __typename?: 'Entry_Sections_NgnDemo';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly eyebrow: Maybe<Scalars['String']['output']>;
  readonly headline: Scalars['String']['output'];
  readonly headline_accent: Maybe<Scalars['String']['output']>;
  readonly headline_suffix: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly ngn_cards: Maybe<ReadonlyArray<Maybe<GridItem_NgnCards>>>;
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly subline: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Entry_Sections_NgnDemoDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Sections_NgnDemoLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Sections_Outcomes = EntryInterface & {
  readonly __typename?: 'Entry_Sections_Outcomes';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly eyebrow: Scalars['String']['output'];
  readonly headline: Scalars['String']['output'];
  readonly headline_accent: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly lead: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly oc_items: Maybe<ReadonlyArray<Maybe<GridItem_OcItems>>>;
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Entry_Sections_OutcomesDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Sections_OutcomesLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Sections_PassPrediction = EntryInterface & {
  readonly __typename?: 'Entry_Sections_PassPrediction';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly eyebrow: Scalars['String']['output'];
  readonly focus_label: Maybe<Scalars['String']['output']>;
  readonly headline: Scalars['String']['output'];
  readonly headline_accent: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly lead: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly pp_bullets: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly pp_focus: Maybe<ReadonlyArray<Maybe<GridItem_PpFocus>>>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly widget_band_caption: Maybe<Scalars['String']['output']>;
  readonly widget_meta: Maybe<Scalars['String']['output']>;
  readonly widget_score: Maybe<Scalars['Int']['output']>;
  readonly widget_title: Maybe<Scalars['String']['output']>;
};


export type Entry_Sections_PassPredictionDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Sections_PassPredictionLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Sections_Problem = EntryInterface & {
  readonly __typename?: 'Entry_Sections_Problem';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly eyebrow: Scalars['String']['output'];
  readonly fail_label: Maybe<Scalars['String']['output']>;
  readonly fail_value: Maybe<Scalars['String']['output']>;
  readonly headline: Scalars['String']['output'];
  readonly headline_accent: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly image: Maybe<Scalars['String']['output']>;
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly lead: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly ps_pain_points: Maybe<ReadonlyArray<Maybe<GridItem_PsPainPoints>>>;
  readonly published: Scalars['Boolean']['output'];
  readonly retake_label: Maybe<Scalars['String']['output']>;
  readonly retake_value: Maybe<Scalars['String']['output']>;
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly wait_label: Maybe<Scalars['String']['output']>;
  readonly wait_value: Maybe<Scalars['String']['output']>;
};


export type Entry_Sections_ProblemDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Sections_ProblemLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Sections_Steps = EntryInterface & {
  readonly __typename?: 'Entry_Sections_Steps';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly cta_label: Maybe<Scalars['String']['output']>;
  readonly cta_note: Maybe<Scalars['String']['output']>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly eyebrow: Scalars['String']['output'];
  readonly headline: Scalars['String']['output'];
  readonly headline_accent: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly st_steps: Maybe<ReadonlyArray<Maybe<GridItem_StSteps>>>;
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Entry_Sections_StepsDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Sections_StepsLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Sections_WhyChoose = EntryInterface & {
  readonly __typename?: 'Entry_Sections_WhyChoose';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly eyebrow: Scalars['String']['output'];
  readonly footnote: Maybe<Scalars['String']['output']>;
  readonly headline: Scalars['String']['output'];
  readonly headline_accent: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly lead: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly wc_rows: Maybe<ReadonlyArray<Maybe<GridItem_WcRows>>>;
};


export type Entry_Sections_WhyChooseDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Sections_WhyChooseLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Stats_Stat = EntryInterface & {
  readonly __typename?: 'Entry_Stats_Stat';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly format: LabeledValue;
  readonly id: Scalars['ID']['output'];
  readonly label: Scalars['String']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly suffix: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly value: Scalars['Float']['output'];
};


export type Entry_Stats_StatDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Stats_StatLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Entry_Testimonials_Testimonial = EntryInterface & {
  readonly __typename?: 'Entry_Testimonials_Testimonial';
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly exam: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly initial: Scalars['String']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly name: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly photo: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly quote: Scalars['String']['output'];
  readonly role: Maybe<Scalars['String']['output']>;
  readonly score: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Entry_Testimonials_TestimonialDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type Entry_Testimonials_TestimonialLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type Field = {
  readonly __typename?: 'Field';
  readonly config: Maybe<Scalars['Array']['output']>;
  readonly display: Scalars['String']['output'];
  readonly handle: Scalars['String']['output'];
  readonly if: Maybe<Scalars['Array']['output']>;
  readonly instructions: Maybe<Scalars['String']['output']>;
  readonly type: Scalars['String']['output'];
  readonly unless: Maybe<Scalars['Array']['output']>;
  readonly width: Maybe<Scalars['Int']['output']>;
};

export type Form = {
  readonly __typename?: 'Form';
  readonly fields: Maybe<ReadonlyArray<Maybe<Field>>>;
  readonly handle: Scalars['String']['output'];
  readonly honeypot: Maybe<Scalars['String']['output']>;
  readonly rules: Maybe<Scalars['Array']['output']>;
  readonly sections: Maybe<ReadonlyArray<Maybe<Section>>>;
  readonly title: Scalars['String']['output'];
};

export type GlobalSetInterface = {
  readonly handle: Scalars['String']['output'];
  readonly site: Site;
  readonly title: Scalars['String']['output'];
};

export type GlobalSet_Footer = GlobalSetInterface & {
  readonly __typename?: 'GlobalSet_Footer';
  readonly amazon_disclaimer: Maybe<Scalars['String']['output']>;
  readonly handle: Scalars['String']['output'];
  readonly personal_disclaimer: Maybe<Scalars['String']['output']>;
  readonly site: Site;
  readonly title: Scalars['String']['output'];
};

export type GlobalSet_Seo = GlobalSetInterface & {
  readonly __typename?: 'GlobalSet_Seo';
  readonly additional_info: Maybe<Scalars['String']['output']>;
  readonly contact_page: Maybe<Scalars['String']['output']>;
  readonly default_social_image: Maybe<AssetInterface>;
  readonly facebook: Maybe<Scalars['String']['output']>;
  readonly handle: Scalars['String']['output'];
  readonly instagram: Maybe<Scalars['String']['output']>;
  readonly linkedin: Maybe<Scalars['String']['output']>;
  readonly meta_description: Maybe<Scalars['String']['output']>;
  readonly og_description: Maybe<Scalars['String']['output']>;
  readonly og_image: Maybe<AssetInterface>;
  readonly og_image_alt: Maybe<Scalars['String']['output']>;
  readonly og_title: Maybe<Scalars['String']['output']>;
  readonly og_type: Maybe<LabeledValue>;
  readonly og_url: Maybe<Scalars['String']['output']>;
  readonly organization_address: Maybe<Scalars['String']['output']>;
  readonly organization_email: Maybe<Scalars['String']['output']>;
  readonly organization_logo: Maybe<AssetInterface>;
  readonly organization_name: Maybe<Scalars['String']['output']>;
  readonly organization_phone: Maybe<Scalars['String']['output']>;
  readonly organization_type: Maybe<Scalars['String']['output']>;
  readonly pinterest: Maybe<Scalars['String']['output']>;
  readonly seo_author: Maybe<User>;
  readonly seo_keywords: Maybe<Scalars['String']['output']>;
  readonly seo_locale: Maybe<Scalars['String']['output']>;
  readonly seo_title: Maybe<Scalars['String']['output']>;
  readonly site: Site;
  readonly site_name: Maybe<Scalars['String']['output']>;
  readonly social_links: Maybe<ReadonlyArray<Maybe<GridItem_SocialLinks>>>;
  readonly structured_data_enabled: Maybe<Scalars['Boolean']['output']>;
  readonly title: Scalars['String']['output'];
  readonly twitter_card_type: Maybe<LabeledValue>;
  readonly twitter_creator_handle: Maybe<Scalars['String']['output']>;
  readonly twitter_description: Maybe<Scalars['String']['output']>;
  readonly twitter_image: Maybe<AssetInterface>;
  readonly twitter_image_alt: Maybe<Scalars['String']['output']>;
  readonly twitter_site_handle: Maybe<Scalars['String']['output']>;
  readonly twitter_title: Maybe<Scalars['String']['output']>;
  readonly x: Maybe<Scalars['String']['output']>;
  readonly youtube: Maybe<Scalars['String']['output']>;
};

export type GlobalSet_Settings = GlobalSetInterface & {
  readonly __typename?: 'GlobalSet_Settings';
  readonly brand_contact_email: Maybe<Scalars['String']['output']>;
  readonly brand_mark: Scalars['String']['output'];
  readonly brand_name: Scalars['String']['output'];
  readonly brand_tagline: Maybe<Scalars['String']['output']>;
  readonly course_menu: Maybe<ReadonlyArray<Maybe<Sets_CourseMenu>>>;
  readonly featured_cta_label: Maybe<Scalars['String']['output']>;
  readonly featured_description: Maybe<Scalars['String']['output']>;
  readonly featured_eyebrow: Maybe<Scalars['String']['output']>;
  readonly featured_href: Maybe<Scalars['String']['output']>;
  readonly featured_title: Maybe<Scalars['String']['output']>;
  readonly featured_title_accent: Maybe<Scalars['String']['output']>;
  readonly footer_columns: Maybe<ReadonlyArray<Maybe<Sets_FooterColumns>>>;
  readonly footer_description: Maybe<Scalars['String']['output']>;
  readonly footer_legal: Maybe<Scalars['String']['output']>;
  readonly footer_social: Maybe<ReadonlyArray<Maybe<GridItem_FooterSocial>>>;
  readonly ga4_id: Maybe<Scalars['String']['output']>;
  readonly gtm_id: Maybe<Scalars['String']['output']>;
  readonly handle: Scalars['String']['output'];
  readonly hero_eyebrow: Maybe<Scalars['String']['output']>;
  readonly hero_headline: Scalars['String']['output'];
  readonly hero_headline_accent: Maybe<Scalars['String']['output']>;
  readonly hero_primary_cta: Maybe<Scalars['String']['output']>;
  readonly hero_secondary_cta: Maybe<Scalars['String']['output']>;
  readonly hero_secondary_href: Maybe<Scalars['String']['output']>;
  readonly hero_subheadline: Maybe<Scalars['String']['output']>;
  readonly hero_trust: Maybe<ReadonlyArray<Maybe<GridItem_HeroTrust>>>;
  readonly logo: Maybe<AssetInterface>;
  readonly meta_pixel_id: Maybe<Scalars['String']['output']>;
  readonly nav: Maybe<ReadonlyArray<Maybe<GridItem_Nav>>>;
  readonly site: Site;
  readonly site_icon: Maybe<AssetInterface>;
  readonly title: Scalars['String']['output'];
};

export type GlobalSet_TrackingCodeManager = GlobalSetInterface & {
  readonly __typename?: 'GlobalSet_TrackingCodeManager';
  readonly enabled: Maybe<Scalars['Boolean']['output']>;
  readonly handle: Scalars['String']['output'];
  readonly scripts: Maybe<ReadonlyArray<Maybe<GridItem_Scripts>>>;
  readonly site: Site;
  readonly title: Scalars['String']['output'];
};

export type GridItem_AbFamilies = {
  readonly __typename?: 'GridItem_AbFamilies';
  readonly ab_products: Maybe<ReadonlyArray<Maybe<GridItem_AbFamilies_AbProducts>>>;
  readonly body: Maybe<Scalars['String']['output']>;
  readonly eyebrow: Maybe<Scalars['String']['output']>;
  readonly family_id: Scalars['String']['output'];
  readonly hub_href: Maybe<Scalars['String']['output']>;
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly photo: Maybe<Scalars['String']['output']>;
};

export type GridItem_AbFamilies_AbProducts = {
  readonly __typename?: 'GridItem_AbFamilies_AbProducts';
  readonly blurb: Maybe<Scalars['String']['output']>;
  readonly href: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly stat: Maybe<Scalars['String']['output']>;
};

export type GridItem_AbFaq = {
  readonly __typename?: 'GridItem_AbFaq';
  readonly a: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly q: Scalars['String']['output'];
};

export type GridItem_AbHeroMicro = {
  readonly __typename?: 'GridItem_AbHeroMicro';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly text: Scalars['String']['output'];
  readonly tone: LabeledValue;
};

export type GridItem_AbPipeline = {
  readonly __typename?: 'GridItem_AbPipeline';
  readonly body: Maybe<Scalars['String']['output']>;
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly step: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
};

export type GridItem_AbPressLogos = {
  readonly __typename?: 'GridItem_AbPressLogos';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly style: LabeledValue;
};

export type GridItem_AbPrinciples = {
  readonly __typename?: 'GridItem_AbPrinciples';
  readonly body: Scalars['String']['output'];
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
};

export type GridItem_AbReceipts = {
  readonly __typename?: 'GridItem_AbReceipts';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly note: Maybe<Scalars['String']['output']>;
  readonly value: Scalars['String']['output'];
};

export type GridItem_AbStoryActs = {
  readonly __typename?: 'GridItem_AbStoryActs';
  readonly body: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly month: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly year: Scalars['String']['output'];
};

export type GridItem_AbTeam = {
  readonly __typename?: 'GridItem_AbTeam';
  readonly creds: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly photo: Maybe<Scalars['String']['output']>;
  readonly role: Scalars['String']['output'];
};

export type GridItem_AfFair = {
  readonly __typename?: 'GridItem_AfFair';
  readonly body: Scalars['String']['output'];
  readonly bold: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
};

export type GridItem_AfPerks = {
  readonly __typename?: 'GridItem_AfPerks';
  readonly body: Scalars['String']['output'];
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
};

export type GridItem_AfPersonas = {
  readonly __typename?: 'GridItem_AfPersonas';
  readonly body: Scalars['String']['output'];
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
};

export type GridItem_AfSteps = {
  readonly __typename?: 'GridItem_AfSteps';
  readonly body: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly step: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
};

export type GridItem_AuthorshipStats = {
  readonly __typename?: 'GridItem_AuthorshipStats';
  readonly emphasis: Maybe<Scalars['Boolean']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly value: Scalars['String']['output'];
};

export type GridItem_BoardComparatorRows = {
  readonly __typename?: 'GridItem_BoardComparatorRows';
  readonly aanp: Scalars['String']['output'];
  readonly ancc: Scalars['String']['output'];
  readonly attribute: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
};

export type GridItem_Body_Cohorts = {
  readonly __typename?: 'GridItem_Body_Cohorts';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly start_date: Scalars['String']['output'];
  readonly status: LabeledValue;
};

export type GridItem_Body_Levels = {
  readonly __typename?: 'GridItem_Body_Levels';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly note: Scalars['String']['output'];
};

export type GridItem_Body_Rows = {
  readonly __typename?: 'GridItem_Body_Rows';
  readonly critical: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly normal: Scalars['String']['output'];
};

export type GridItem_Body_Steps = {
  readonly __typename?: 'GridItem_Body_Steps';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly note: Scalars['String']['output'];
  readonly week: Scalars['String']['output'];
};

export type GridItem_Body_Tiers = {
  readonly __typename?: 'GridItem_Body_Tiers';
  readonly features: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly highlight: Maybe<Scalars['Boolean']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly price: Scalars['String']['output'];
  readonly tagline: Scalars['String']['output'];
};

export type GridItem_CaseStudies = {
  readonly __typename?: 'GridItem_CaseStudies';
  readonly after_score: Scalars['String']['output'];
  readonly before_score: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly photo: Maybe<Scalars['String']['output']>;
  readonly quote: Maybe<Scalars['String']['output']>;
  readonly student_name: Scalars['String']['output'];
  readonly weeks: Scalars['Int']['output'];
};

export type GridItem_CofCards = {
  readonly __typename?: 'GridItem_CofCards';
  readonly exam: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly rows: Maybe<ReadonlyArray<Maybe<GridItem_CofCards_Rows>>>;
  readonly total: Scalars['String']['output'];
};

export type GridItem_CofCards_Rows = {
  readonly __typename?: 'GridItem_CofCards_Rows';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly value: Scalars['String']['output'];
};

export type GridItem_ComparisonRows = {
  readonly __typename?: 'GridItem_ComparisonRows';
  readonly cells: Maybe<ReadonlyArray<Maybe<GridItem_ComparisonRows_Cells>>>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
};

export type GridItem_ComparisonRows_Cells = {
  readonly __typename?: 'GridItem_ComparisonRows_Cells';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly tier_id: Scalars['String']['output'];
  readonly value: Scalars['String']['output'];
};

export type GridItem_CourseMenu_Links = {
  readonly __typename?: 'GridItem_CourseMenu_Links';
  readonly href: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly meta: Maybe<Scalars['String']['output']>;
};

export type GridItem_CsLiveEvents = {
  readonly __typename?: 'GridItem_CsLiveEvents';
  readonly city: Maybe<Scalars['String']['output']>;
  readonly exam: Maybe<Scalars['String']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly score: Maybe<Scalars['String']['output']>;
  readonly time: Maybe<Scalars['String']['output']>;
};

export type GridItem_CsSchools = {
  readonly __typename?: 'GridItem_CsSchools';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly sub: Maybe<Scalars['String']['output']>;
};

export type GridItem_Curriculum_Modules = {
  readonly __typename?: 'GridItem_Curriculum_Modules';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly outcome_proof: Maybe<Scalars['String']['output']>;
  readonly price: Maybe<Scalars['Int']['output']>;
  readonly question_count: Maybe<Scalars['Int']['output']>;
  readonly slug: Scalars['String']['output'];
  readonly video_count: Maybe<Scalars['Int']['output']>;
};

export type GridItem_ExamDiffRows = {
  readonly __typename?: 'GridItem_ExamDiffRows';
  readonly attribute: Scalars['String']['output'];
  readonly exam_a: Scalars['String']['output'];
  readonly exam_b: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
};

export type GridItem_Faq = {
  readonly __typename?: 'GridItem_Faq';
  readonly answer: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly question: Scalars['String']['output'];
};

export type GridItem_FcTrustBullets = {
  readonly __typename?: 'GridItem_FcTrustBullets';
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
};

export type GridItem_FeatureGridFeatures = {
  readonly __typename?: 'GridItem_FeatureGridFeatures';
  readonly description: Maybe<Scalars['String']['output']>;
  readonly headline: Scalars['String']['output'];
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
};

export type GridItem_FgFeatures = {
  readonly __typename?: 'GridItem_FgFeatures';
  readonly description: Maybe<Scalars['String']['output']>;
  readonly headline: Scalars['String']['output'];
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
};

export type GridItem_FooterColumns_Links = {
  readonly __typename?: 'GridItem_FooterColumns_Links';
  readonly href: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
};

export type GridItem_FooterSocial = {
  readonly __typename?: 'GridItem_FooterSocial';
  readonly href: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly platform: LabeledValue;
};

export type GridItem_FsStats = {
  readonly __typename?: 'GridItem_FsStats';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly value: Scalars['String']['output'];
};

export type GridItem_FsSteps = {
  readonly __typename?: 'GridItem_FsSteps';
  readonly body: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly step: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
};

export type GridItem_FsTrust = {
  readonly __typename?: 'GridItem_FsTrust';
  readonly body: Scalars['String']['output'];
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
  readonly tone: LabeledValue;
};

export type GridItem_FsValues = {
  readonly __typename?: 'GridItem_FsValues';
  readonly body: Scalars['String']['output'];
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
};

export type GridItem_HeroStats = {
  readonly __typename?: 'GridItem_HeroStats';
  readonly emphasis: Maybe<Scalars['Boolean']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly value: Scalars['String']['output'];
};

export type GridItem_HeroTrust = {
  readonly __typename?: 'GridItem_HeroTrust';
  readonly icon: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly text: Scalars['String']['output'];
};

export type GridItem_HiwSteps = {
  readonly __typename?: 'GridItem_HiwSteps';
  readonly description: Maybe<Scalars['String']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly meta: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
};

export type GridItem_HmSections = {
  readonly __typename?: 'GridItem_HmSections';
  readonly enabled: Maybe<Scalars['Boolean']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly key: LabeledValue;
};

export type GridItem_HowItWorksSteps = {
  readonly __typename?: 'GridItem_HowItWorksSteps';
  readonly description: Maybe<Scalars['String']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly meta: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
};

export type GridItem_HowSteps = {
  readonly __typename?: 'GridItem_HowSteps';
  readonly body: Scalars['String']['output'];
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
};

export type GridItem_Instructors = {
  readonly __typename?: 'GridItem_Instructors';
  readonly bio: Maybe<Scalars['String']['output']>;
  readonly credentials: Maybe<Scalars['String']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly photo: Maybe<Scalars['String']['output']>;
  readonly profile_href: Maybe<Scalars['String']['output']>;
  readonly specialty: Maybe<Scalars['String']['output']>;
};

export type GridItem_Nav = {
  readonly __typename?: 'GridItem_Nav';
  readonly href: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
};

export type GridItem_NgnCards = {
  readonly __typename?: 'GridItem_NgnCards';
  readonly bank_count: Maybe<Scalars['String']['output']>;
  readonly bowtie_condition: Maybe<Scalars['String']['output']>;
  readonly category: Maybe<Scalars['String']['output']>;
  readonly cloze_blanks: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly cloze_chips: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly cloze_sentence: Maybe<Scalars['String']['output']>;
  readonly cluster_steps: Maybe<ReadonlyArray<Maybe<GridItem_NgnCards_ClusterSteps>>>;
  readonly highlight_text: Maybe<Scalars['String']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly item_type_label: Scalars['String']['output'];
  readonly layout: LabeledValue;
  readonly matrix_columns: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly matrix_rows: Maybe<ReadonlyArray<Maybe<GridItem_NgnCards_MatrixRows>>>;
  readonly options: Maybe<ReadonlyArray<Maybe<GridItem_NgnCards_Options>>>;
  readonly rationale: Scalars['String']['output'];
  readonly stem: Scalars['String']['output'];
  readonly trend_series: Maybe<ReadonlyArray<Maybe<GridItem_NgnCards_TrendSeries>>>;
};

export type GridItem_NgnCards_ClusterSteps = {
  readonly __typename?: 'GridItem_NgnCards_ClusterSteps';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly outcome: Maybe<Scalars['String']['output']>;
};

export type GridItem_NgnCards_MatrixRows = {
  readonly __typename?: 'GridItem_NgnCards_MatrixRows';
  readonly correct_column: Maybe<Scalars['Int']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
};

export type GridItem_NgnCards_Options = {
  readonly __typename?: 'GridItem_NgnCards_Options';
  readonly correct: Maybe<Scalars['Boolean']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly text: Scalars['String']['output'];
};

export type GridItem_NgnCards_TrendSeries = {
  readonly __typename?: 'GridItem_NgnCards_TrendSeries';
  readonly flag: Maybe<Scalars['Boolean']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly time: Scalars['String']['output'];
  readonly value: Scalars['String']['output'];
};

export type GridItem_OcItems = {
  readonly __typename?: 'GridItem_OcItems';
  readonly body: Scalars['String']['output'];
  readonly headline: Scalars['String']['output'];
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly stat: Scalars['String']['output'];
  readonly stat_label: Maybe<Scalars['String']['output']>;
};

export type GridItem_PassFeedEvents = {
  readonly __typename?: 'GridItem_PassFeedEvents';
  readonly city: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly outcome: Scalars['String']['output'];
  readonly time: Scalars['String']['output'];
};

export type GridItem_PfEvents = {
  readonly __typename?: 'GridItem_PfEvents';
  readonly city: Maybe<Scalars['String']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly outcome: Scalars['String']['output'];
  readonly time: Maybe<Scalars['String']['output']>;
};

export type GridItem_PpFocus = {
  readonly __typename?: 'GridItem_PpFocus';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly value: Scalars['Int']['output'];
};

export type GridItem_PricingTiers = {
  readonly __typename?: 'GridItem_PricingTiers';
  readonly badge: Maybe<LabeledValue>;
  readonly cta_action: LabeledValue;
  readonly cta_href: Maybe<Scalars['String']['output']>;
  readonly cta_label: Scalars['String']['output'];
  readonly description: Maybe<Scalars['String']['output']>;
  readonly features: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly prices: Maybe<ReadonlyArray<Maybe<GridItem_PricingTiers_Prices>>>;
  readonly recommended_duration: LabeledValue;
  readonly recommended_for: Maybe<Scalars['String']['output']>;
  readonly tier_id: Scalars['String']['output'];
  readonly trust_badges: Maybe<ReadonlyArray<Maybe<LabeledValue>>>;
};

export type GridItem_PricingTiers_Prices = {
  readonly __typename?: 'GridItem_PricingTiers_Prices';
  readonly duration: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly original: Maybe<Scalars['Int']['output']>;
  readonly sale: Scalars['Int']['output'];
};

export type GridItem_PsPainPoints = {
  readonly __typename?: 'GridItem_PsPainPoints';
  readonly body: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
};

export type GridItem_RelatedCourses = {
  readonly __typename?: 'GridItem_RelatedCourses';
  readonly blurb: Maybe<Scalars['String']['output']>;
  readonly course: EntryInterface;
  readonly id: Maybe<Scalars['String']['output']>;
};

export type GridItem_RetakeItems = {
  readonly __typename?: 'GridItem_RetakeItems';
  readonly amount: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly tone: Maybe<LabeledValue>;
};

export type GridItem_Reviewers = {
  readonly __typename?: 'GridItem_Reviewers';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly reviewed_at: Scalars['String']['output'];
  readonly reviewer: EntryInterface;
};


export type GridItem_ReviewersReviewed_AtArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type GridItem_SchoolCutoffsSchools = {
  readonly __typename?: 'GridItem_SchoolCutoffsSchools';
  readonly cutoff: Scalars['Int']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly location: Scalars['String']['output'];
  readonly note: Maybe<Scalars['String']['output']>;
  readonly program_label: Scalars['String']['output'];
  readonly school: Scalars['String']['output'];
  readonly tier: LabeledValue;
};

export type GridItem_Scripts = {
  readonly __typename?: 'GridItem_Scripts';
  readonly enabled: Scalars['Boolean']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly position: LabeledValue;
  readonly script: Code;
};

export type GridItem_SeCards = {
  readonly __typename?: 'GridItem_SeCards';
  readonly badge: Maybe<Scalars['String']['output']>;
  readonly bullets: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly card_stats: Maybe<ReadonlyArray<Maybe<GridItem_SeCards_CardStats>>>;
  readonly cta_label: Maybe<Scalars['String']['output']>;
  readonly description: Maybe<Scalars['String']['output']>;
  readonly eyebrow: Maybe<Scalars['String']['output']>;
  readonly href: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly image: Maybe<Scalars['String']['output']>;
  readonly image_alt: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
};

export type GridItem_SeCards_CardStats = {
  readonly __typename?: 'GridItem_SeCards_CardStats';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly value: Scalars['String']['output'];
};

export type GridItem_SocialLinks = {
  readonly __typename?: 'GridItem_SocialLinks';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly platform: Maybe<Scalars['String']['output']>;
  readonly platform_url: Maybe<Scalars['String']['output']>;
};

export type GridItem_SpecialtyTabs = {
  readonly __typename?: 'GridItem_SpecialtyTabs';
  readonly board: LabeledValue;
  readonly course: EntryInterface;
  readonly description: Maybe<Scalars['String']['output']>;
  readonly href: Maybe<Scalars['String']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly price_from: Maybe<Scalars['Int']['output']>;
  readonly questions_count: Maybe<Scalars['Int']['output']>;
  readonly stats: Maybe<ReadonlyArray<Maybe<GridItem_SpecialtyTabs_Stats>>>;
  readonly tab_id: LabeledValue;
};

export type GridItem_SpecialtyTabs_Stats = {
  readonly __typename?: 'GridItem_SpecialtyTabs_Stats';
  readonly emphasis: Maybe<Scalars['Boolean']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly value: Scalars['String']['output'];
};

export type GridItem_StSteps = {
  readonly __typename?: 'GridItem_StSteps';
  readonly body: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly n: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
};

export type GridItem_Stats = {
  readonly __typename?: 'GridItem_Stats';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly value: Scalars['String']['output'];
};

export type GridItem_StatsStrip = {
  readonly __typename?: 'GridItem_StatsStrip';
  readonly emphasis: Maybe<Scalars['Boolean']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly value: Scalars['String']['output'];
};

export type GridItem_SubProductCards = {
  readonly __typename?: 'GridItem_SubProductCards';
  readonly course: EntryInterface;
  readonly description: Maybe<Scalars['String']['output']>;
  readonly features: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly highlight: Maybe<Scalars['String']['output']>;
  readonly href: Maybe<Scalars['String']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly price_from: Maybe<Scalars['Int']['output']>;
  readonly title: Scalars['String']['output'];
};

export type GridItem_SubjectMatrixSubjects = {
  readonly __typename?: 'GridItem_SubjectMatrixSubjects';
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly meta: Scalars['String']['output'];
  readonly name: Scalars['String']['output'];
  readonly question_count: Scalars['String']['output'];
  readonly school_note: Maybe<Scalars['String']['output']>;
  readonly tested: Scalars['String']['output'];
  readonly video_hours: Scalars['String']['output'];
};

export type GridItem_TestimonialsBlockItems = {
  readonly __typename?: 'GridItem_TestimonialsBlockItems';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly outcome: Scalars['String']['output'];
  readonly quote: Scalars['String']['output'];
  readonly rating: Maybe<Scalars['Int']['output']>;
  readonly role: Scalars['String']['output'];
};

export type GridItem_TstItems = {
  readonly __typename?: 'GridItem_TstItems';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly outcome: Maybe<Scalars['String']['output']>;
  readonly quote: Scalars['String']['output'];
  readonly rating: Maybe<Scalars['Int']['output']>;
  readonly role: Maybe<Scalars['String']['output']>;
};

export type GridItem_WcBenefits = {
  readonly __typename?: 'GridItem_WcBenefits';
  readonly explainer: Maybe<Scalars['String']['output']>;
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly outcome: Scalars['String']['output'];
};

export type GridItem_WcRows = {
  readonly __typename?: 'GridItem_WcRows';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly others: LabeledValue;
};

export type GridItem_WhoforPersonas = {
  readonly __typename?: 'GridItem_WhoforPersonas';
  readonly description: Maybe<Scalars['String']['output']>;
  readonly headline: Scalars['String']['output'];
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly recommended_label: Scalars['String']['output'];
  readonly recommended_tier_id: Scalars['String']['output'];
};

export type GridItem_WhyChooseBenefits = {
  readonly __typename?: 'GridItem_WhyChooseBenefits';
  readonly explainer: Maybe<Scalars['String']['output']>;
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly outcome: Scalars['String']['output'];
};

export type LabeledValue = {
  readonly __typename?: 'LabeledValue';
  readonly label: Maybe<Scalars['String']['output']>;
  readonly value: Maybe<Scalars['String']['output']>;
};

export type LinkValue = {
  readonly __typename?: 'LinkValue';
  readonly title: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};

export type NavBasicPage_Footer = NavPage_Footer & PageInterface & {
  readonly __typename?: 'NavBasicPage_Footer';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly title: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};

export type NavBasicPage_Header = NavPage_Header & PageInterface & {
  readonly __typename?: 'NavBasicPage_Header';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly title: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};

export type NavEntryPage_Footer_Pages_About = EntryInterface & NavPage_Footer & PageInterface & {
  readonly __typename?: 'NavEntryPage_Footer_Pages_About';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly ab_families: Maybe<ReadonlyArray<Maybe<GridItem_AbFamilies>>>;
  readonly ab_faq: Maybe<ReadonlyArray<Maybe<GridItem_AbFaq>>>;
  readonly ab_guarantee_bullets: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly ab_hero_micro: Maybe<ReadonlyArray<Maybe<GridItem_AbHeroMicro>>>;
  readonly ab_letter_paras: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly ab_pipeline: Maybe<ReadonlyArray<Maybe<GridItem_AbPipeline>>>;
  readonly ab_press_logos: Maybe<ReadonlyArray<Maybe<GridItem_AbPressLogos>>>;
  readonly ab_principles: Maybe<ReadonlyArray<Maybe<GridItem_AbPrinciples>>>;
  readonly ab_receipts: Maybe<ReadonlyArray<Maybe<GridItem_AbReceipts>>>;
  readonly ab_story_acts: Maybe<ReadonlyArray<Maybe<GridItem_AbStoryActs>>>;
  readonly ab_team: Maybe<ReadonlyArray<Maybe<GridItem_AbTeam>>>;
  readonly ab_trust_props: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly faq_aside_note: Maybe<Scalars['String']['output']>;
  readonly faq_contact_email: Maybe<Scalars['String']['output']>;
  readonly faq_eyebrow: Scalars['String']['output'];
  readonly faq_headline: Scalars['String']['output'];
  readonly faq_headline_accent: Maybe<Scalars['String']['output']>;
  readonly finalcta_eyebrow: Scalars['String']['output'];
  readonly finalcta_headline: Scalars['String']['output'];
  readonly finalcta_headline_accent: Maybe<Scalars['String']['output']>;
  readonly finalcta_image: Maybe<Scalars['String']['output']>;
  readonly finalcta_lead: Maybe<Scalars['String']['output']>;
  readonly finalcta_primary_label: Maybe<Scalars['String']['output']>;
  readonly finalcta_secondary_href: Maybe<Scalars['String']['output']>;
  readonly finalcta_secondary_label: Maybe<Scalars['String']['output']>;
  readonly finalcta_tertiary_href: Maybe<Scalars['String']['output']>;
  readonly finalcta_tertiary_label: Maybe<Scalars['String']['output']>;
  readonly guarantee_eyebrow: Scalars['String']['output'];
  readonly guarantee_footnote: Maybe<Scalars['String']['output']>;
  readonly guarantee_headline: Scalars['String']['output'];
  readonly guarantee_headline_accent: Maybe<Scalars['String']['output']>;
  readonly guarantee_seal_text: Maybe<Scalars['String']['output']>;
  readonly hero_eyebrow: Scalars['String']['output'];
  readonly hero_h1_accent: Maybe<Scalars['String']['output']>;
  readonly hero_h1_post: Maybe<Scalars['String']['output']>;
  readonly hero_h1_pre: Scalars['String']['output'];
  readonly hero_image: Maybe<Scalars['String']['output']>;
  readonly hero_lead: Scalars['String']['output'];
  readonly hero_primary_label: Scalars['String']['output'];
  readonly hero_quote_text: Maybe<Scalars['String']['output']>;
  readonly hero_secondary_href: Maybe<Scalars['String']['output']>;
  readonly hero_secondary_label: Maybe<Scalars['String']['output']>;
  readonly hero_stat_label: Maybe<Scalars['String']['output']>;
  readonly hero_stat_value: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly letter_caption: Maybe<Scalars['String']['output']>;
  readonly letter_eyebrow: Maybe<Scalars['String']['output']>;
  readonly letter_headline: Maybe<Scalars['String']['output']>;
  readonly letter_headline_accent: Maybe<Scalars['String']['output']>;
  readonly letter_location_date: Maybe<Scalars['String']['output']>;
  readonly letter_portrait: Maybe<Scalars['String']['output']>;
  readonly letter_signature_credentials: Maybe<Scalars['String']['output']>;
  readonly letter_signature_names: Maybe<Scalars['String']['output']>;
  readonly letter_stamp: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly methodology_eyebrow: Scalars['String']['output'];
  readonly methodology_headline: Scalars['String']['output'];
  readonly methodology_headline_accent: Maybe<Scalars['String']['output']>;
  readonly methodology_lead: Maybe<Scalars['String']['output']>;
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly press_eyebrow: Scalars['String']['output'];
  readonly press_subline: Maybe<Scalars['String']['output']>;
  readonly principles_eyebrow: Scalars['String']['output'];
  readonly principles_headline: Scalars['String']['output'];
  readonly principles_headline_accent: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly programs_body: Maybe<Scalars['String']['output']>;
  readonly programs_cta_href: Maybe<Scalars['String']['output']>;
  readonly programs_cta_label: Maybe<Scalars['String']['output']>;
  readonly programs_eyebrow: Scalars['String']['output'];
  readonly programs_headline: Scalars['String']['output'];
  readonly programs_headline_accent: Maybe<Scalars['String']['output']>;
  readonly published: Scalars['Boolean']['output'];
  readonly receipts_eyebrow: Scalars['String']['output'];
  readonly receipts_footnote: Maybe<Scalars['String']['output']>;
  readonly receipts_headline: Scalars['String']['output'];
  readonly receipts_headline_accent: Maybe<Scalars['String']['output']>;
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly story_eyebrow: Scalars['String']['output'];
  readonly story_headline: Scalars['String']['output'];
  readonly story_headline_accent: Maybe<Scalars['String']['output']>;
  readonly team_eyebrow: Scalars['String']['output'];
  readonly team_headline: Scalars['String']['output'];
  readonly team_headline_accent: Maybe<Scalars['String']['output']>;
  readonly team_lead: Maybe<Scalars['String']['output']>;
  readonly testimonials_eyebrow: Scalars['String']['output'];
  readonly testimonials_headline: Scalars['String']['output'];
  readonly testimonials_headline_accent: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
  readonly trust_rating: Scalars['String']['output'];
  readonly trust_rating_label: Maybe<Scalars['String']['output']>;
  readonly trust_review_count: Maybe<Scalars['String']['output']>;
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly video_chapters: Maybe<Scalars['String']['output']>;
  readonly video_duration: Maybe<Scalars['String']['output']>;
  readonly video_eyebrow: Scalars['String']['output'];
  readonly video_headline: Scalars['String']['output'];
  readonly video_headline_accent: Maybe<Scalars['String']['output']>;
  readonly video_lead: Maybe<Scalars['String']['output']>;
  readonly video_poster: Maybe<Scalars['String']['output']>;
};


export type NavEntryPage_Footer_Pages_AboutDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type NavEntryPage_Footer_Pages_AboutLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type NavEntryPage_Footer_Pages_Affiliates = EntryInterface & NavPage_Footer & PageInterface & {
  readonly __typename?: 'NavEntryPage_Footer_Pages_Affiliates';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly af_fair: Maybe<ReadonlyArray<Maybe<GridItem_AfFair>>>;
  readonly af_perks: Maybe<ReadonlyArray<Maybe<GridItem_AfPerks>>>;
  readonly af_personas: Maybe<ReadonlyArray<Maybe<GridItem_AfPersonas>>>;
  readonly af_steps: Maybe<ReadonlyArray<Maybe<GridItem_AfSteps>>>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly fairprint_heading: Scalars['String']['output'];
  readonly final_body: Scalars['String']['output'];
  readonly final_email_href: Maybe<Scalars['String']['output']>;
  readonly final_email_label: Maybe<Scalars['String']['output']>;
  readonly final_headline: Scalars['String']['output'];
  readonly final_headline_accent: Maybe<Scalars['String']['output']>;
  readonly final_secondary_href: Maybe<Scalars['String']['output']>;
  readonly final_secondary_label: Maybe<Scalars['String']['output']>;
  readonly hero_eyebrow: Scalars['String']['output'];
  readonly hero_h1: Scalars['String']['output'];
  readonly hero_h1_accent: Maybe<Scalars['String']['output']>;
  readonly hero_lead: Scalars['String']['output'];
  readonly hero_primary_href: Scalars['String']['output'];
  readonly hero_primary_label: Scalars['String']['output'];
  readonly hero_secondary_href: Scalars['String']['output'];
  readonly hero_secondary_label: Scalars['String']['output'];
  readonly how_eyebrow: Scalars['String']['output'];
  readonly how_headline: Scalars['String']['output'];
  readonly how_headline_accent: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly whofor_eyebrow: Scalars['String']['output'];
  readonly whofor_headline: Scalars['String']['output'];
  readonly whofor_headline_accent: Maybe<Scalars['String']['output']>;
};


export type NavEntryPage_Footer_Pages_AffiliatesDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type NavEntryPage_Footer_Pages_AffiliatesLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type NavEntryPage_Footer_Pages_ForSchools = EntryInterface & NavPage_Footer & PageInterface & {
  readonly __typename?: 'NavEntryPage_Footer_Pages_ForSchools';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly contact_body: Scalars['String']['output'];
  readonly contact_email_href: Maybe<Scalars['String']['output']>;
  readonly contact_email_label: Maybe<Scalars['String']['output']>;
  readonly contact_eyebrow: Scalars['String']['output'];
  readonly contact_footnote: Maybe<Scalars['String']['output']>;
  readonly contact_headline: Scalars['String']['output'];
  readonly contact_headline_accent: Maybe<Scalars['String']['output']>;
  readonly contact_secondary_href: Maybe<Scalars['String']['output']>;
  readonly contact_secondary_label: Maybe<Scalars['String']['output']>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly fs_stats: Maybe<ReadonlyArray<Maybe<GridItem_FsStats>>>;
  readonly fs_steps: Maybe<ReadonlyArray<Maybe<GridItem_FsSteps>>>;
  readonly fs_trust: Maybe<ReadonlyArray<Maybe<GridItem_FsTrust>>>;
  readonly fs_values: Maybe<ReadonlyArray<Maybe<GridItem_FsValues>>>;
  readonly hero_eyebrow: Scalars['String']['output'];
  readonly hero_h1: Scalars['String']['output'];
  readonly hero_h1_accent: Maybe<Scalars['String']['output']>;
  readonly hero_lead: Scalars['String']['output'];
  readonly hero_primary_href: Scalars['String']['output'];
  readonly hero_primary_label: Scalars['String']['output'];
  readonly hero_secondary_href: Scalars['String']['output'];
  readonly hero_secondary_label: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly process_eyebrow: Scalars['String']['output'];
  readonly process_headline: Scalars['String']['output'];
  readonly process_headline_accent: Maybe<Scalars['String']['output']>;
  readonly process_lead: Maybe<Scalars['String']['output']>;
  readonly published: Scalars['Boolean']['output'];
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly valueprops_eyebrow: Scalars['String']['output'];
  readonly valueprops_headline: Scalars['String']['output'];
  readonly valueprops_headline_accent: Maybe<Scalars['String']['output']>;
};


export type NavEntryPage_Footer_Pages_ForSchoolsDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type NavEntryPage_Footer_Pages_ForSchoolsLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type NavEntryPage_Footer_Pages_Home = EntryInterface & NavPage_Footer & PageInterface & {
  readonly __typename?: 'NavEntryPage_Footer_Pages_Home';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly hero_eyebrow: Maybe<Scalars['String']['output']>;
  readonly hero_headline: Maybe<Scalars['String']['output']>;
  readonly hero_headline_accent: Maybe<Scalars['String']['output']>;
  readonly hero_primary_cta: Maybe<Scalars['String']['output']>;
  readonly hero_secondary_cta: Maybe<Scalars['String']['output']>;
  readonly hero_secondary_href: Maybe<Scalars['String']['output']>;
  readonly hero_subheadline: Maybe<Scalars['String']['output']>;
  readonly hm_sections: Maybe<ReadonlyArray<Maybe<GridItem_HmSections>>>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type NavEntryPage_Footer_Pages_HomeDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type NavEntryPage_Footer_Pages_HomeLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type NavEntryPage_Footer_Pages_NclexHub = EntryInterface & NavPage_Footer & PageInterface & {
  readonly __typename?: 'NavEntryPage_Footer_Pages_NclexHub';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly cof_cards: Maybe<ReadonlyArray<Maybe<GridItem_CofCards>>>;
  readonly cof_eyebrow: Maybe<Scalars['String']['output']>;
  readonly cof_headline: Scalars['String']['output'];
  readonly cof_headline_accent: Maybe<Scalars['String']['output']>;
  readonly cof_lead: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly cta_eyebrow: Maybe<Scalars['String']['output']>;
  readonly cta_footnote: Maybe<Scalars['String']['output']>;
  readonly cta_headline: Scalars['String']['output'];
  readonly cta_headline_accent: Maybe<Scalars['String']['output']>;
  readonly cta_lead: Maybe<Scalars['String']['output']>;
  readonly cta_pn_eyebrow: Maybe<Scalars['String']['output']>;
  readonly cta_pn_stats_suffix: Maybe<Scalars['String']['output']>;
  readonly cta_pn_title: Maybe<Scalars['String']['output']>;
  readonly cta_rn_eyebrow: Maybe<Scalars['String']['output']>;
  readonly cta_rn_stats_suffix: Maybe<Scalars['String']['output']>;
  readonly cta_rn_title: Maybe<Scalars['String']['output']>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly faq: Maybe<ReadonlyArray<Maybe<GridItem_Faq>>>;
  readonly fg_eyebrow: Maybe<Scalars['String']['output']>;
  readonly fg_features: Maybe<ReadonlyArray<Maybe<GridItem_FgFeatures>>>;
  readonly fg_headline: Scalars['String']['output'];
  readonly fg_headline_accent: Maybe<Scalars['String']['output']>;
  readonly fg_subline: Maybe<Scalars['String']['output']>;
  readonly hero_cta_caption: Maybe<Scalars['String']['output']>;
  readonly hero_eyebrow: Maybe<Scalars['String']['output']>;
  readonly hero_h: Scalars['String']['output'];
  readonly hero_h_accent: Maybe<Scalars['String']['output']>;
  readonly hero_lead: Maybe<Scalars['String']['output']>;
  readonly hero_rating_caption: Maybe<Scalars['String']['output']>;
  readonly hero_rating_value: Maybe<Scalars['String']['output']>;
  readonly hero_stats: Maybe<ReadonlyArray<Maybe<GridItem_HeroStats>>>;
  readonly hiw_eyebrow: Maybe<Scalars['String']['output']>;
  readonly hiw_headline: Maybe<Scalars['String']['output']>;
  readonly hiw_headline_accent: Maybe<Scalars['String']['output']>;
  readonly hiw_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly hiw_steps: Maybe<ReadonlyArray<Maybe<GridItem_HiwSteps>>>;
  readonly hiw_subline: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly ngn_eyebrow: Maybe<Scalars['String']['output']>;
  readonly ngn_headline: Maybe<Scalars['String']['output']>;
  readonly ngn_headline_accent: Maybe<Scalars['String']['output']>;
  readonly ngn_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly ngn_subline: Maybe<Scalars['String']['output']>;
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly pf_events: Maybe<ReadonlyArray<Maybe<GridItem_PfEvents>>>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly se_cards: Maybe<ReadonlyArray<Maybe<GridItem_SeCards>>>;
  readonly se_eyebrow: Maybe<Scalars['String']['output']>;
  readonly se_headline: Scalars['String']['output'];
  readonly se_subline: Maybe<Scalars['String']['output']>;
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly tst_eyebrow: Maybe<Scalars['String']['output']>;
  readonly tst_headline: Maybe<Scalars['String']['output']>;
  readonly tst_headline_accent: Maybe<Scalars['String']['output']>;
  readonly tst_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly tst_items: Maybe<ReadonlyArray<Maybe<GridItem_TstItems>>>;
  readonly tst_subline: Maybe<Scalars['String']['output']>;
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly wc_benefits: Maybe<ReadonlyArray<Maybe<GridItem_WcBenefits>>>;
  readonly wc_eyebrow: Maybe<Scalars['String']['output']>;
  readonly wc_headline: Maybe<Scalars['String']['output']>;
  readonly wc_headline_accent: Maybe<Scalars['String']['output']>;
  readonly wc_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly wc_subline: Maybe<Scalars['String']['output']>;
};


export type NavEntryPage_Footer_Pages_NclexHubDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type NavEntryPage_Footer_Pages_NclexHubLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type NavEntryPage_Footer_Pages_PageSeo = EntryInterface & NavPage_Footer & PageInterface & {
  readonly __typename?: 'NavEntryPage_Footer_Pages_PageSeo';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type NavEntryPage_Footer_Pages_PageSeoDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type NavEntryPage_Footer_Pages_PageSeoLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type NavEntryPage_Footer_Pages_Refund = EntryInterface & NavPage_Footer & PageInterface & {
  readonly __typename?: 'NavEntryPage_Footer_Pages_Refund';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly covered: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly final_body: Scalars['String']['output'];
  readonly final_email_href: Maybe<Scalars['String']['output']>;
  readonly final_email_label: Maybe<Scalars['String']['output']>;
  readonly final_headline: Scalars['String']['output'];
  readonly final_headline_accent: Maybe<Scalars['String']['output']>;
  readonly final_signup_label: Scalars['String']['output'];
  readonly fineprint_eyebrow: Scalars['String']['output'];
  readonly fineprint_headline: Scalars['String']['output'];
  readonly fineprint_headline_accent: Maybe<Scalars['String']['output']>;
  readonly fineprint_lead: Maybe<Scalars['String']['output']>;
  readonly guarantee_body: Scalars['String']['output'];
  readonly guarantee_cta_1_href: Maybe<Scalars['String']['output']>;
  readonly guarantee_cta_1_label: Maybe<Scalars['String']['output']>;
  readonly guarantee_cta_2_href: Maybe<Scalars['String']['output']>;
  readonly guarantee_cta_2_label: Maybe<Scalars['String']['output']>;
  readonly guarantee_eyebrow: Scalars['String']['output'];
  readonly guarantee_headline: Scalars['String']['output'];
  readonly guarantee_headline_accent: Maybe<Scalars['String']['output']>;
  readonly hero_eyebrow: Scalars['String']['output'];
  readonly hero_h1: Scalars['String']['output'];
  readonly hero_h1_accent: Maybe<Scalars['String']['output']>;
  readonly hero_lead: Scalars['String']['output'];
  readonly hero_primary_href: Scalars['String']['output'];
  readonly hero_primary_label: Scalars['String']['output'];
  readonly hero_secondary_href: Scalars['String']['output'];
  readonly hero_secondary_label: Scalars['String']['output'];
  readonly hero_trust_line: Maybe<Scalars['String']['output']>;
  readonly how_eyebrow: Scalars['String']['output'];
  readonly how_headline: Scalars['String']['output'];
  readonly how_headline_accent: Maybe<Scalars['String']['output']>;
  readonly how_steps: Maybe<ReadonlyArray<Maybe<GridItem_HowSteps>>>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly not_covered: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type NavEntryPage_Footer_Pages_RefundDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type NavEntryPage_Footer_Pages_RefundLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type NavEntryPage_Header_Courses_Course = EntryInterface & NavPage_Header & PageInterface & {
  readonly __typename?: 'NavEntryPage_Header_Courses_Course';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly authorship_eyebrow: Maybe<Scalars['String']['output']>;
  readonly authorship_headline: Maybe<Scalars['String']['output']>;
  readonly authorship_headline_accent: Maybe<Scalars['String']['output']>;
  readonly authorship_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly authorship_qc_steps: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly authorship_stats: Maybe<ReadonlyArray<Maybe<GridItem_AuthorshipStats>>>;
  readonly authorship_subline: Maybe<Scalars['String']['output']>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly board_comparator_headline: Maybe<Scalars['String']['output']>;
  readonly board_comparator_rows: Maybe<ReadonlyArray<Maybe<GridItem_BoardComparatorRows>>>;
  readonly career_avg_salary_lift: Maybe<Scalars['String']['output']>;
  readonly career_bullets: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly career_description: Maybe<Scalars['String']['output']>;
  readonly career_headline: Maybe<Scalars['String']['output']>;
  readonly case_studies: Maybe<ReadonlyArray<Maybe<GridItem_CaseStudies>>>;
  readonly ce_accreditation: Maybe<Scalars['String']['output']>;
  readonly ce_badge_image_alt: Maybe<Scalars['String']['output']>;
  readonly ce_contact_hours: Maybe<Scalars['Float']['output']>;
  readonly collection: Collection;
  readonly color: LabeledValue;
  readonly comparison_rows: Maybe<ReadonlyArray<Maybe<GridItem_ComparisonRows>>>;
  readonly curriculum: Maybe<ReadonlyArray<Maybe<Sets_Curriculum>>>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly employer_bullets: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly employer_description: Maybe<Scalars['String']['output']>;
  readonly employer_download_href: Maybe<Scalars['String']['output']>;
  readonly employer_download_label: Maybe<Scalars['String']['output']>;
  readonly employer_headline: Maybe<Scalars['String']['output']>;
  readonly enable_structured_data: Maybe<Scalars['Boolean']['output']>;
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly exam_diff_a_name: Maybe<Scalars['String']['output']>;
  readonly exam_diff_b_name: Maybe<Scalars['String']['output']>;
  readonly exam_diff_headline: Maybe<Scalars['String']['output']>;
  readonly exam_diff_rows: Maybe<ReadonlyArray<Maybe<GridItem_ExamDiffRows>>>;
  readonly exit_disclaimer: Maybe<Scalars['String']['output']>;
  readonly exit_discount_pct: Maybe<Scalars['Int']['output']>;
  readonly exit_headline: Maybe<Scalars['String']['output']>;
  readonly exit_offer_label: Maybe<Scalars['String']['output']>;
  readonly faq: Maybe<ReadonlyArray<Maybe<GridItem_Faq>>>;
  readonly feature_grid_eyebrow: Maybe<Scalars['String']['output']>;
  readonly feature_grid_features: Maybe<ReadonlyArray<Maybe<GridItem_FeatureGridFeatures>>>;
  readonly feature_grid_headline: Maybe<Scalars['String']['output']>;
  readonly feature_grid_headline_accent: Maybe<Scalars['String']['output']>;
  readonly feature_grid_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly feature_grid_subline: Maybe<Scalars['String']['output']>;
  readonly guarantee_badge_text: Maybe<Scalars['String']['output']>;
  readonly guarantee_bullets: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly guarantee_eligibility: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly guarantee_headline: Maybe<Scalars['String']['output']>;
  readonly hero_badges: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
  readonly hero_credibility_subline: Scalars['String']['output'];
  readonly hero_eyebrow: Maybe<Scalars['String']['output']>;
  readonly hero_free_trial_headline: Maybe<Scalars['String']['output']>;
  readonly hero_free_trial_sublabel: Maybe<Scalars['String']['output']>;
  readonly hero_h1: Scalars['String']['output'];
  readonly hero_h1_accent: Maybe<Scalars['String']['output']>;
  readonly hero_primary_action: LabeledValue;
  readonly hero_primary_href: Maybe<Scalars['String']['output']>;
  readonly hero_primary_label: Scalars['String']['output'];
  readonly hero_secondary_action: LabeledValue;
  readonly hero_secondary_href: Maybe<Scalars['String']['output']>;
  readonly hero_secondary_label: Scalars['String']['output'];
  readonly hero_video_poster: Maybe<Scalars['String']['output']>;
  readonly hero_video_url: Maybe<Scalars['String']['output']>;
  readonly how_it_works_cta_label: Maybe<Scalars['String']['output']>;
  readonly how_it_works_eyebrow: Maybe<Scalars['String']['output']>;
  readonly how_it_works_headline: Maybe<Scalars['String']['output']>;
  readonly how_it_works_headline_accent: Maybe<Scalars['String']['output']>;
  readonly how_it_works_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly how_it_works_steps: Maybe<ReadonlyArray<Maybe<GridItem_HowItWorksSteps>>>;
  readonly how_it_works_subline: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly instructors: Maybe<ReadonlyArray<Maybe<GridItem_Instructors>>>;
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly og_description: Maybe<Scalars['String']['output']>;
  readonly og_image: Maybe<AssetInterface>;
  readonly og_image_alt: Maybe<Scalars['String']['output']>;
  readonly og_title: Maybe<Scalars['String']['output']>;
  readonly og_type: Maybe<LabeledValue>;
  readonly og_url: Maybe<Scalars['String']['output']>;
  readonly parent: Maybe<EntryInterface>;
  readonly parent_course: Maybe<EntryInterface>;
  readonly pass_feed_events: Maybe<ReadonlyArray<Maybe<GridItem_PassFeedEvents>>>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly pricing_tiers: Maybe<ReadonlyArray<Maybe<GridItem_PricingTiers>>>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly related_courses: Maybe<ReadonlyArray<Maybe<GridItem_RelatedCourses>>>;
  readonly retake_eyebrow: Maybe<Scalars['String']['output']>;
  readonly retake_headline: Maybe<Scalars['String']['output']>;
  readonly retake_items: Maybe<ReadonlyArray<Maybe<GridItem_RetakeItems>>>;
  readonly retake_lead: Maybe<Scalars['String']['output']>;
  readonly robots_follow_links: Maybe<LabeledValue>;
  readonly robots_indexing: Maybe<LabeledValue>;
  readonly schema_type: Maybe<LabeledValue>;
  readonly school_cutoffs_eyebrow: Maybe<Scalars['String']['output']>;
  readonly school_cutoffs_headline: Maybe<Scalars['String']['output']>;
  readonly school_cutoffs_headline_accent: Maybe<Scalars['String']['output']>;
  readonly school_cutoffs_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly school_cutoffs_schools: Maybe<ReadonlyArray<Maybe<GridItem_SchoolCutoffsSchools>>>;
  readonly school_cutoffs_subline: Maybe<Scalars['String']['output']>;
  readonly school_cutoffs_suffix: Maybe<Scalars['String']['output']>;
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly social_bold_label: Maybe<Scalars['String']['output']>;
  readonly social_bold_value: Maybe<Scalars['String']['output']>;
  readonly social_passrate_label: Maybe<Scalars['String']['output']>;
  readonly social_passrate_value: Maybe<Scalars['String']['output']>;
  readonly social_quote_credentials: Maybe<Scalars['String']['output']>;
  readonly social_quote_name: Maybe<Scalars['String']['output']>;
  readonly social_quote_photo: Maybe<Scalars['String']['output']>;
  readonly social_quote_text: Maybe<Scalars['String']['output']>;
  readonly social_quote_title: Maybe<Scalars['String']['output']>;
  readonly specialty_tabs: Maybe<ReadonlyArray<Maybe<GridItem_SpecialtyTabs>>>;
  readonly stats_strip: Maybe<ReadonlyArray<Maybe<GridItem_StatsStrip>>>;
  readonly status: Scalars['String']['output'];
  readonly sub_product_cards: Maybe<ReadonlyArray<Maybe<GridItem_SubProductCards>>>;
  readonly subject_matrix_eyebrow: Maybe<Scalars['String']['output']>;
  readonly subject_matrix_headline: Maybe<Scalars['String']['output']>;
  readonly subject_matrix_headline_accent: Maybe<Scalars['String']['output']>;
  readonly subject_matrix_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly subject_matrix_subjects: Maybe<ReadonlyArray<Maybe<GridItem_SubjectMatrixSubjects>>>;
  readonly subject_matrix_subline: Maybe<Scalars['String']['output']>;
  readonly testimonials_block_eyebrow: Maybe<Scalars['String']['output']>;
  readonly testimonials_block_headline: Maybe<Scalars['String']['output']>;
  readonly testimonials_block_headline_accent: Maybe<Scalars['String']['output']>;
  readonly testimonials_block_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly testimonials_block_items: Maybe<ReadonlyArray<Maybe<GridItem_TestimonialsBlockItems>>>;
  readonly testimonials_block_subline: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly whofor_eyebrow: Maybe<Scalars['String']['output']>;
  readonly whofor_headline: Maybe<Scalars['String']['output']>;
  readonly whofor_headline_accent: Maybe<Scalars['String']['output']>;
  readonly whofor_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly whofor_personas: Maybe<ReadonlyArray<Maybe<GridItem_WhoforPersonas>>>;
  readonly whofor_subline: Maybe<Scalars['String']['output']>;
  readonly why_choose_benefits: Maybe<ReadonlyArray<Maybe<GridItem_WhyChooseBenefits>>>;
  readonly why_choose_eyebrow: Maybe<Scalars['String']['output']>;
  readonly why_choose_headline: Maybe<Scalars['String']['output']>;
  readonly why_choose_headline_accent: Maybe<Scalars['String']['output']>;
  readonly why_choose_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly why_choose_subline: Maybe<Scalars['String']['output']>;
};


export type NavEntryPage_Header_Courses_CourseDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type NavEntryPage_Header_Courses_CourseLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type NavEntryPage_Header_Pages_About = EntryInterface & NavPage_Header & PageInterface & {
  readonly __typename?: 'NavEntryPage_Header_Pages_About';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly ab_families: Maybe<ReadonlyArray<Maybe<GridItem_AbFamilies>>>;
  readonly ab_faq: Maybe<ReadonlyArray<Maybe<GridItem_AbFaq>>>;
  readonly ab_guarantee_bullets: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly ab_hero_micro: Maybe<ReadonlyArray<Maybe<GridItem_AbHeroMicro>>>;
  readonly ab_letter_paras: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly ab_pipeline: Maybe<ReadonlyArray<Maybe<GridItem_AbPipeline>>>;
  readonly ab_press_logos: Maybe<ReadonlyArray<Maybe<GridItem_AbPressLogos>>>;
  readonly ab_principles: Maybe<ReadonlyArray<Maybe<GridItem_AbPrinciples>>>;
  readonly ab_receipts: Maybe<ReadonlyArray<Maybe<GridItem_AbReceipts>>>;
  readonly ab_story_acts: Maybe<ReadonlyArray<Maybe<GridItem_AbStoryActs>>>;
  readonly ab_team: Maybe<ReadonlyArray<Maybe<GridItem_AbTeam>>>;
  readonly ab_trust_props: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly faq_aside_note: Maybe<Scalars['String']['output']>;
  readonly faq_contact_email: Maybe<Scalars['String']['output']>;
  readonly faq_eyebrow: Scalars['String']['output'];
  readonly faq_headline: Scalars['String']['output'];
  readonly faq_headline_accent: Maybe<Scalars['String']['output']>;
  readonly finalcta_eyebrow: Scalars['String']['output'];
  readonly finalcta_headline: Scalars['String']['output'];
  readonly finalcta_headline_accent: Maybe<Scalars['String']['output']>;
  readonly finalcta_image: Maybe<Scalars['String']['output']>;
  readonly finalcta_lead: Maybe<Scalars['String']['output']>;
  readonly finalcta_primary_label: Maybe<Scalars['String']['output']>;
  readonly finalcta_secondary_href: Maybe<Scalars['String']['output']>;
  readonly finalcta_secondary_label: Maybe<Scalars['String']['output']>;
  readonly finalcta_tertiary_href: Maybe<Scalars['String']['output']>;
  readonly finalcta_tertiary_label: Maybe<Scalars['String']['output']>;
  readonly guarantee_eyebrow: Scalars['String']['output'];
  readonly guarantee_footnote: Maybe<Scalars['String']['output']>;
  readonly guarantee_headline: Scalars['String']['output'];
  readonly guarantee_headline_accent: Maybe<Scalars['String']['output']>;
  readonly guarantee_seal_text: Maybe<Scalars['String']['output']>;
  readonly hero_eyebrow: Scalars['String']['output'];
  readonly hero_h1_accent: Maybe<Scalars['String']['output']>;
  readonly hero_h1_post: Maybe<Scalars['String']['output']>;
  readonly hero_h1_pre: Scalars['String']['output'];
  readonly hero_image: Maybe<Scalars['String']['output']>;
  readonly hero_lead: Scalars['String']['output'];
  readonly hero_primary_label: Scalars['String']['output'];
  readonly hero_quote_text: Maybe<Scalars['String']['output']>;
  readonly hero_secondary_href: Maybe<Scalars['String']['output']>;
  readonly hero_secondary_label: Maybe<Scalars['String']['output']>;
  readonly hero_stat_label: Maybe<Scalars['String']['output']>;
  readonly hero_stat_value: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly letter_caption: Maybe<Scalars['String']['output']>;
  readonly letter_eyebrow: Maybe<Scalars['String']['output']>;
  readonly letter_headline: Maybe<Scalars['String']['output']>;
  readonly letter_headline_accent: Maybe<Scalars['String']['output']>;
  readonly letter_location_date: Maybe<Scalars['String']['output']>;
  readonly letter_portrait: Maybe<Scalars['String']['output']>;
  readonly letter_signature_credentials: Maybe<Scalars['String']['output']>;
  readonly letter_signature_names: Maybe<Scalars['String']['output']>;
  readonly letter_stamp: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly methodology_eyebrow: Scalars['String']['output'];
  readonly methodology_headline: Scalars['String']['output'];
  readonly methodology_headline_accent: Maybe<Scalars['String']['output']>;
  readonly methodology_lead: Maybe<Scalars['String']['output']>;
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly press_eyebrow: Scalars['String']['output'];
  readonly press_subline: Maybe<Scalars['String']['output']>;
  readonly principles_eyebrow: Scalars['String']['output'];
  readonly principles_headline: Scalars['String']['output'];
  readonly principles_headline_accent: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly programs_body: Maybe<Scalars['String']['output']>;
  readonly programs_cta_href: Maybe<Scalars['String']['output']>;
  readonly programs_cta_label: Maybe<Scalars['String']['output']>;
  readonly programs_eyebrow: Scalars['String']['output'];
  readonly programs_headline: Scalars['String']['output'];
  readonly programs_headline_accent: Maybe<Scalars['String']['output']>;
  readonly published: Scalars['Boolean']['output'];
  readonly receipts_eyebrow: Scalars['String']['output'];
  readonly receipts_footnote: Maybe<Scalars['String']['output']>;
  readonly receipts_headline: Scalars['String']['output'];
  readonly receipts_headline_accent: Maybe<Scalars['String']['output']>;
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly story_eyebrow: Scalars['String']['output'];
  readonly story_headline: Scalars['String']['output'];
  readonly story_headline_accent: Maybe<Scalars['String']['output']>;
  readonly team_eyebrow: Scalars['String']['output'];
  readonly team_headline: Scalars['String']['output'];
  readonly team_headline_accent: Maybe<Scalars['String']['output']>;
  readonly team_lead: Maybe<Scalars['String']['output']>;
  readonly testimonials_eyebrow: Scalars['String']['output'];
  readonly testimonials_headline: Scalars['String']['output'];
  readonly testimonials_headline_accent: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
  readonly trust_rating: Scalars['String']['output'];
  readonly trust_rating_label: Maybe<Scalars['String']['output']>;
  readonly trust_review_count: Maybe<Scalars['String']['output']>;
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly video_chapters: Maybe<Scalars['String']['output']>;
  readonly video_duration: Maybe<Scalars['String']['output']>;
  readonly video_eyebrow: Scalars['String']['output'];
  readonly video_headline: Scalars['String']['output'];
  readonly video_headline_accent: Maybe<Scalars['String']['output']>;
  readonly video_lead: Maybe<Scalars['String']['output']>;
  readonly video_poster: Maybe<Scalars['String']['output']>;
};


export type NavEntryPage_Header_Pages_AboutDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type NavEntryPage_Header_Pages_AboutLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type NavEntryPage_Header_Pages_Affiliates = EntryInterface & NavPage_Header & PageInterface & {
  readonly __typename?: 'NavEntryPage_Header_Pages_Affiliates';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly af_fair: Maybe<ReadonlyArray<Maybe<GridItem_AfFair>>>;
  readonly af_perks: Maybe<ReadonlyArray<Maybe<GridItem_AfPerks>>>;
  readonly af_personas: Maybe<ReadonlyArray<Maybe<GridItem_AfPersonas>>>;
  readonly af_steps: Maybe<ReadonlyArray<Maybe<GridItem_AfSteps>>>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly fairprint_heading: Scalars['String']['output'];
  readonly final_body: Scalars['String']['output'];
  readonly final_email_href: Maybe<Scalars['String']['output']>;
  readonly final_email_label: Maybe<Scalars['String']['output']>;
  readonly final_headline: Scalars['String']['output'];
  readonly final_headline_accent: Maybe<Scalars['String']['output']>;
  readonly final_secondary_href: Maybe<Scalars['String']['output']>;
  readonly final_secondary_label: Maybe<Scalars['String']['output']>;
  readonly hero_eyebrow: Scalars['String']['output'];
  readonly hero_h1: Scalars['String']['output'];
  readonly hero_h1_accent: Maybe<Scalars['String']['output']>;
  readonly hero_lead: Scalars['String']['output'];
  readonly hero_primary_href: Scalars['String']['output'];
  readonly hero_primary_label: Scalars['String']['output'];
  readonly hero_secondary_href: Scalars['String']['output'];
  readonly hero_secondary_label: Scalars['String']['output'];
  readonly how_eyebrow: Scalars['String']['output'];
  readonly how_headline: Scalars['String']['output'];
  readonly how_headline_accent: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly whofor_eyebrow: Scalars['String']['output'];
  readonly whofor_headline: Scalars['String']['output'];
  readonly whofor_headline_accent: Maybe<Scalars['String']['output']>;
};


export type NavEntryPage_Header_Pages_AffiliatesDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type NavEntryPage_Header_Pages_AffiliatesLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type NavEntryPage_Header_Pages_ForSchools = EntryInterface & NavPage_Header & PageInterface & {
  readonly __typename?: 'NavEntryPage_Header_Pages_ForSchools';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly contact_body: Scalars['String']['output'];
  readonly contact_email_href: Maybe<Scalars['String']['output']>;
  readonly contact_email_label: Maybe<Scalars['String']['output']>;
  readonly contact_eyebrow: Scalars['String']['output'];
  readonly contact_footnote: Maybe<Scalars['String']['output']>;
  readonly contact_headline: Scalars['String']['output'];
  readonly contact_headline_accent: Maybe<Scalars['String']['output']>;
  readonly contact_secondary_href: Maybe<Scalars['String']['output']>;
  readonly contact_secondary_label: Maybe<Scalars['String']['output']>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly fs_stats: Maybe<ReadonlyArray<Maybe<GridItem_FsStats>>>;
  readonly fs_steps: Maybe<ReadonlyArray<Maybe<GridItem_FsSteps>>>;
  readonly fs_trust: Maybe<ReadonlyArray<Maybe<GridItem_FsTrust>>>;
  readonly fs_values: Maybe<ReadonlyArray<Maybe<GridItem_FsValues>>>;
  readonly hero_eyebrow: Scalars['String']['output'];
  readonly hero_h1: Scalars['String']['output'];
  readonly hero_h1_accent: Maybe<Scalars['String']['output']>;
  readonly hero_lead: Scalars['String']['output'];
  readonly hero_primary_href: Scalars['String']['output'];
  readonly hero_primary_label: Scalars['String']['output'];
  readonly hero_secondary_href: Scalars['String']['output'];
  readonly hero_secondary_label: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly process_eyebrow: Scalars['String']['output'];
  readonly process_headline: Scalars['String']['output'];
  readonly process_headline_accent: Maybe<Scalars['String']['output']>;
  readonly process_lead: Maybe<Scalars['String']['output']>;
  readonly published: Scalars['Boolean']['output'];
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly valueprops_eyebrow: Scalars['String']['output'];
  readonly valueprops_headline: Scalars['String']['output'];
  readonly valueprops_headline_accent: Maybe<Scalars['String']['output']>;
};


export type NavEntryPage_Header_Pages_ForSchoolsDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type NavEntryPage_Header_Pages_ForSchoolsLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type NavEntryPage_Header_Pages_Home = EntryInterface & NavPage_Header & PageInterface & {
  readonly __typename?: 'NavEntryPage_Header_Pages_Home';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly hero_eyebrow: Maybe<Scalars['String']['output']>;
  readonly hero_headline: Maybe<Scalars['String']['output']>;
  readonly hero_headline_accent: Maybe<Scalars['String']['output']>;
  readonly hero_primary_cta: Maybe<Scalars['String']['output']>;
  readonly hero_secondary_cta: Maybe<Scalars['String']['output']>;
  readonly hero_secondary_href: Maybe<Scalars['String']['output']>;
  readonly hero_subheadline: Maybe<Scalars['String']['output']>;
  readonly hm_sections: Maybe<ReadonlyArray<Maybe<GridItem_HmSections>>>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type NavEntryPage_Header_Pages_HomeDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type NavEntryPage_Header_Pages_HomeLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type NavEntryPage_Header_Pages_NclexHub = EntryInterface & NavPage_Header & PageInterface & {
  readonly __typename?: 'NavEntryPage_Header_Pages_NclexHub';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly cof_cards: Maybe<ReadonlyArray<Maybe<GridItem_CofCards>>>;
  readonly cof_eyebrow: Maybe<Scalars['String']['output']>;
  readonly cof_headline: Scalars['String']['output'];
  readonly cof_headline_accent: Maybe<Scalars['String']['output']>;
  readonly cof_lead: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly cta_eyebrow: Maybe<Scalars['String']['output']>;
  readonly cta_footnote: Maybe<Scalars['String']['output']>;
  readonly cta_headline: Scalars['String']['output'];
  readonly cta_headline_accent: Maybe<Scalars['String']['output']>;
  readonly cta_lead: Maybe<Scalars['String']['output']>;
  readonly cta_pn_eyebrow: Maybe<Scalars['String']['output']>;
  readonly cta_pn_stats_suffix: Maybe<Scalars['String']['output']>;
  readonly cta_pn_title: Maybe<Scalars['String']['output']>;
  readonly cta_rn_eyebrow: Maybe<Scalars['String']['output']>;
  readonly cta_rn_stats_suffix: Maybe<Scalars['String']['output']>;
  readonly cta_rn_title: Maybe<Scalars['String']['output']>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly faq: Maybe<ReadonlyArray<Maybe<GridItem_Faq>>>;
  readonly fg_eyebrow: Maybe<Scalars['String']['output']>;
  readonly fg_features: Maybe<ReadonlyArray<Maybe<GridItem_FgFeatures>>>;
  readonly fg_headline: Scalars['String']['output'];
  readonly fg_headline_accent: Maybe<Scalars['String']['output']>;
  readonly fg_subline: Maybe<Scalars['String']['output']>;
  readonly hero_cta_caption: Maybe<Scalars['String']['output']>;
  readonly hero_eyebrow: Maybe<Scalars['String']['output']>;
  readonly hero_h: Scalars['String']['output'];
  readonly hero_h_accent: Maybe<Scalars['String']['output']>;
  readonly hero_lead: Maybe<Scalars['String']['output']>;
  readonly hero_rating_caption: Maybe<Scalars['String']['output']>;
  readonly hero_rating_value: Maybe<Scalars['String']['output']>;
  readonly hero_stats: Maybe<ReadonlyArray<Maybe<GridItem_HeroStats>>>;
  readonly hiw_eyebrow: Maybe<Scalars['String']['output']>;
  readonly hiw_headline: Maybe<Scalars['String']['output']>;
  readonly hiw_headline_accent: Maybe<Scalars['String']['output']>;
  readonly hiw_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly hiw_steps: Maybe<ReadonlyArray<Maybe<GridItem_HiwSteps>>>;
  readonly hiw_subline: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly ngn_eyebrow: Maybe<Scalars['String']['output']>;
  readonly ngn_headline: Maybe<Scalars['String']['output']>;
  readonly ngn_headline_accent: Maybe<Scalars['String']['output']>;
  readonly ngn_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly ngn_subline: Maybe<Scalars['String']['output']>;
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly pf_events: Maybe<ReadonlyArray<Maybe<GridItem_PfEvents>>>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly se_cards: Maybe<ReadonlyArray<Maybe<GridItem_SeCards>>>;
  readonly se_eyebrow: Maybe<Scalars['String']['output']>;
  readonly se_headline: Scalars['String']['output'];
  readonly se_subline: Maybe<Scalars['String']['output']>;
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly tst_eyebrow: Maybe<Scalars['String']['output']>;
  readonly tst_headline: Maybe<Scalars['String']['output']>;
  readonly tst_headline_accent: Maybe<Scalars['String']['output']>;
  readonly tst_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly tst_items: Maybe<ReadonlyArray<Maybe<GridItem_TstItems>>>;
  readonly tst_subline: Maybe<Scalars['String']['output']>;
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly wc_benefits: Maybe<ReadonlyArray<Maybe<GridItem_WcBenefits>>>;
  readonly wc_eyebrow: Maybe<Scalars['String']['output']>;
  readonly wc_headline: Maybe<Scalars['String']['output']>;
  readonly wc_headline_accent: Maybe<Scalars['String']['output']>;
  readonly wc_headline_suffix: Maybe<Scalars['String']['output']>;
  readonly wc_subline: Maybe<Scalars['String']['output']>;
};


export type NavEntryPage_Header_Pages_NclexHubDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type NavEntryPage_Header_Pages_NclexHubLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type NavEntryPage_Header_Pages_PageSeo = EntryInterface & NavPage_Header & PageInterface & {
  readonly __typename?: 'NavEntryPage_Header_Pages_PageSeo';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type NavEntryPage_Header_Pages_PageSeoDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type NavEntryPage_Header_Pages_PageSeoLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type NavEntryPage_Header_Pages_Refund = EntryInterface & NavPage_Header & PageInterface & {
  readonly __typename?: 'NavEntryPage_Header_Pages_Refund';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly collection: Collection;
  readonly covered: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly final_body: Scalars['String']['output'];
  readonly final_email_href: Maybe<Scalars['String']['output']>;
  readonly final_email_label: Maybe<Scalars['String']['output']>;
  readonly final_headline: Scalars['String']['output'];
  readonly final_headline_accent: Maybe<Scalars['String']['output']>;
  readonly final_signup_label: Scalars['String']['output'];
  readonly fineprint_eyebrow: Scalars['String']['output'];
  readonly fineprint_headline: Scalars['String']['output'];
  readonly fineprint_headline_accent: Maybe<Scalars['String']['output']>;
  readonly fineprint_lead: Maybe<Scalars['String']['output']>;
  readonly guarantee_body: Scalars['String']['output'];
  readonly guarantee_cta_1_href: Maybe<Scalars['String']['output']>;
  readonly guarantee_cta_1_label: Maybe<Scalars['String']['output']>;
  readonly guarantee_cta_2_href: Maybe<Scalars['String']['output']>;
  readonly guarantee_cta_2_label: Maybe<Scalars['String']['output']>;
  readonly guarantee_eyebrow: Scalars['String']['output'];
  readonly guarantee_headline: Scalars['String']['output'];
  readonly guarantee_headline_accent: Maybe<Scalars['String']['output']>;
  readonly hero_eyebrow: Scalars['String']['output'];
  readonly hero_h1: Scalars['String']['output'];
  readonly hero_h1_accent: Maybe<Scalars['String']['output']>;
  readonly hero_lead: Scalars['String']['output'];
  readonly hero_primary_href: Scalars['String']['output'];
  readonly hero_primary_label: Scalars['String']['output'];
  readonly hero_secondary_href: Scalars['String']['output'];
  readonly hero_secondary_label: Scalars['String']['output'];
  readonly hero_trust_line: Maybe<Scalars['String']['output']>;
  readonly how_eyebrow: Scalars['String']['output'];
  readonly how_headline: Scalars['String']['output'];
  readonly how_headline_accent: Maybe<Scalars['String']['output']>;
  readonly how_steps: Maybe<ReadonlyArray<Maybe<GridItem_HowSteps>>>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly not_covered: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type NavEntryPage_Header_Pages_RefundDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type NavEntryPage_Header_Pages_RefundLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type NavEntryPage_Header_Posts_Post = EntryInterface & NavPage_Header & PageInterface & {
  readonly __typename?: 'NavEntryPage_Header_Posts_Post';
  readonly _: Maybe<Scalars['String']['output']>;
  readonly author: EntryInterface;
  readonly blueprint: Maybe<Scalars['String']['output']>;
  readonly body: Maybe<ReadonlyArray<Maybe<Sets_Body>>>;
  readonly categories: Maybe<ReadonlyArray<Maybe<TermInterface>>>;
  readonly category: TermInterface;
  readonly collection: Collection;
  readonly cover_image: Maybe<Scalars['String']['output']>;
  readonly date: Maybe<Scalars['String']['output']>;
  readonly edit_url: Scalars['String']['output'];
  readonly enable_structured_data: Maybe<Scalars['Boolean']['output']>;
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly excerpt: Scalars['String']['output'];
  readonly featured: Maybe<Scalars['Boolean']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly locale: Scalars['String']['output'];
  readonly meta_description: Scalars['String']['output'];
  readonly og_description: Maybe<Scalars['String']['output']>;
  readonly og_image: Maybe<AssetInterface>;
  readonly og_image_alt: Maybe<Scalars['String']['output']>;
  readonly og_title: Maybe<Scalars['String']['output']>;
  readonly og_type: Maybe<LabeledValue>;
  readonly og_url: Maybe<Scalars['String']['output']>;
  readonly parent: Maybe<EntryInterface>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly private: Scalars['Boolean']['output'];
  readonly published: Scalars['Boolean']['output'];
  readonly reading_minutes: Scalars['Int']['output'];
  readonly reviewers: Maybe<ReadonlyArray<Maybe<GridItem_Reviewers>>>;
  readonly robots_follow_links: Maybe<LabeledValue>;
  readonly robots_indexing: Maybe<LabeledValue>;
  readonly schema_type: Maybe<LabeledValue>;
  readonly seo_title: Scalars['String']['output'];
  readonly site: Site;
  readonly slug: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type NavEntryPage_Header_Posts_PostDateArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};


export type NavEntryPage_Header_Posts_PostLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type NavPage_Footer = {
  readonly _: Maybe<Scalars['String']['output']>;
};

export type NavPage_Header = {
  readonly _: Maybe<Scalars['String']['output']>;
};

export type NavTreeBranch = {
  readonly __typename?: 'NavTreeBranch';
  readonly children: Maybe<ReadonlyArray<Maybe<NavTreeBranch>>>;
  readonly depth: Scalars['Int']['output'];
  readonly page: Maybe<PageInterface>;
};

export type Navigation = {
  readonly __typename?: 'Navigation';
  readonly expects_root: Scalars['Boolean']['output'];
  readonly handle: Scalars['String']['output'];
  readonly max_depth: Maybe<Scalars['Int']['output']>;
  readonly title: Scalars['String']['output'];
  readonly tree: Maybe<ReadonlyArray<Maybe<NavTreeBranch>>>;
};


export type NavigationTreeArgs = {
  site?: InputMaybe<Scalars['String']['input']>;
};

export type PageInterface = {
  readonly entry_id: Maybe<Scalars['ID']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly title: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};

export type Query = {
  readonly __typename?: 'Query';
  readonly asset: Maybe<AssetInterface>;
  readonly assetContainer: Maybe<AssetContainer>;
  readonly assetContainers: Maybe<ReadonlyArray<Maybe<AssetContainer>>>;
  readonly assets: Maybe<AssetInterfacePagination>;
  readonly collection: Maybe<Collection>;
  readonly collections: Maybe<ReadonlyArray<Maybe<Collection>>>;
  readonly entries: Maybe<EntryInterfacePagination>;
  readonly entry: Maybe<EntryInterface>;
  readonly globalSet: Maybe<GlobalSetInterface>;
  readonly globalSets: Maybe<ReadonlyArray<Maybe<GlobalSetInterface>>>;
  readonly nav: Maybe<Navigation>;
  readonly navs: Maybe<ReadonlyArray<Maybe<Navigation>>>;
  readonly ping: Maybe<Scalars['String']['output']>;
  readonly taxonomies: Maybe<ReadonlyArray<Maybe<Taxonomy>>>;
  readonly taxonomy: Maybe<Taxonomy>;
  readonly term: Maybe<TermInterface>;
  readonly terms: Maybe<TermInterfacePagination>;
  readonly user: Maybe<User>;
  readonly users: Maybe<UserPagination>;
};


export type QueryAssetArgs = {
  container?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  path?: InputMaybe<Scalars['String']['input']>;
};


export type QueryAssetContainerArgs = {
  handle: Scalars['String']['input'];
};


export type QueryAssetsArgs = {
  container: Scalars['String']['input'];
  filter?: InputMaybe<Scalars['JsonArgument']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryCollectionArgs = {
  handle?: InputMaybe<Scalars['String']['input']>;
};


export type QueryEntriesArgs = {
  collection?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['String']['input']>>>;
  filter?: InputMaybe<Scalars['JsonArgument']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  query_scope?: InputMaybe<Scalars['JsonArgument']['input']>;
  site?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryEntryArgs = {
  collection?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<Scalars['JsonArgument']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  site?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  uri?: InputMaybe<Scalars['String']['input']>;
};


export type QueryGlobalSetArgs = {
  handle?: InputMaybe<Scalars['String']['input']>;
  site?: InputMaybe<Scalars['String']['input']>;
};


export type QueryNavArgs = {
  handle?: InputMaybe<Scalars['String']['input']>;
};


export type QueryTaxonomyArgs = {
  handle?: InputMaybe<Scalars['String']['input']>;
};


export type QueryTermArgs = {
  id?: InputMaybe<Scalars['String']['input']>;
};


export type QueryTermsArgs = {
  filter?: InputMaybe<Scalars['JsonArgument']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  site?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['String']['input']>>>;
  taxonomy?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryUserArgs = {
  email?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
};


export type QueryUsersArgs = {
  filter?: InputMaybe<Scalars['JsonArgument']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<ReadonlyArray<InputMaybe<Scalars['String']['input']>>>;
};

export type Role = {
  readonly __typename?: 'Role';
  readonly handle: Maybe<Scalars['String']['output']>;
  readonly title: Maybe<Scalars['String']['output']>;
};

export type Section = {
  readonly __typename?: 'Section';
  readonly display: Maybe<Scalars['String']['output']>;
  readonly fields: Maybe<ReadonlyArray<Maybe<Field>>>;
  readonly instructions: Maybe<Scalars['String']['output']>;
};

export type Set_Body_CatBand = {
  readonly __typename?: 'Set_Body_CatBand';
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly current_band: Scalars['Int']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly marker_caption: Scalars['String']['output'];
  readonly passing_line: Scalars['Int']['output'];
  readonly subline: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
};

export type Set_Body_Checklist = {
  readonly __typename?: 'Set_Body_Checklist';
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly eyebrow: Maybe<Scalars['String']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly items: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly title: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
};

export type Set_Body_ClinicalCase = {
  readonly __typename?: 'Set_Body_ClinicalCase';
  readonly case_title: Scalars['String']['output'];
  readonly correct_index: Scalars['Int']['output'];
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly eyebrow: Maybe<Scalars['String']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly options: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly rationale: Scalars['String']['output'];
  readonly stem: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
};

export type Set_Body_CohortUrgency = {
  readonly __typename?: 'Set_Body_CohortUrgency';
  readonly cohorts: Maybe<ReadonlyArray<Maybe<GridItem_Body_Cohorts>>>;
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly headline: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly subline: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
};

export type Set_Body_Comparison = {
  readonly __typename?: 'Set_Body_Comparison';
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly them_items: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly them_label: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
  readonly us_items: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly us_label: Scalars['String']['output'];
};

export type Set_Body_Diagnostic = {
  readonly __typename?: 'Set_Body_Diagnostic';
  readonly badge: Scalars['String']['output'];
  readonly bullets: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly disclaimer: Maybe<Scalars['String']['output']>;
  readonly headline: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly italic_accent: Maybe<Scalars['String']['output']>;
  readonly type: Scalars['String']['output'];
};

export type Set_Body_DrugCard = {
  readonly __typename?: 'Set_Body_DrugCard';
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly drug: Scalars['String']['output'];
  readonly drug_class: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly key_teaching: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly mechanism: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
  readonly watch_for: ReadonlyArray<Maybe<Scalars['String']['output']>>;
};

export type Set_Body_ExamCountdown = {
  readonly __typename?: 'Set_Body_ExamCountdown';
  readonly body: Scalars['String']['output'];
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly days_out: Scalars['Int']['output'];
  readonly exam_date: Scalars['String']['output'];
  readonly exam_label: Scalars['String']['output'];
  readonly headline: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly italic_accent: Maybe<Scalars['String']['output']>;
  readonly type: Scalars['String']['output'];
};

export type Set_Body_InstructorSpotlight = {
  readonly __typename?: 'Set_Body_InstructorSpotlight';
  readonly author: Maybe<EntryInterface>;
  readonly credentials: Scalars['String']['output'];
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly eyebrow: Maybe<Scalars['String']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly quote: Scalars['String']['output'];
  readonly role: Scalars['String']['output'];
  readonly specialty: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
};

export type Set_Body_LabPanel = {
  readonly __typename?: 'Set_Body_LabPanel';
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly rows: Maybe<ReadonlyArray<Maybe<GridItem_Body_Rows>>>;
  readonly subline: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
};

export type Set_Body_Newsletter = {
  readonly __typename?: 'Set_Body_Newsletter';
  readonly eyebrow: Maybe<Scalars['String']['output']>;
  readonly headline: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly italic_accent: Maybe<Scalars['String']['output']>;
  readonly submit_label: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
  readonly value_props: ReadonlyArray<Maybe<Scalars['String']['output']>>;
};

export type Set_Body_Offer = {
  readonly __typename?: 'Set_Body_Offer';
  readonly body: Scalars['String']['output'];
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly eyebrow: Maybe<Scalars['String']['output']>;
  readonly headline: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly italic_accent: Maybe<Scalars['String']['output']>;
  readonly type: Scalars['String']['output'];
};

export type Set_Body_PassGuarantee = {
  readonly __typename?: 'Set_Body_PassGuarantee';
  readonly body: Scalars['String']['output'];
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly headline: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly italic_accent: Maybe<Scalars['String']['output']>;
  readonly proof_points: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly type: Scalars['String']['output'];
};

export type Set_Body_PriceTier = {
  readonly __typename?: 'Set_Body_PriceTier';
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly headline: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly subline: Maybe<Scalars['String']['output']>;
  readonly tiers: Maybe<ReadonlyArray<Maybe<GridItem_Body_Tiers>>>;
  readonly type: Scalars['String']['output'];
};

export type Set_Body_PriorityFramework = {
  readonly __typename?: 'Set_Body_PriorityFramework';
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly levels: Maybe<ReadonlyArray<Maybe<GridItem_Body_Levels>>>;
  readonly subline: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
};

export type Set_Body_Pullquote = {
  readonly __typename?: 'Set_Body_Pullquote';
  readonly attribution: Maybe<Scalars['String']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly text: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
};

export type Set_Body_Quote = {
  readonly __typename?: 'Set_Body_Quote';
  readonly avatar_initials: Maybe<Scalars['String']['output']>;
  readonly credentials: Maybe<Scalars['String']['output']>;
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly exam_score: Maybe<Scalars['String']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly quote: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
};

export type Set_Body_RetakerSupport = {
  readonly __typename?: 'Set_Body_RetakerSupport';
  readonly body: Scalars['String']['output'];
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly eyebrow: Maybe<Scalars['String']['output']>;
  readonly headline: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly italic_accent: Maybe<Scalars['String']['output']>;
  readonly steps: ReadonlyArray<Maybe<Scalars['String']['output']>>;
  readonly type: Scalars['String']['output'];
};

export type Set_Body_Roadmap = {
  readonly __typename?: 'Set_Body_Roadmap';
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly id: Maybe<Scalars['String']['output']>;
  readonly steps: Maybe<ReadonlyArray<Maybe<GridItem_Body_Steps>>>;
  readonly subline: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
};

export type Set_Body_Stat = {
  readonly __typename?: 'Set_Body_Stat';
  readonly caption: Scalars['String']['output'];
  readonly cta_href: Scalars['String']['output'];
  readonly cta_label: Scalars['String']['output'];
  readonly eyebrow: Maybe<Scalars['String']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
  readonly value: Scalars['String']['output'];
};

export type Set_Body_Video = {
  readonly __typename?: 'Set_Body_Video';
  readonly cta_href: Scalars['String']['output'];
  readonly duration: Scalars['String']['output'];
  readonly eyebrow: Maybe<Scalars['String']['output']>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly subject: Scalars['String']['output'];
  readonly thumbnail_src: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
};

export type Set_CourseMenu_Group = {
  readonly __typename?: 'Set_CourseMenu_Group';
  readonly hub_href: Maybe<Scalars['String']['output']>;
  readonly icon: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly links: Maybe<ReadonlyArray<Maybe<GridItem_CourseMenu_Links>>>;
  readonly type: Scalars['String']['output'];
};

export type Set_Curriculum_Section = {
  readonly __typename?: 'Set_Curriculum_Section';
  readonly bundle_price: Maybe<Scalars['Int']['output']>;
  readonly bundle_savings: Maybe<Scalars['Int']['output']>;
  readonly description: Maybe<Scalars['String']['output']>;
  readonly group: LabeledValue;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly modules: Maybe<ReadonlyArray<Maybe<GridItem_Curriculum_Modules>>>;
  readonly title: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
};

export type Set_FooterColumns_Column = {
  readonly __typename?: 'Set_FooterColumns_Column';
  readonly id: Maybe<Scalars['String']['output']>;
  readonly links: Maybe<ReadonlyArray<Maybe<GridItem_FooterColumns_Links>>>;
  readonly title: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
};

export type Sets_Bio = BardText;

export type Sets_Body = BardText | Set_Body_CatBand | Set_Body_Checklist | Set_Body_ClinicalCase | Set_Body_CohortUrgency | Set_Body_Comparison | Set_Body_Diagnostic | Set_Body_DrugCard | Set_Body_ExamCountdown | Set_Body_InstructorSpotlight | Set_Body_LabPanel | Set_Body_Newsletter | Set_Body_Offer | Set_Body_PassGuarantee | Set_Body_PriceTier | Set_Body_PriorityFramework | Set_Body_Pullquote | Set_Body_Quote | Set_Body_RetakerSupport | Set_Body_Roadmap | Set_Body_Stat | Set_Body_Video;

export type Sets_CourseMenu = Set_CourseMenu_Group;

export type Sets_Curriculum = Set_Curriculum_Section;

export type Sets_FooterColumns = Set_FooterColumns_Column;

export type Sets_LegalBody = BardText;

export type Site = {
  readonly __typename?: 'Site';
  readonly handle: Scalars['String']['output'];
  readonly locale: Scalars['String']['output'];
  readonly name: Scalars['String']['output'];
  readonly short_locale: Scalars['String']['output'];
  readonly url: Scalars['String']['output'];
};

/** A comment on a Statamic entry */
export type StatamicComment = {
  readonly __typename?: 'StatamicComment';
  /** Comment author */
  readonly author: Maybe<StatamicCommenter>;
  /** Comment body (raw markdown) */
  readonly body: Scalars['String']['output'];
  /** Comment body rendered as HTML */
  readonly body_formatted: Maybe<Scalars['String']['output']>;
  /** Creation timestamp */
  readonly created_at: Maybe<Scalars['String']['output']>;
  /** The Statamic entry this comment belongs to */
  readonly entry: Maybe<EntryInterface>;
  /** Entry ID this comment belongs to */
  readonly entry_id: Scalars['String']['output'];
  /** Unique comment ID */
  readonly id: Scalars['ID']['output'];
  /** Whether the comment is published */
  readonly is_published: Maybe<Scalars['Boolean']['output']>;
  /** Whether the comment is marked as spam */
  readonly is_spam: Maybe<Scalars['Boolean']['output']>;
  /** Parent comment ID for nested comments */
  readonly parent_id: Maybe<Scalars['String']['output']>;
  /** Reaction counts for this comment */
  readonly reactions: Maybe<StatamicCommentReactions>;
  /** Nested replies to this comment */
  readonly replies: Maybe<ReadonlyArray<Maybe<StatamicComment>>>;
  /** Last update timestamp */
  readonly updated_at: Maybe<Scalars['String']['output']>;
};

/** Reaction counts for a comment */
export type StatamicCommentReactions = {
  readonly __typename?: 'StatamicCommentReactions';
  /** Number of dislikes */
  readonly dislikes: Maybe<Scalars['Int']['output']>;
  /** Number of likes */
  readonly likes: Maybe<Scalars['Int']['output']>;
  /** Total reactions */
  readonly total: Maybe<Scalars['Int']['output']>;
};

/** A person who posts comments (guest or registered user) */
export type StatamicCommenter = {
  readonly __typename?: 'StatamicCommenter';
  /** Avatar URL (Gravatar) */
  readonly avatar: Maybe<Scalars['String']['output']>;
  /** Account creation timestamp */
  readonly created_at: Maybe<Scalars['String']['output']>;
  /** Email (only visible to authorized users) */
  readonly email: Maybe<Scalars['String']['output']>;
  /** Unique commenter ID */
  readonly id: Scalars['ID']['output'];
  /** Whether this is a guest commenter */
  readonly is_guest: Maybe<Scalars['Boolean']['output']>;
  /** Commenter display name */
  readonly name: Scalars['String']['output'];
};

export type TableRow = {
  readonly __typename?: 'TableRow';
  readonly cells: Maybe<ReadonlyArray<Maybe<Scalars['String']['output']>>>;
};

export type Taxonomy = {
  readonly __typename?: 'Taxonomy';
  readonly handle: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
};

export type TermInterface = {
  readonly edit_url: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly slug: Scalars['String']['output'];
  readonly taxonomy: Taxonomy;
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};

export type TermInterfacePagination = {
  readonly __typename?: 'TermInterfacePagination';
  /** Current page of the cursor */
  readonly current_page: Scalars['Int']['output'];
  /** List of items on the current page */
  readonly data: ReadonlyArray<TermInterface>;
  /** Number of the first item returned */
  readonly from: Maybe<Scalars['Int']['output']>;
  /** Determines if cursor has more pages after the current page */
  readonly has_more_pages: Scalars['Boolean']['output'];
  /** The last page (number of pages) */
  readonly last_page: Scalars['Int']['output'];
  /** Number of items returned per page */
  readonly per_page: Scalars['Int']['output'];
  /** Number of the last item returned */
  readonly to: Maybe<Scalars['Int']['output']>;
  /** Number of total items selected by the query */
  readonly total: Scalars['Int']['output'];
};

export type Term_Categories_Category = TermInterface & {
  readonly __typename?: 'Term_Categories_Category';
  readonly description: Scalars['String']['output'];
  readonly edit_url: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly last_modified: Maybe<Scalars['String']['output']>;
  readonly meta_description: Scalars['String']['output'];
  readonly og_description: Maybe<Scalars['String']['output']>;
  readonly og_image: Maybe<AssetInterface>;
  readonly og_image_alt: Maybe<Scalars['String']['output']>;
  readonly og_title: Maybe<Scalars['String']['output']>;
  readonly og_type: Maybe<LabeledValue>;
  readonly og_url: Maybe<Scalars['String']['output']>;
  readonly permalink: Maybe<Scalars['String']['output']>;
  readonly robots_follow_links: Maybe<LabeledValue>;
  readonly robots_indexing: Maybe<LabeledValue>;
  readonly seo_title: Scalars['String']['output'];
  readonly slug: Scalars['String']['output'];
  readonly tagline: Scalars['String']['output'];
  readonly taxonomy: Taxonomy;
  readonly title: Scalars['String']['output'];
  readonly uri: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};


export type Term_Categories_CategoryLast_ModifiedArgs = {
  format?: InputMaybe<Scalars['String']['input']>;
};

export type User = {
  readonly __typename?: 'User';
  readonly avatar: Maybe<AssetInterface>;
  readonly bio: Scalars['String']['output'];
  readonly bio_title: Scalars['String']['output'];
  readonly edit_url: Maybe<Scalars['String']['output']>;
  readonly email: Maybe<Scalars['String']['output']>;
  readonly facebook: Maybe<LinkValue>;
  readonly groups: Maybe<ReadonlyArray<Maybe<UserGroup>>>;
  readonly id: Maybe<Scalars['String']['output']>;
  readonly initials: Maybe<Scalars['String']['output']>;
  readonly instagram: Maybe<LinkValue>;
  readonly linkedin: Maybe<LinkValue>;
  readonly main: Maybe<Scalars['Boolean']['output']>;
  readonly name: Maybe<Scalars['String']['output']>;
  readonly pinterest: Maybe<LinkValue>;
  readonly roles: Maybe<ReadonlyArray<Maybe<Role>>>;
  readonly twitter: Maybe<LinkValue>;
  readonly username: Scalars['String']['output'];
  readonly youtube: Maybe<LinkValue>;
};

export type UserGroup = {
  readonly __typename?: 'UserGroup';
  readonly handle: Maybe<Scalars['String']['output']>;
  readonly title: Maybe<Scalars['String']['output']>;
};

export type UserPagination = {
  readonly __typename?: 'UserPagination';
  /** Current page of the cursor */
  readonly current_page: Scalars['Int']['output'];
  /** List of items on the current page */
  readonly data: ReadonlyArray<User>;
  /** Number of the first item returned */
  readonly from: Maybe<Scalars['Int']['output']>;
  /** Determines if cursor has more pages after the current page */
  readonly has_more_pages: Scalars['Boolean']['output'];
  /** The last page (number of pages) */
  readonly last_page: Scalars['Int']['output'];
  /** Number of items returned per page */
  readonly per_page: Scalars['Int']['output'];
  /** Number of the last item returned */
  readonly to: Maybe<Scalars['Int']['output']>;
  /** Number of total items selected by the query */
  readonly total: Scalars['Int']['output'];
};

export type GetAllExamsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllExamsQuery = { readonly __typename?: 'Query', readonly entries: { readonly __typename?: 'EntryInterfacePagination', readonly data: ReadonlyArray<
      | { readonly __typename?: 'Entry_Authors_Author' }
      | { readonly __typename?: 'Entry_Courses_Course' }
      | { readonly __typename?: 'Entry_Exams_Exam', readonly id: string, readonly slug: string, readonly code: string, readonly title: string, readonly meta: string, readonly features: ReadonlyArray<string | null>, readonly mockup: { readonly __typename?: 'LabeledValue', readonly value: string | null }, readonly color: { readonly __typename?: 'LabeledValue', readonly value: string | null } }
      | { readonly __typename?: 'Entry_Faqs_Faq' }
      | { readonly __typename?: 'Entry_Features_Feature' }
      | { readonly __typename?: 'Entry_Legal_Legal' }
      | { readonly __typename?: 'Entry_Pages_About' }
      | { readonly __typename?: 'Entry_Pages_Affiliates' }
      | { readonly __typename?: 'Entry_Pages_ForSchools' }
      | { readonly __typename?: 'Entry_Pages_Home' }
      | { readonly __typename?: 'Entry_Pages_NclexHub' }
      | { readonly __typename?: 'Entry_Pages_PageSeo' }
      | { readonly __typename?: 'Entry_Pages_Refund' }
      | { readonly __typename?: 'Entry_Posts_Post' }
      | { readonly __typename?: 'Entry_Reviewers_Reviewer' }
      | { readonly __typename?: 'Entry_Sections_CredentialStrip' }
      | { readonly __typename?: 'Entry_Sections_FinalCta' }
      | { readonly __typename?: 'Entry_Sections_NgnDemo' }
      | { readonly __typename?: 'Entry_Sections_Outcomes' }
      | { readonly __typename?: 'Entry_Sections_PassPrediction' }
      | { readonly __typename?: 'Entry_Sections_Problem' }
      | { readonly __typename?: 'Entry_Sections_Steps' }
      | { readonly __typename?: 'Entry_Sections_WhyChoose' }
      | { readonly __typename?: 'Entry_Stats_Stat' }
      | { readonly __typename?: 'Entry_Testimonials_Testimonial' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_About' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_Affiliates' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_ForSchools' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_Home' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_NclexHub' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_PageSeo' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_Refund' }
      | { readonly __typename?: 'NavEntryPage_Header_Courses_Course' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_About' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_Affiliates' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_ForSchools' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_Home' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_NclexHub' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_PageSeo' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_Refund' }
      | { readonly __typename?: 'NavEntryPage_Header_Posts_Post' }
    > } | null };

export type GetAllFaqsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllFaqsQuery = { readonly __typename?: 'Query', readonly entries: { readonly __typename?: 'EntryInterfacePagination', readonly data: ReadonlyArray<
      | { readonly __typename?: 'Entry_Authors_Author' }
      | { readonly __typename?: 'Entry_Courses_Course' }
      | { readonly __typename?: 'Entry_Exams_Exam' }
      | { readonly __typename?: 'Entry_Faqs_Faq', readonly slug: string, readonly question: string, readonly answer: string }
      | { readonly __typename?: 'Entry_Features_Feature' }
      | { readonly __typename?: 'Entry_Legal_Legal' }
      | { readonly __typename?: 'Entry_Pages_About' }
      | { readonly __typename?: 'Entry_Pages_Affiliates' }
      | { readonly __typename?: 'Entry_Pages_ForSchools' }
      | { readonly __typename?: 'Entry_Pages_Home' }
      | { readonly __typename?: 'Entry_Pages_NclexHub' }
      | { readonly __typename?: 'Entry_Pages_PageSeo' }
      | { readonly __typename?: 'Entry_Pages_Refund' }
      | { readonly __typename?: 'Entry_Posts_Post' }
      | { readonly __typename?: 'Entry_Reviewers_Reviewer' }
      | { readonly __typename?: 'Entry_Sections_CredentialStrip' }
      | { readonly __typename?: 'Entry_Sections_FinalCta' }
      | { readonly __typename?: 'Entry_Sections_NgnDemo' }
      | { readonly __typename?: 'Entry_Sections_Outcomes' }
      | { readonly __typename?: 'Entry_Sections_PassPrediction' }
      | { readonly __typename?: 'Entry_Sections_Problem' }
      | { readonly __typename?: 'Entry_Sections_Steps' }
      | { readonly __typename?: 'Entry_Sections_WhyChoose' }
      | { readonly __typename?: 'Entry_Stats_Stat' }
      | { readonly __typename?: 'Entry_Testimonials_Testimonial' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_About' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_Affiliates' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_ForSchools' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_Home' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_NclexHub' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_PageSeo' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_Refund' }
      | { readonly __typename?: 'NavEntryPage_Header_Courses_Course' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_About' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_Affiliates' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_ForSchools' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_Home' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_NclexHub' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_PageSeo' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_Refund' }
      | { readonly __typename?: 'NavEntryPage_Header_Posts_Post' }
    > } | null };

export type GetAllFeaturesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllFeaturesQuery = { readonly __typename?: 'Query', readonly entries: { readonly __typename?: 'EntryInterfacePagination', readonly data: ReadonlyArray<
      | { readonly __typename?: 'Entry_Authors_Author' }
      | { readonly __typename?: 'Entry_Courses_Course' }
      | { readonly __typename?: 'Entry_Exams_Exam' }
      | { readonly __typename?: 'Entry_Faqs_Faq' }
      | { readonly __typename?: 'Entry_Features_Feature', readonly id: string, readonly title: string, readonly body: string, readonly icon: { readonly __typename?: 'LabeledValue', readonly value: string | null } }
      | { readonly __typename?: 'Entry_Legal_Legal' }
      | { readonly __typename?: 'Entry_Pages_About' }
      | { readonly __typename?: 'Entry_Pages_Affiliates' }
      | { readonly __typename?: 'Entry_Pages_ForSchools' }
      | { readonly __typename?: 'Entry_Pages_Home' }
      | { readonly __typename?: 'Entry_Pages_NclexHub' }
      | { readonly __typename?: 'Entry_Pages_PageSeo' }
      | { readonly __typename?: 'Entry_Pages_Refund' }
      | { readonly __typename?: 'Entry_Posts_Post' }
      | { readonly __typename?: 'Entry_Reviewers_Reviewer' }
      | { readonly __typename?: 'Entry_Sections_CredentialStrip' }
      | { readonly __typename?: 'Entry_Sections_FinalCta' }
      | { readonly __typename?: 'Entry_Sections_NgnDemo' }
      | { readonly __typename?: 'Entry_Sections_Outcomes' }
      | { readonly __typename?: 'Entry_Sections_PassPrediction' }
      | { readonly __typename?: 'Entry_Sections_Problem' }
      | { readonly __typename?: 'Entry_Sections_Steps' }
      | { readonly __typename?: 'Entry_Sections_WhyChoose' }
      | { readonly __typename?: 'Entry_Stats_Stat' }
      | { readonly __typename?: 'Entry_Testimonials_Testimonial' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_About' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_Affiliates' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_ForSchools' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_Home' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_NclexHub' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_PageSeo' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_Refund' }
      | { readonly __typename?: 'NavEntryPage_Header_Courses_Course' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_About' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_Affiliates' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_ForSchools' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_Home' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_NclexHub' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_PageSeo' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_Refund' }
      | { readonly __typename?: 'NavEntryPage_Header_Posts_Post' }
    > } | null };

export type GetSiteGlobalsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetSiteGlobalsQuery = { readonly __typename?: 'Query', readonly globalSet:
    | { readonly __typename?: 'GlobalSet_Footer' }
    | { readonly __typename?: 'GlobalSet_Seo' }
    | { readonly __typename?: 'GlobalSet_Settings', readonly brand_name: string, readonly brand_mark: string, readonly brand_tagline: string | null, readonly brand_contact_email: string | null, readonly featured_eyebrow: string | null, readonly featured_href: string | null, readonly featured_title: string | null, readonly featured_title_accent: string | null, readonly featured_description: string | null, readonly featured_cta_label: string | null, readonly hero_eyebrow: string | null, readonly hero_headline: string, readonly hero_headline_accent: string | null, readonly hero_subheadline: string | null, readonly hero_primary_cta: string | null, readonly hero_secondary_cta: string | null, readonly hero_secondary_href: string | null, readonly footer_description: string | null, readonly footer_legal: string | null, readonly gtm_id: string | null, readonly ga4_id: string | null, readonly meta_pixel_id: string | null, readonly nav: ReadonlyArray<{ readonly __typename?: 'GridItem_Nav', readonly label: string, readonly href: string } | null> | null, readonly course_menu: ReadonlyArray<{ readonly __typename?: 'Set_CourseMenu_Group', readonly label: string, readonly hub_href: string | null, readonly icon: { readonly __typename?: 'LabeledValue', readonly value: string | null }, readonly links: ReadonlyArray<{ readonly __typename?: 'GridItem_CourseMenu_Links', readonly label: string, readonly href: string, readonly meta: string | null } | null> | null } | null> | null, readonly hero_trust: ReadonlyArray<{ readonly __typename?: 'GridItem_HeroTrust', readonly icon: string, readonly text: string } | null> | null, readonly footer_columns: ReadonlyArray<{ readonly __typename?: 'Set_FooterColumns_Column', readonly title: string, readonly links: ReadonlyArray<{ readonly __typename?: 'GridItem_FooterColumns_Links', readonly label: string, readonly href: string } | null> | null } | null> | null, readonly footer_social: ReadonlyArray<{ readonly __typename?: 'GridItem_FooterSocial', readonly href: string, readonly platform: { readonly __typename?: 'LabeledValue', readonly value: string | null } } | null> | null }
    | { readonly __typename?: 'GlobalSet_TrackingCodeManager' }
   | null };

export type GetSeoGlobalsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetSeoGlobalsQuery = { readonly __typename?: 'Query', readonly globalSet:
    | { readonly __typename?: 'GlobalSet_Footer' }
    | { readonly __typename?: 'GlobalSet_Seo', readonly seo_locale: string | null, readonly seo_keywords: string | null, readonly twitter_site_handle: string | null, readonly twitter_creator_handle: string | null, readonly organization_name: string | null, readonly organization_email: string | null, readonly organization_phone: string | null, readonly organization_address: string | null, readonly twitter_card_type: { readonly __typename?: 'LabeledValue', readonly value: string | null } | null, readonly organization_logo: { readonly __typename?: 'Asset_Assets', readonly url: string | null } | null }
    | { readonly __typename?: 'GlobalSet_Settings' }
    | { readonly __typename?: 'GlobalSet_TrackingCodeManager' }
   | null };

export type GetLegalPageBySlugQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type GetLegalPageBySlugQuery = { readonly __typename?: 'Query', readonly entry:
    | { readonly __typename?: 'Entry_Authors_Author' }
    | { readonly __typename?: 'Entry_Courses_Course' }
    | { readonly __typename?: 'Entry_Exams_Exam' }
    | { readonly __typename?: 'Entry_Faqs_Faq' }
    | { readonly __typename?: 'Entry_Features_Feature' }
    | { readonly __typename?: 'Entry_Legal_Legal', readonly slug: string, readonly title: string, readonly seo_title: string, readonly meta_description: string, readonly last_updated: string | null, readonly legal_body: string }
    | { readonly __typename?: 'Entry_Pages_About' }
    | { readonly __typename?: 'Entry_Pages_Affiliates' }
    | { readonly __typename?: 'Entry_Pages_ForSchools' }
    | { readonly __typename?: 'Entry_Pages_Home' }
    | { readonly __typename?: 'Entry_Pages_NclexHub' }
    | { readonly __typename?: 'Entry_Pages_PageSeo' }
    | { readonly __typename?: 'Entry_Pages_Refund' }
    | { readonly __typename?: 'Entry_Posts_Post' }
    | { readonly __typename?: 'Entry_Reviewers_Reviewer' }
    | { readonly __typename?: 'Entry_Sections_CredentialStrip' }
    | { readonly __typename?: 'Entry_Sections_FinalCta' }
    | { readonly __typename?: 'Entry_Sections_NgnDemo' }
    | { readonly __typename?: 'Entry_Sections_Outcomes' }
    | { readonly __typename?: 'Entry_Sections_PassPrediction' }
    | { readonly __typename?: 'Entry_Sections_Problem' }
    | { readonly __typename?: 'Entry_Sections_Steps' }
    | { readonly __typename?: 'Entry_Sections_WhyChoose' }
    | { readonly __typename?: 'Entry_Stats_Stat' }
    | { readonly __typename?: 'Entry_Testimonials_Testimonial' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Courses_Course' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Posts_Post' }
   | null };

export type GetPageSeoQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type GetPageSeoQuery = { readonly __typename?: 'Query', readonly entry:
    | { readonly __typename?: 'Entry_Authors_Author' }
    | { readonly __typename?: 'Entry_Courses_Course' }
    | { readonly __typename?: 'Entry_Exams_Exam' }
    | { readonly __typename?: 'Entry_Faqs_Faq' }
    | { readonly __typename?: 'Entry_Features_Feature' }
    | { readonly __typename?: 'Entry_Legal_Legal' }
    | { readonly __typename?: 'Entry_Pages_About' }
    | { readonly __typename?: 'Entry_Pages_Affiliates' }
    | { readonly __typename?: 'Entry_Pages_ForSchools' }
    | { readonly __typename?: 'Entry_Pages_Home' }
    | { readonly __typename?: 'Entry_Pages_NclexHub' }
    | { readonly __typename?: 'Entry_Pages_PageSeo', readonly seo_title: string, readonly meta_description: string }
    | { readonly __typename?: 'Entry_Pages_Refund' }
    | { readonly __typename?: 'Entry_Posts_Post' }
    | { readonly __typename?: 'Entry_Reviewers_Reviewer' }
    | { readonly __typename?: 'Entry_Sections_CredentialStrip' }
    | { readonly __typename?: 'Entry_Sections_FinalCta' }
    | { readonly __typename?: 'Entry_Sections_NgnDemo' }
    | { readonly __typename?: 'Entry_Sections_Outcomes' }
    | { readonly __typename?: 'Entry_Sections_PassPrediction' }
    | { readonly __typename?: 'Entry_Sections_Problem' }
    | { readonly __typename?: 'Entry_Sections_Steps' }
    | { readonly __typename?: 'Entry_Sections_WhyChoose' }
    | { readonly __typename?: 'Entry_Stats_Stat' }
    | { readonly __typename?: 'Entry_Testimonials_Testimonial' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Courses_Course' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Posts_Post' }
   | null };

export type GetProblemSectionQueryVariables = Exact<{ [key: string]: never; }>;


export type GetProblemSectionQuery = { readonly __typename?: 'Query', readonly entry:
    | { readonly __typename?: 'Entry_Authors_Author' }
    | { readonly __typename?: 'Entry_Courses_Course' }
    | { readonly __typename?: 'Entry_Exams_Exam' }
    | { readonly __typename?: 'Entry_Faqs_Faq' }
    | { readonly __typename?: 'Entry_Features_Feature' }
    | { readonly __typename?: 'Entry_Legal_Legal' }
    | { readonly __typename?: 'Entry_Pages_About' }
    | { readonly __typename?: 'Entry_Pages_Affiliates' }
    | { readonly __typename?: 'Entry_Pages_ForSchools' }
    | { readonly __typename?: 'Entry_Pages_Home' }
    | { readonly __typename?: 'Entry_Pages_NclexHub' }
    | { readonly __typename?: 'Entry_Pages_PageSeo' }
    | { readonly __typename?: 'Entry_Pages_Refund' }
    | { readonly __typename?: 'Entry_Posts_Post' }
    | { readonly __typename?: 'Entry_Reviewers_Reviewer' }
    | { readonly __typename?: 'Entry_Sections_CredentialStrip' }
    | { readonly __typename?: 'Entry_Sections_FinalCta' }
    | { readonly __typename?: 'Entry_Sections_NgnDemo' }
    | { readonly __typename?: 'Entry_Sections_Outcomes' }
    | { readonly __typename?: 'Entry_Sections_PassPrediction' }
    | { readonly __typename?: 'Entry_Sections_Problem', readonly eyebrow: string, readonly headline: string, readonly headline_accent: string | null, readonly lead: string | null, readonly image: string | null, readonly fail_value: string | null, readonly fail_label: string | null, readonly retake_value: string | null, readonly retake_label: string | null, readonly wait_value: string | null, readonly wait_label: string | null, readonly ps_pain_points: ReadonlyArray<{ readonly __typename?: 'GridItem_PsPainPoints', readonly label: string, readonly body: string } | null> | null }
    | { readonly __typename?: 'Entry_Sections_Steps' }
    | { readonly __typename?: 'Entry_Sections_WhyChoose' }
    | { readonly __typename?: 'Entry_Stats_Stat' }
    | { readonly __typename?: 'Entry_Testimonials_Testimonial' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Courses_Course' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Posts_Post' }
   | null };

export type GetStepsSectionQueryVariables = Exact<{ [key: string]: never; }>;


export type GetStepsSectionQuery = { readonly __typename?: 'Query', readonly entry:
    | { readonly __typename?: 'Entry_Authors_Author' }
    | { readonly __typename?: 'Entry_Courses_Course' }
    | { readonly __typename?: 'Entry_Exams_Exam' }
    | { readonly __typename?: 'Entry_Faqs_Faq' }
    | { readonly __typename?: 'Entry_Features_Feature' }
    | { readonly __typename?: 'Entry_Legal_Legal' }
    | { readonly __typename?: 'Entry_Pages_About' }
    | { readonly __typename?: 'Entry_Pages_Affiliates' }
    | { readonly __typename?: 'Entry_Pages_ForSchools' }
    | { readonly __typename?: 'Entry_Pages_Home' }
    | { readonly __typename?: 'Entry_Pages_NclexHub' }
    | { readonly __typename?: 'Entry_Pages_PageSeo' }
    | { readonly __typename?: 'Entry_Pages_Refund' }
    | { readonly __typename?: 'Entry_Posts_Post' }
    | { readonly __typename?: 'Entry_Reviewers_Reviewer' }
    | { readonly __typename?: 'Entry_Sections_CredentialStrip' }
    | { readonly __typename?: 'Entry_Sections_FinalCta' }
    | { readonly __typename?: 'Entry_Sections_NgnDemo' }
    | { readonly __typename?: 'Entry_Sections_Outcomes' }
    | { readonly __typename?: 'Entry_Sections_PassPrediction' }
    | { readonly __typename?: 'Entry_Sections_Problem' }
    | { readonly __typename?: 'Entry_Sections_Steps', readonly eyebrow: string, readonly headline: string, readonly headline_accent: string | null, readonly cta_label: string | null, readonly cta_note: string | null, readonly st_steps: ReadonlyArray<{ readonly __typename?: 'GridItem_StSteps', readonly n: string, readonly title: string, readonly body: string } | null> | null }
    | { readonly __typename?: 'Entry_Sections_WhyChoose' }
    | { readonly __typename?: 'Entry_Stats_Stat' }
    | { readonly __typename?: 'Entry_Testimonials_Testimonial' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Courses_Course' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Posts_Post' }
   | null };

export type GetOutcomesSectionQueryVariables = Exact<{ [key: string]: never; }>;


export type GetOutcomesSectionQuery = { readonly __typename?: 'Query', readonly entry:
    | { readonly __typename?: 'Entry_Authors_Author' }
    | { readonly __typename?: 'Entry_Courses_Course' }
    | { readonly __typename?: 'Entry_Exams_Exam' }
    | { readonly __typename?: 'Entry_Faqs_Faq' }
    | { readonly __typename?: 'Entry_Features_Feature' }
    | { readonly __typename?: 'Entry_Legal_Legal' }
    | { readonly __typename?: 'Entry_Pages_About' }
    | { readonly __typename?: 'Entry_Pages_Affiliates' }
    | { readonly __typename?: 'Entry_Pages_ForSchools' }
    | { readonly __typename?: 'Entry_Pages_Home' }
    | { readonly __typename?: 'Entry_Pages_NclexHub' }
    | { readonly __typename?: 'Entry_Pages_PageSeo' }
    | { readonly __typename?: 'Entry_Pages_Refund' }
    | { readonly __typename?: 'Entry_Posts_Post' }
    | { readonly __typename?: 'Entry_Reviewers_Reviewer' }
    | { readonly __typename?: 'Entry_Sections_CredentialStrip' }
    | { readonly __typename?: 'Entry_Sections_FinalCta' }
    | { readonly __typename?: 'Entry_Sections_NgnDemo' }
    | { readonly __typename?: 'Entry_Sections_Outcomes', readonly eyebrow: string, readonly headline: string, readonly headline_accent: string | null, readonly lead: string | null, readonly oc_items: ReadonlyArray<{ readonly __typename?: 'GridItem_OcItems', readonly stat: string, readonly stat_label: string | null, readonly headline: string, readonly body: string, readonly icon: { readonly __typename?: 'LabeledValue', readonly value: string | null } } | null> | null }
    | { readonly __typename?: 'Entry_Sections_PassPrediction' }
    | { readonly __typename?: 'Entry_Sections_Problem' }
    | { readonly __typename?: 'Entry_Sections_Steps' }
    | { readonly __typename?: 'Entry_Sections_WhyChoose' }
    | { readonly __typename?: 'Entry_Stats_Stat' }
    | { readonly __typename?: 'Entry_Testimonials_Testimonial' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Courses_Course' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Posts_Post' }
   | null };

export type GetWhyChooseSectionQueryVariables = Exact<{ [key: string]: never; }>;


export type GetWhyChooseSectionQuery = { readonly __typename?: 'Query', readonly entry:
    | { readonly __typename?: 'Entry_Authors_Author' }
    | { readonly __typename?: 'Entry_Courses_Course' }
    | { readonly __typename?: 'Entry_Exams_Exam' }
    | { readonly __typename?: 'Entry_Faqs_Faq' }
    | { readonly __typename?: 'Entry_Features_Feature' }
    | { readonly __typename?: 'Entry_Legal_Legal' }
    | { readonly __typename?: 'Entry_Pages_About' }
    | { readonly __typename?: 'Entry_Pages_Affiliates' }
    | { readonly __typename?: 'Entry_Pages_ForSchools' }
    | { readonly __typename?: 'Entry_Pages_Home' }
    | { readonly __typename?: 'Entry_Pages_NclexHub' }
    | { readonly __typename?: 'Entry_Pages_PageSeo' }
    | { readonly __typename?: 'Entry_Pages_Refund' }
    | { readonly __typename?: 'Entry_Posts_Post' }
    | { readonly __typename?: 'Entry_Reviewers_Reviewer' }
    | { readonly __typename?: 'Entry_Sections_CredentialStrip' }
    | { readonly __typename?: 'Entry_Sections_FinalCta' }
    | { readonly __typename?: 'Entry_Sections_NgnDemo' }
    | { readonly __typename?: 'Entry_Sections_Outcomes' }
    | { readonly __typename?: 'Entry_Sections_PassPrediction' }
    | { readonly __typename?: 'Entry_Sections_Problem' }
    | { readonly __typename?: 'Entry_Sections_Steps' }
    | { readonly __typename?: 'Entry_Sections_WhyChoose', readonly eyebrow: string, readonly headline: string, readonly headline_accent: string | null, readonly lead: string | null, readonly footnote: string | null, readonly wc_rows: ReadonlyArray<{ readonly __typename?: 'GridItem_WcRows', readonly label: string, readonly others: { readonly __typename?: 'LabeledValue', readonly value: string | null } } | null> | null }
    | { readonly __typename?: 'Entry_Stats_Stat' }
    | { readonly __typename?: 'Entry_Testimonials_Testimonial' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Courses_Course' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Posts_Post' }
   | null };

export type GetFinalCtaSectionQueryVariables = Exact<{ [key: string]: never; }>;


export type GetFinalCtaSectionQuery = { readonly __typename?: 'Query', readonly entry:
    | { readonly __typename?: 'Entry_Authors_Author' }
    | { readonly __typename?: 'Entry_Courses_Course' }
    | { readonly __typename?: 'Entry_Exams_Exam' }
    | { readonly __typename?: 'Entry_Faqs_Faq' }
    | { readonly __typename?: 'Entry_Features_Feature' }
    | { readonly __typename?: 'Entry_Legal_Legal' }
    | { readonly __typename?: 'Entry_Pages_About' }
    | { readonly __typename?: 'Entry_Pages_Affiliates' }
    | { readonly __typename?: 'Entry_Pages_ForSchools' }
    | { readonly __typename?: 'Entry_Pages_Home' }
    | { readonly __typename?: 'Entry_Pages_NclexHub' }
    | { readonly __typename?: 'Entry_Pages_PageSeo' }
    | { readonly __typename?: 'Entry_Pages_Refund' }
    | { readonly __typename?: 'Entry_Posts_Post' }
    | { readonly __typename?: 'Entry_Reviewers_Reviewer' }
    | { readonly __typename?: 'Entry_Sections_CredentialStrip' }
    | { readonly __typename?: 'Entry_Sections_FinalCta', readonly eyebrow: string, readonly headline: string, readonly headline_accent: string | null, readonly lead: string | null, readonly primary_label: string | null, readonly secondary_label: string | null, readonly secondary_href: string | null, readonly quote_text: string | null, readonly quote_name: string | null, readonly quote_outcome: string | null, readonly image: string | null, readonly stat1_label: string | null, readonly stat1_value: string | null, readonly stat2_label: string | null, readonly stat2_value: string | null, readonly fc_trust_bullets: ReadonlyArray<{ readonly __typename?: 'GridItem_FcTrustBullets', readonly label: string, readonly icon: { readonly __typename?: 'LabeledValue', readonly value: string | null } } | null> | null }
    | { readonly __typename?: 'Entry_Sections_NgnDemo' }
    | { readonly __typename?: 'Entry_Sections_Outcomes' }
    | { readonly __typename?: 'Entry_Sections_PassPrediction' }
    | { readonly __typename?: 'Entry_Sections_Problem' }
    | { readonly __typename?: 'Entry_Sections_Steps' }
    | { readonly __typename?: 'Entry_Sections_WhyChoose' }
    | { readonly __typename?: 'Entry_Stats_Stat' }
    | { readonly __typename?: 'Entry_Testimonials_Testimonial' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Courses_Course' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Posts_Post' }
   | null };

export type GetCredentialStripSectionQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCredentialStripSectionQuery = { readonly __typename?: 'Query', readonly entry:
    | { readonly __typename?: 'Entry_Authors_Author' }
    | { readonly __typename?: 'Entry_Courses_Course' }
    | { readonly __typename?: 'Entry_Exams_Exam' }
    | { readonly __typename?: 'Entry_Faqs_Faq' }
    | { readonly __typename?: 'Entry_Features_Feature' }
    | { readonly __typename?: 'Entry_Legal_Legal' }
    | { readonly __typename?: 'Entry_Pages_About' }
    | { readonly __typename?: 'Entry_Pages_Affiliates' }
    | { readonly __typename?: 'Entry_Pages_ForSchools' }
    | { readonly __typename?: 'Entry_Pages_Home' }
    | { readonly __typename?: 'Entry_Pages_NclexHub' }
    | { readonly __typename?: 'Entry_Pages_PageSeo' }
    | { readonly __typename?: 'Entry_Pages_Refund' }
    | { readonly __typename?: 'Entry_Posts_Post' }
    | { readonly __typename?: 'Entry_Reviewers_Reviewer' }
    | { readonly __typename?: 'Entry_Sections_CredentialStrip', readonly rating: string, readonly rating_label: string | null, readonly review_count: string | null, readonly cs_platforms: ReadonlyArray<string | null> | null, readonly schools_label: string | null, readonly cs_live_events: ReadonlyArray<{ readonly __typename?: 'GridItem_CsLiveEvents', readonly name: string, readonly city: string | null, readonly exam: string | null, readonly score: string | null, readonly time: string | null } | null> | null, readonly cs_schools: ReadonlyArray<{ readonly __typename?: 'GridItem_CsSchools', readonly name: string, readonly sub: string | null } | null> | null }
    | { readonly __typename?: 'Entry_Sections_FinalCta' }
    | { readonly __typename?: 'Entry_Sections_NgnDemo' }
    | { readonly __typename?: 'Entry_Sections_Outcomes' }
    | { readonly __typename?: 'Entry_Sections_PassPrediction' }
    | { readonly __typename?: 'Entry_Sections_Problem' }
    | { readonly __typename?: 'Entry_Sections_Steps' }
    | { readonly __typename?: 'Entry_Sections_WhyChoose' }
    | { readonly __typename?: 'Entry_Stats_Stat' }
    | { readonly __typename?: 'Entry_Testimonials_Testimonial' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Courses_Course' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Posts_Post' }
   | null };

export type GetPassPredictionSectionQueryVariables = Exact<{ [key: string]: never; }>;


export type GetPassPredictionSectionQuery = { readonly __typename?: 'Query', readonly entry:
    | { readonly __typename?: 'Entry_Authors_Author' }
    | { readonly __typename?: 'Entry_Courses_Course' }
    | { readonly __typename?: 'Entry_Exams_Exam' }
    | { readonly __typename?: 'Entry_Faqs_Faq' }
    | { readonly __typename?: 'Entry_Features_Feature' }
    | { readonly __typename?: 'Entry_Legal_Legal' }
    | { readonly __typename?: 'Entry_Pages_About' }
    | { readonly __typename?: 'Entry_Pages_Affiliates' }
    | { readonly __typename?: 'Entry_Pages_ForSchools' }
    | { readonly __typename?: 'Entry_Pages_Home' }
    | { readonly __typename?: 'Entry_Pages_NclexHub' }
    | { readonly __typename?: 'Entry_Pages_PageSeo' }
    | { readonly __typename?: 'Entry_Pages_Refund' }
    | { readonly __typename?: 'Entry_Posts_Post' }
    | { readonly __typename?: 'Entry_Reviewers_Reviewer' }
    | { readonly __typename?: 'Entry_Sections_CredentialStrip' }
    | { readonly __typename?: 'Entry_Sections_FinalCta' }
    | { readonly __typename?: 'Entry_Sections_NgnDemo' }
    | { readonly __typename?: 'Entry_Sections_Outcomes' }
    | { readonly __typename?: 'Entry_Sections_PassPrediction', readonly eyebrow: string, readonly headline: string, readonly headline_accent: string | null, readonly lead: string | null, readonly pp_bullets: ReadonlyArray<string | null> | null, readonly widget_title: string | null, readonly widget_meta: string | null, readonly widget_score: number | null, readonly widget_band_caption: string | null, readonly focus_label: string | null, readonly pp_focus: ReadonlyArray<{ readonly __typename?: 'GridItem_PpFocus', readonly label: string, readonly value: number } | null> | null }
    | { readonly __typename?: 'Entry_Sections_Problem' }
    | { readonly __typename?: 'Entry_Sections_Steps' }
    | { readonly __typename?: 'Entry_Sections_WhyChoose' }
    | { readonly __typename?: 'Entry_Stats_Stat' }
    | { readonly __typename?: 'Entry_Testimonials_Testimonial' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Courses_Course' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Posts_Post' }
   | null };

export type GetNgnDemoSectionQueryVariables = Exact<{ [key: string]: never; }>;


export type GetNgnDemoSectionQuery = { readonly __typename?: 'Query', readonly entry:
    | { readonly __typename?: 'Entry_Authors_Author' }
    | { readonly __typename?: 'Entry_Courses_Course' }
    | { readonly __typename?: 'Entry_Exams_Exam' }
    | { readonly __typename?: 'Entry_Faqs_Faq' }
    | { readonly __typename?: 'Entry_Features_Feature' }
    | { readonly __typename?: 'Entry_Legal_Legal' }
    | { readonly __typename?: 'Entry_Pages_About' }
    | { readonly __typename?: 'Entry_Pages_Affiliates' }
    | { readonly __typename?: 'Entry_Pages_ForSchools' }
    | { readonly __typename?: 'Entry_Pages_Home' }
    | { readonly __typename?: 'Entry_Pages_NclexHub' }
    | { readonly __typename?: 'Entry_Pages_PageSeo' }
    | { readonly __typename?: 'Entry_Pages_Refund' }
    | { readonly __typename?: 'Entry_Posts_Post' }
    | { readonly __typename?: 'Entry_Reviewers_Reviewer' }
    | { readonly __typename?: 'Entry_Sections_CredentialStrip' }
    | { readonly __typename?: 'Entry_Sections_FinalCta' }
    | { readonly __typename?: 'Entry_Sections_NgnDemo', readonly eyebrow: string | null, readonly headline: string, readonly headline_accent: string | null, readonly headline_suffix: string | null, readonly subline: string | null, readonly ngn_cards: ReadonlyArray<{ readonly __typename?: 'GridItem_NgnCards', readonly item_type_label: string, readonly bank_count: string | null, readonly category: string | null, readonly stem: string, readonly rationale: string, readonly bowtie_condition: string | null, readonly cloze_sentence: string | null, readonly cloze_blanks: ReadonlyArray<string | null> | null, readonly cloze_chips: ReadonlyArray<string | null> | null, readonly matrix_columns: ReadonlyArray<string | null> | null, readonly highlight_text: string | null, readonly layout: { readonly __typename?: 'LabeledValue', readonly value: string | null }, readonly options: ReadonlyArray<{ readonly __typename?: 'GridItem_NgnCards_Options', readonly text: string, readonly correct: boolean | null } | null> | null, readonly matrix_rows: ReadonlyArray<{ readonly __typename?: 'GridItem_NgnCards_MatrixRows', readonly label: string, readonly correct_column: number | null } | null> | null, readonly trend_series: ReadonlyArray<{ readonly __typename?: 'GridItem_NgnCards_TrendSeries', readonly time: string, readonly value: string, readonly flag: boolean | null } | null> | null, readonly cluster_steps: ReadonlyArray<{ readonly __typename?: 'GridItem_NgnCards_ClusterSteps', readonly label: string, readonly outcome: string | null } | null> | null } | null> | null }
    | { readonly __typename?: 'Entry_Sections_Outcomes' }
    | { readonly __typename?: 'Entry_Sections_PassPrediction' }
    | { readonly __typename?: 'Entry_Sections_Problem' }
    | { readonly __typename?: 'Entry_Sections_Steps' }
    | { readonly __typename?: 'Entry_Sections_WhyChoose' }
    | { readonly __typename?: 'Entry_Stats_Stat' }
    | { readonly __typename?: 'Entry_Testimonials_Testimonial' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Footer_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Courses_Course' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_About' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Affiliates' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_ForSchools' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Home' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_NclexHub' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_PageSeo' }
    | { readonly __typename?: 'NavEntryPage_Header_Pages_Refund' }
    | { readonly __typename?: 'NavEntryPage_Header_Posts_Post' }
   | null };

export type GetAllStatsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllStatsQuery = { readonly __typename?: 'Query', readonly entries: { readonly __typename?: 'EntryInterfacePagination', readonly data: ReadonlyArray<
      | { readonly __typename?: 'Entry_Authors_Author' }
      | { readonly __typename?: 'Entry_Courses_Course' }
      | { readonly __typename?: 'Entry_Exams_Exam' }
      | { readonly __typename?: 'Entry_Faqs_Faq' }
      | { readonly __typename?: 'Entry_Features_Feature' }
      | { readonly __typename?: 'Entry_Legal_Legal' }
      | { readonly __typename?: 'Entry_Pages_About' }
      | { readonly __typename?: 'Entry_Pages_Affiliates' }
      | { readonly __typename?: 'Entry_Pages_ForSchools' }
      | { readonly __typename?: 'Entry_Pages_Home' }
      | { readonly __typename?: 'Entry_Pages_NclexHub' }
      | { readonly __typename?: 'Entry_Pages_PageSeo' }
      | { readonly __typename?: 'Entry_Pages_Refund' }
      | { readonly __typename?: 'Entry_Posts_Post' }
      | { readonly __typename?: 'Entry_Reviewers_Reviewer' }
      | { readonly __typename?: 'Entry_Sections_CredentialStrip' }
      | { readonly __typename?: 'Entry_Sections_FinalCta' }
      | { readonly __typename?: 'Entry_Sections_NgnDemo' }
      | { readonly __typename?: 'Entry_Sections_Outcomes' }
      | { readonly __typename?: 'Entry_Sections_PassPrediction' }
      | { readonly __typename?: 'Entry_Sections_Problem' }
      | { readonly __typename?: 'Entry_Sections_Steps' }
      | { readonly __typename?: 'Entry_Sections_WhyChoose' }
      | { readonly __typename?: 'Entry_Stats_Stat', readonly id: string, readonly value: number, readonly suffix: string | null, readonly label: string, readonly format: { readonly __typename?: 'LabeledValue', readonly value: string | null } }
      | { readonly __typename?: 'Entry_Testimonials_Testimonial' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_About' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_Affiliates' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_ForSchools' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_Home' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_NclexHub' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_PageSeo' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_Refund' }
      | { readonly __typename?: 'NavEntryPage_Header_Courses_Course' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_About' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_Affiliates' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_ForSchools' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_Home' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_NclexHub' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_PageSeo' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_Refund' }
      | { readonly __typename?: 'NavEntryPage_Header_Posts_Post' }
    > } | null };

export type GetAllTestimonialsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllTestimonialsQuery = { readonly __typename?: 'Query', readonly entries: { readonly __typename?: 'EntryInterfacePagination', readonly data: ReadonlyArray<
      | { readonly __typename?: 'Entry_Authors_Author' }
      | { readonly __typename?: 'Entry_Courses_Course' }
      | { readonly __typename?: 'Entry_Exams_Exam' }
      | { readonly __typename?: 'Entry_Faqs_Faq' }
      | { readonly __typename?: 'Entry_Features_Feature' }
      | { readonly __typename?: 'Entry_Legal_Legal' }
      | { readonly __typename?: 'Entry_Pages_About' }
      | { readonly __typename?: 'Entry_Pages_Affiliates' }
      | { readonly __typename?: 'Entry_Pages_ForSchools' }
      | { readonly __typename?: 'Entry_Pages_Home' }
      | { readonly __typename?: 'Entry_Pages_NclexHub' }
      | { readonly __typename?: 'Entry_Pages_PageSeo' }
      | { readonly __typename?: 'Entry_Pages_Refund' }
      | { readonly __typename?: 'Entry_Posts_Post' }
      | { readonly __typename?: 'Entry_Reviewers_Reviewer' }
      | { readonly __typename?: 'Entry_Sections_CredentialStrip' }
      | { readonly __typename?: 'Entry_Sections_FinalCta' }
      | { readonly __typename?: 'Entry_Sections_NgnDemo' }
      | { readonly __typename?: 'Entry_Sections_Outcomes' }
      | { readonly __typename?: 'Entry_Sections_PassPrediction' }
      | { readonly __typename?: 'Entry_Sections_Problem' }
      | { readonly __typename?: 'Entry_Sections_Steps' }
      | { readonly __typename?: 'Entry_Sections_WhyChoose' }
      | { readonly __typename?: 'Entry_Stats_Stat' }
      | { readonly __typename?: 'Entry_Testimonials_Testimonial', readonly slug: string, readonly name: string, readonly role: string | null, readonly exam: string, readonly quote: string, readonly score: string, readonly initial: string, readonly photo: string | null }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_About' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_Affiliates' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_ForSchools' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_Home' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_NclexHub' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_PageSeo' }
      | { readonly __typename?: 'NavEntryPage_Footer_Pages_Refund' }
      | { readonly __typename?: 'NavEntryPage_Header_Courses_Course' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_About' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_Affiliates' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_ForSchools' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_Home' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_NclexHub' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_PageSeo' }
      | { readonly __typename?: 'NavEntryPage_Header_Pages_Refund' }
      | { readonly __typename?: 'NavEntryPage_Header_Posts_Post' }
    > } | null };


export const GetAllExamsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetAllExams"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entries"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"collection"},"value":{"kind":"StringValue","value":"exams","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"50"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Entry_Exams_Exam"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"meta"}},{"kind":"Field","name":{"kind":"Name","value":"mockup"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"Field","name":{"kind":"Name","value":"color"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"Field","name":{"kind":"Name","value":"features"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetAllExamsQuery, GetAllExamsQueryVariables>;
export const GetAllFaqsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetAllFaqs"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entries"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"collection"},"value":{"kind":"StringValue","value":"faqs","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"100"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Entry_Faqs_Faq"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"question"}},{"kind":"Field","name":{"kind":"Name","value":"answer"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"format"},"value":{"kind":"StringValue","value":"markdown","block":false}}]}]}}]}}]}}]}}]} as unknown as DocumentNode<GetAllFaqsQuery, GetAllFaqsQueryVariables>;
export const GetAllFeaturesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetAllFeatures"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entries"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"collection"},"value":{"kind":"StringValue","value":"features","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"50"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Entry_Features_Feature"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"icon"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetAllFeaturesQuery, GetAllFeaturesQueryVariables>;
export const GetSiteGlobalsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetSiteGlobals"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"globalSet"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"handle"},"value":{"kind":"StringValue","value":"settings","block":false}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"GlobalSet_Settings"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"brand_name"}},{"kind":"Field","name":{"kind":"Name","value":"brand_mark"}},{"kind":"Field","name":{"kind":"Name","value":"brand_tagline"}},{"kind":"Field","name":{"kind":"Name","value":"brand_contact_email"}},{"kind":"Field","name":{"kind":"Name","value":"nav"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"href"}}]}},{"kind":"Field","name":{"kind":"Name","value":"course_menu"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Set_CourseMenu_Group"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"icon"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"Field","name":{"kind":"Name","value":"hub_href"}},{"kind":"Field","name":{"kind":"Name","value":"links"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"href"}},{"kind":"Field","name":{"kind":"Name","value":"meta"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"featured_eyebrow"}},{"kind":"Field","name":{"kind":"Name","value":"featured_href"}},{"kind":"Field","name":{"kind":"Name","value":"featured_title"}},{"kind":"Field","name":{"kind":"Name","value":"featured_title_accent"}},{"kind":"Field","name":{"kind":"Name","value":"featured_description"}},{"kind":"Field","name":{"kind":"Name","value":"featured_cta_label"}},{"kind":"Field","name":{"kind":"Name","value":"hero_eyebrow"}},{"kind":"Field","name":{"kind":"Name","value":"hero_headline"}},{"kind":"Field","name":{"kind":"Name","value":"hero_headline_accent"}},{"kind":"Field","name":{"kind":"Name","value":"hero_subheadline"}},{"kind":"Field","name":{"kind":"Name","value":"hero_primary_cta"}},{"kind":"Field","name":{"kind":"Name","value":"hero_secondary_cta"}},{"kind":"Field","name":{"kind":"Name","value":"hero_secondary_href"}},{"kind":"Field","name":{"kind":"Name","value":"hero_trust"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"icon"}},{"kind":"Field","name":{"kind":"Name","value":"text"}}]}},{"kind":"Field","name":{"kind":"Name","value":"footer_description"}},{"kind":"Field","name":{"kind":"Name","value":"footer_legal"}},{"kind":"Field","name":{"kind":"Name","value":"footer_columns"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Set_FooterColumns_Column"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"links"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"href"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"footer_social"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"platform"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"Field","name":{"kind":"Name","value":"href"}}]}},{"kind":"Field","name":{"kind":"Name","value":"gtm_id"}},{"kind":"Field","name":{"kind":"Name","value":"ga4_id"}},{"kind":"Field","name":{"kind":"Name","value":"meta_pixel_id"}}]}}]}}]}}]} as unknown as DocumentNode<GetSiteGlobalsQuery, GetSiteGlobalsQueryVariables>;
export const GetSeoGlobalsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetSeoGlobals"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"globalSet"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"handle"},"value":{"kind":"StringValue","value":"seo","block":false}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"GlobalSet_Seo"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seo_locale"}},{"kind":"Field","name":{"kind":"Name","value":"seo_keywords"}},{"kind":"Field","name":{"kind":"Name","value":"twitter_card_type"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"Field","name":{"kind":"Name","value":"twitter_site_handle"}},{"kind":"Field","name":{"kind":"Name","value":"twitter_creator_handle"}},{"kind":"Field","name":{"kind":"Name","value":"organization_name"}},{"kind":"Field","name":{"kind":"Name","value":"organization_logo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"organization_email"}},{"kind":"Field","name":{"kind":"Name","value":"organization_phone"}},{"kind":"Field","name":{"kind":"Name","value":"organization_address"}}]}}]}}]}}]} as unknown as DocumentNode<GetSeoGlobalsQuery, GetSeoGlobalsQueryVariables>;
export const GetLegalPageBySlugDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetLegalPageBySlug"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"slug"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entry"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"collection"},"value":{"kind":"StringValue","value":"legal","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"slug"},"value":{"kind":"Variable","name":{"kind":"Name","value":"slug"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Entry_Legal_Legal"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"seo_title"}},{"kind":"Field","name":{"kind":"Name","value":"meta_description"}},{"kind":"Field","name":{"kind":"Name","value":"last_updated"}},{"kind":"Field","name":{"kind":"Name","value":"legal_body"}}]}}]}}]}}]} as unknown as DocumentNode<GetLegalPageBySlugQuery, GetLegalPageBySlugQueryVariables>;
export const GetPageSeoDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPageSeo"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"slug"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entry"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"collection"},"value":{"kind":"StringValue","value":"pages","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"slug"},"value":{"kind":"Variable","name":{"kind":"Name","value":"slug"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Entry_Pages_PageSeo"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seo_title"}},{"kind":"Field","name":{"kind":"Name","value":"meta_description"}}]}}]}}]}}]} as unknown as DocumentNode<GetPageSeoQuery, GetPageSeoQueryVariables>;
export const GetProblemSectionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetProblemSection"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entry"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"collection"},"value":{"kind":"StringValue","value":"sections","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"slug"},"value":{"kind":"StringValue","value":"problem","block":false}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Entry_Sections_Problem"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"eyebrow"}},{"kind":"Field","name":{"kind":"Name","value":"headline"}},{"kind":"Field","name":{"kind":"Name","value":"headline_accent"}},{"kind":"Field","name":{"kind":"Name","value":"lead"}},{"kind":"Field","name":{"kind":"Name","value":"ps_pain_points"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"body"}}]}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"fail_value"}},{"kind":"Field","name":{"kind":"Name","value":"fail_label"}},{"kind":"Field","name":{"kind":"Name","value":"retake_value"}},{"kind":"Field","name":{"kind":"Name","value":"retake_label"}},{"kind":"Field","name":{"kind":"Name","value":"wait_value"}},{"kind":"Field","name":{"kind":"Name","value":"wait_label"}}]}}]}}]}}]} as unknown as DocumentNode<GetProblemSectionQuery, GetProblemSectionQueryVariables>;
export const GetStepsSectionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetStepsSection"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entry"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"collection"},"value":{"kind":"StringValue","value":"sections","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"slug"},"value":{"kind":"StringValue","value":"steps","block":false}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Entry_Sections_Steps"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"eyebrow"}},{"kind":"Field","name":{"kind":"Name","value":"headline"}},{"kind":"Field","name":{"kind":"Name","value":"headline_accent"}},{"kind":"Field","name":{"kind":"Name","value":"st_steps"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"n"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}}]}},{"kind":"Field","name":{"kind":"Name","value":"cta_label"}},{"kind":"Field","name":{"kind":"Name","value":"cta_note"}}]}}]}}]}}]} as unknown as DocumentNode<GetStepsSectionQuery, GetStepsSectionQueryVariables>;
export const GetOutcomesSectionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetOutcomesSection"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entry"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"collection"},"value":{"kind":"StringValue","value":"sections","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"slug"},"value":{"kind":"StringValue","value":"outcomes","block":false}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Entry_Sections_Outcomes"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"eyebrow"}},{"kind":"Field","name":{"kind":"Name","value":"headline"}},{"kind":"Field","name":{"kind":"Name","value":"headline_accent"}},{"kind":"Field","name":{"kind":"Name","value":"lead"}},{"kind":"Field","name":{"kind":"Name","value":"oc_items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"icon"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"Field","name":{"kind":"Name","value":"stat"}},{"kind":"Field","name":{"kind":"Name","value":"stat_label"}},{"kind":"Field","name":{"kind":"Name","value":"headline"}},{"kind":"Field","name":{"kind":"Name","value":"body"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetOutcomesSectionQuery, GetOutcomesSectionQueryVariables>;
export const GetWhyChooseSectionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetWhyChooseSection"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entry"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"collection"},"value":{"kind":"StringValue","value":"sections","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"slug"},"value":{"kind":"StringValue","value":"why-choose","block":false}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Entry_Sections_WhyChoose"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"eyebrow"}},{"kind":"Field","name":{"kind":"Name","value":"headline"}},{"kind":"Field","name":{"kind":"Name","value":"headline_accent"}},{"kind":"Field","name":{"kind":"Name","value":"lead"}},{"kind":"Field","name":{"kind":"Name","value":"wc_rows"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"others"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"footnote"}}]}}]}}]}}]} as unknown as DocumentNode<GetWhyChooseSectionQuery, GetWhyChooseSectionQueryVariables>;
export const GetFinalCtaSectionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetFinalCtaSection"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entry"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"collection"},"value":{"kind":"StringValue","value":"sections","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"slug"},"value":{"kind":"StringValue","value":"final-cta","block":false}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Entry_Sections_FinalCta"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"eyebrow"}},{"kind":"Field","name":{"kind":"Name","value":"headline"}},{"kind":"Field","name":{"kind":"Name","value":"headline_accent"}},{"kind":"Field","name":{"kind":"Name","value":"lead"}},{"kind":"Field","name":{"kind":"Name","value":"fc_trust_bullets"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"icon"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"Field","name":{"kind":"Name","value":"label"}}]}},{"kind":"Field","name":{"kind":"Name","value":"primary_label"}},{"kind":"Field","name":{"kind":"Name","value":"secondary_label"}},{"kind":"Field","name":{"kind":"Name","value":"secondary_href"}},{"kind":"Field","name":{"kind":"Name","value":"quote_text"}},{"kind":"Field","name":{"kind":"Name","value":"quote_name"}},{"kind":"Field","name":{"kind":"Name","value":"quote_outcome"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"stat1_label"}},{"kind":"Field","name":{"kind":"Name","value":"stat1_value"}},{"kind":"Field","name":{"kind":"Name","value":"stat2_label"}},{"kind":"Field","name":{"kind":"Name","value":"stat2_value"}}]}}]}}]}}]} as unknown as DocumentNode<GetFinalCtaSectionQuery, GetFinalCtaSectionQueryVariables>;
export const GetCredentialStripSectionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetCredentialStripSection"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entry"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"collection"},"value":{"kind":"StringValue","value":"sections","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"slug"},"value":{"kind":"StringValue","value":"credential-strip","block":false}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Entry_Sections_CredentialStrip"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"rating"}},{"kind":"Field","name":{"kind":"Name","value":"rating_label"}},{"kind":"Field","name":{"kind":"Name","value":"review_count"}},{"kind":"Field","name":{"kind":"Name","value":"cs_platforms"}},{"kind":"Field","name":{"kind":"Name","value":"cs_live_events"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"city"}},{"kind":"Field","name":{"kind":"Name","value":"exam"}},{"kind":"Field","name":{"kind":"Name","value":"score"}},{"kind":"Field","name":{"kind":"Name","value":"time"}}]}},{"kind":"Field","name":{"kind":"Name","value":"schools_label"}},{"kind":"Field","name":{"kind":"Name","value":"cs_schools"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"sub"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetCredentialStripSectionQuery, GetCredentialStripSectionQueryVariables>;
export const GetPassPredictionSectionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPassPredictionSection"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entry"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"collection"},"value":{"kind":"StringValue","value":"sections","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"slug"},"value":{"kind":"StringValue","value":"pass-prediction","block":false}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Entry_Sections_PassPrediction"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"eyebrow"}},{"kind":"Field","name":{"kind":"Name","value":"headline"}},{"kind":"Field","name":{"kind":"Name","value":"headline_accent"}},{"kind":"Field","name":{"kind":"Name","value":"lead"}},{"kind":"Field","name":{"kind":"Name","value":"pp_bullets"}},{"kind":"Field","name":{"kind":"Name","value":"widget_title"}},{"kind":"Field","name":{"kind":"Name","value":"widget_meta"}},{"kind":"Field","name":{"kind":"Name","value":"widget_score"}},{"kind":"Field","name":{"kind":"Name","value":"widget_band_caption"}},{"kind":"Field","name":{"kind":"Name","value":"focus_label"}},{"kind":"Field","name":{"kind":"Name","value":"pp_focus"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetPassPredictionSectionQuery, GetPassPredictionSectionQueryVariables>;
export const GetNgnDemoSectionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetNgnDemoSection"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entry"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"collection"},"value":{"kind":"StringValue","value":"sections","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"slug"},"value":{"kind":"StringValue","value":"ngn-demo","block":false}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Entry_Sections_NgnDemo"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"eyebrow"}},{"kind":"Field","name":{"kind":"Name","value":"headline"}},{"kind":"Field","name":{"kind":"Name","value":"headline_accent"}},{"kind":"Field","name":{"kind":"Name","value":"headline_suffix"}},{"kind":"Field","name":{"kind":"Name","value":"subline"}},{"kind":"Field","name":{"kind":"Name","value":"ngn_cards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"layout"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"Field","name":{"kind":"Name","value":"item_type_label"}},{"kind":"Field","name":{"kind":"Name","value":"bank_count"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"stem"}},{"kind":"Field","name":{"kind":"Name","value":"rationale"}},{"kind":"Field","name":{"kind":"Name","value":"bowtie_condition"}},{"kind":"Field","name":{"kind":"Name","value":"options"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"correct"}}]}},{"kind":"Field","name":{"kind":"Name","value":"cloze_sentence"}},{"kind":"Field","name":{"kind":"Name","value":"cloze_blanks"}},{"kind":"Field","name":{"kind":"Name","value":"cloze_chips"}},{"kind":"Field","name":{"kind":"Name","value":"matrix_columns"}},{"kind":"Field","name":{"kind":"Name","value":"matrix_rows"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"correct_column"}}]}},{"kind":"Field","name":{"kind":"Name","value":"trend_series"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"time"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"flag"}}]}},{"kind":"Field","name":{"kind":"Name","value":"highlight_text"}},{"kind":"Field","name":{"kind":"Name","value":"cluster_steps"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"outcome"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetNgnDemoSectionQuery, GetNgnDemoSectionQueryVariables>;
export const GetAllStatsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetAllStats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entries"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"collection"},"value":{"kind":"StringValue","value":"stats","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"20"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Entry_Stats_Stat"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"suffix"}},{"kind":"Field","name":{"kind":"Name","value":"format"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"Field","name":{"kind":"Name","value":"label"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetAllStatsQuery, GetAllStatsQueryVariables>;
export const GetAllTestimonialsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetAllTestimonials"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"entries"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"collection"},"value":{"kind":"StringValue","value":"testimonials","block":false}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"50"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Entry_Testimonials_Testimonial"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"exam"}},{"kind":"Field","name":{"kind":"Name","value":"quote"}},{"kind":"Field","name":{"kind":"Name","value":"score"}},{"kind":"Field","name":{"kind":"Name","value":"initial"}},{"kind":"Field","name":{"kind":"Name","value":"photo"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetAllTestimonialsQuery, GetAllTestimonialsQueryVariables>;