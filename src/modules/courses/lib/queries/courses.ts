/** Full field selection for a course entry — shared by list + by-slug queries. */
const COURSE_FRAGMENT = /* GraphQL */ `
  ... on Entry_Courses_Course {
    slug
    title
    meta_description
    seo_title
    og_title
    og_description
    og_type { value }
    last_modified
    robots_indexing { value }
    robots_follow_links { value }
    enable_structured_data
    color { value }
    parent_course { slug }
    hero_eyebrow
    hero_h1
    hero_h1_accent
    hero_credibility_subline
    hero_primary_label
    hero_primary_action { value }
    hero_primary_href
    hero_secondary_label
    hero_secondary_action { value }
    hero_secondary_href
    hero_video_url
    hero_video_poster
    hero_badges
    hero_free_trial_headline
    hero_free_trial_sublabel
    stats_strip { value label emphasis }
    social_bold_value
    social_bold_label
    social_passrate_value
    social_passrate_label
    social_quote_name
    social_quote_credentials
    social_quote_title
    social_quote_text
    social_quote_photo
    guarantee_badge_text
    guarantee_headline
    guarantee_bullets
    guarantee_eligibility
    pricing_tiers {
      tier_id
      name
      badge { value }
      recommended_for
      description
      features
      recommended_duration { value }
      trust_badges { value }
      prices { duration { value } sale original }
      cta_label
      cta_action { value }
      cta_href
    }
    pricing_eyebrow
    pricing_headline
    pricing_headline_accent
    pricing_headline_suffix
    pricing_subline
    comparison_columns { col_id name badge { value } note description }
    comparison_rows { label cells { tier_id value } }
    instructors_eyebrow
    instructors_headline
    instructors_headline_accent
    instructors_headline_suffix
    instructors_subline
    case_studies_eyebrow
    case_studies_headline
    case_studies_headline_accent
    case_studies_headline_suffix
    case_studies_subline
    exit_headline
    exit_offer_label
    exit_discount_pct
    exit_disclaimer
    faq { question answer }
    instructors { name credentials specialty profile_href photo bio }
    case_studies { student_name weeks before_score after_score quote photo }
    related_courses { blurb course { slug title } }
    whofor_eyebrow
    whofor_headline
    whofor_headline_accent
    whofor_headline_suffix
    whofor_subline
    whofor_personas { icon { value } headline description recommended_tier_id recommended_label plan_meta testimonial_quote testimonial_attribution }
    feature_grid_eyebrow
    feature_grid_headline
    feature_grid_headline_accent
    feature_grid_headline_suffix
    feature_grid_subline
    feature_grid_features { icon { value } headline description }
    why_choose_eyebrow
    why_choose_headline
    why_choose_headline_accent
    why_choose_headline_suffix
    why_choose_subline
    why_choose_benefits { icon { value } outcome explainer }
    how_it_works_eyebrow
    how_it_works_headline
    how_it_works_headline_accent
    how_it_works_headline_suffix
    how_it_works_subline
    how_it_works_cta_label
    how_it_works_steps { title description meta }
    testimonials_block_eyebrow
    testimonials_block_headline
    testimonials_block_headline_accent
    testimonials_block_headline_suffix
    testimonials_block_subline
    testimonials_block_items { name role outcome quote rating }
    retake_eyebrow
    retake_headline
    retake_lead
    retake_items { amount label tone { value } }
    authorship_eyebrow
    authorship_headline
    authorship_headline_accent
    authorship_headline_suffix
    authorship_subline
    authorship_qc_steps
    authorship_stats { value label emphasis }
    pass_feed_events { name city outcome time }
    sub_product_cards { href title price_from highlight description features course { slug } }
    specialty_tabs {
      tab_id { value }
      board { value }
      href
      label
      questions_count
      price_from
      description
      stats { value label emphasis }
      course { slug }
    }
    curriculum {
      ... on Set_Curriculum_Section {
        group { value }
        title
        description
        bundle_price
        bundle_savings
        modules { name slug price video_count question_count outcome_proof }
      }
    }
    ce_contact_hours
    ce_accreditation
    ce_badge_image_alt
    exam_diff_eyebrow
    exam_diff_intro
    exam_diff_why
    exam_diff_takeaway
    exam_diff_a_name
    exam_diff_b_name
    exam_diff_headline
    exam_diff_rows { attribute exam_a exam_b }
    board_comparator_headline
    board_comparator_rows { attribute aanp ancc }
    employer_headline
    employer_description
    employer_bullets
    employer_download_label
    employer_download_href
    career_headline
    career_avg_salary_lift
    career_description
    career_bullets
    subject_matrix_eyebrow
    subject_matrix_headline
    subject_matrix_headline_accent
    subject_matrix_headline_suffix
    subject_matrix_subline
    subject_matrix_subjects { icon { value } name meta question_count video_hours tested school_note }
    school_cutoffs_eyebrow
    school_cutoffs_headline
    school_cutoffs_headline_accent
    school_cutoffs_headline_suffix
    school_cutoffs_subline
    school_cutoffs_suffix
    school_cutoffs_schools { school program_label location cutoff cutoff_label tier { value } note }
    ngn_angle_eyebrow
    ngn_angle_headline
    ngn_angle_headline_accent
    ngn_angle_headline_suffix
    ngn_angle_subline
    ngn_angle_why
    ngn_angle_items { item_type tests fail }
    ngn_angle_takeaway
    test_plan_eyebrow
    test_plan_headline
    test_plan_headline_accent
    test_plan_headline_suffix
    test_plan_subline
    test_plan_rows { category weight items }
    test_plan_takeaway
    self_paced_eyebrow
    self_paced_headline
    self_paced_headline_accent
    self_paced_headline_suffix
    self_paced_subline
    self_paced_items { icon { value } title description }
    final_cta_eyebrow
    final_cta_headline
    final_cta_headline_accent
    final_cta_body
    final_cta_bullets
    final_cta_primary_label
    final_cta_primary_action { value }
    final_cta_primary_href
    final_cta_secondary_label
    final_cta_secondary_action { value }
    final_cta_secondary_href
    legal_disclaimer
  }
`;

export const GET_ALL_COURSES_QUERY = /* GraphQL */ `
  query GetAllCourses {
    entries(collection: "courses", limit: 100) {
      data { ${COURSE_FRAGMENT} }
    }
  }
`;

export const GET_COURSE_BY_SLUG_QUERY = /* GraphQL */ `
  query GetCourseBySlug($slug: String!) {
    entry(collection: "courses", slug: $slug) { ${COURSE_FRAGMENT} }
  }
`;
