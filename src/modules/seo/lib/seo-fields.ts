/**
 * The SEO field selection common to every Statamic blueprint that carries the
 * `seo_metadata` / `og_meta` / `robots` fieldsets (posts, categories, courses,
 * pages…). It was copy-pasted into each GraphQL query; centralising it here
 * keeps the selections in sync.
 *
 * Only the *universal* core lives here — fields that not every blueprint
 * exposes (`og_image`, `og_image_alt`, `last_modified`, `enable_structured_data`,
 * `schema_type`) stay inline in the queries that need them, so interpolating
 * this constant never selects a field a collection doesn't have.
 *
 * GraphQL field order is not significant, so queries interpolate
 * `${SEO_CORE_FIELDS}` first and append their own extras.
 */
export const SEO_CORE_FIELDS = /* GraphQL */ `
  seo_title
  meta_description
  og_title
  og_description
  og_type { value }
  robots_indexing { value }
  robots_follow_links { value }
`;
