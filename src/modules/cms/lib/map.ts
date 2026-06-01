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

/** Extract a select field's stored value (the `value`, not the `label`). */
export function lv(field: LabeledValue | null | undefined): string {
  return field?.value ?? '';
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
