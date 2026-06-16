/**
 * Shared helpers for mapping Statamic GraphQL responses into the app's typed
 * domain models. Statamic exposes select fields as `LabeledValue { value, label }`,
 * markdown/Bard text as HTML strings, and collection queries as
 * `{ entries: { data: [...] } }`. These helpers centralise the boilerplate so
 * each module's mapper stays focused on its own shape.
 */

/** Statamic select/radio fieldtype GraphQL shape. */
export interface LabeledValue {
  readonly value: string | null;
  readonly label: string | null;
}

/** A paginated collection query result. */
export interface EntriesResult<T> {
  readonly entries: { readonly data: ReadonlyArray<T | null> | null } | null;
}

/** A single-entry query result. */
export interface EntryResult<T> {
  readonly entry: T | null;
}

/**
 * A paginated collection query result. Statamic's GraphQL `entries` query
 * returns Laravel's pagination envelope (`current_page`, `last_page`, `total`,
 * `has_more_pages`, …) alongside `data` when the query selects those fields.
 */
export interface PaginatedEntriesResult<T> {
  readonly entries: {
    readonly data: ReadonlyArray<T | null> | null;
    readonly total: number;
    readonly current_page: number;
    readonly per_page: number;
    readonly last_page: number;
    readonly has_more_pages: boolean;
  } | null;
}

/** Pagination metadata extracted from a {@link PaginatedEntriesResult}, camelCased. */
export interface PageInfo {
  readonly total: number;
  readonly currentPage: number;
  readonly perPage: number;
  readonly lastPage: number;
  readonly hasMorePages: boolean;
}

/** Extract a select field's stored value (the `value`, not the `label`). */
export function lv(field: LabeledValue | null | undefined): string {
  return field?.value ?? '';
}

/**
 * Drop the nulls from a Statamic list field (`[String]` columns surface as
 * `(string | null)[] | null`), leaving a clean `string[]`. Every module's
 * mapper needs this, so it lives here once instead of being re-declared per file.
 */
export function filterStrings(
  values: ReadonlyArray<string | null> | null | undefined,
): string[] {
  return (values ?? []).filter((value): value is string => typeof value === 'string');
}

/** The two SEO fields every page/collection blueprint exposes for `<title>`/meta. */
export interface CmsSeoMetaFields {
  readonly seo_title: string | null;
  readonly meta_description: string | null;
}

/**
 * Project the shared `seo_title` / `meta_description` blueprint fields into the
 * app's `{ title, description }` page-meta shape, coercing nulls to empty
 * strings. Centralises the coercion decision that was copy-pasted across every
 * page mapper.
 */
export function mapPageMeta(entry: CmsSeoMetaFields): { readonly title: string; readonly description: string } {
  return {
    title: entry.seo_title ?? '',
    description: entry.meta_description ?? '',
  };
}

/**
 * Narrow a free GraphQL string to a known string-literal union by membership,
 * falling back when the value isn't recognised. Avoids `as` casts at the I/O
 * boundary (engineering rules §3/§11): the union is enforced by the option list.
 */
export function oneOf<T extends string>(options: readonly T[], value: string | null | undefined, fallback: T): T {
  return options.find((option) => option === value) ?? fallback;
}

/** Flatten a collection result to a non-null array. */
export function rows<T>(result: EntriesResult<T>): readonly T[] {
  return (result.entries?.data ?? []).filter((entry): entry is T => entry !== null);
}

/**
 * Flatten a paginated collection result to non-null rows plus normalised page
 * metadata. Falls back to a single empty page when the `entries` field is null
 * (an empty filter match), so callers never branch on null.
 */
export function paginatedRows<T>(
  result: PaginatedEntriesResult<T>,
): { readonly data: readonly T[]; readonly pageInfo: PageInfo } {
  const entries = result.entries;
  return {
    data: (entries?.data ?? []).filter((entry): entry is T => entry !== null),
    pageInfo: {
      total: entries?.total ?? 0,
      currentPage: entries?.current_page ?? 1,
      perPage: entries?.per_page ?? 0,
      lastPage: entries?.last_page ?? 1,
      hasMorePages: entries?.has_more_pages ?? false,
    },
  };
}
