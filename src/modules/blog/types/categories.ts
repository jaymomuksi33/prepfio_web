/**
 * Category — taxonomy term used to group blog posts.
 *
 * Mirrors a Statamic taxonomy term: a slug-keyed entity with a display name,
 * a short description, and a tagline used as the category hero subheading.
 * Categories are referenced from `BlogPost.categorySlug` (foreign key); the
 * fetcher layer joins them at read time so renderers never need to do
 * lookups inline.
 */
export interface Category {
  readonly slug: string;
  readonly name: string;
  readonly description: string;
  readonly tagline: string;
}
