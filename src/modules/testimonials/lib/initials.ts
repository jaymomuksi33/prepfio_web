// Hoisted regexes — avoid recompiling per call / per iteration (perf rule js-hoist-regexp).
const NAME_WHITESPACE = /\s+/;
const ASCII_UPPER_LETTER = /[A-Z]/;

/**
 * Reduces a display name like "Amina O." or "Priya K." to its first two
 * uppercase letter initials ("AO", "PK"). Strips non-letter characters
 * (periods, dashes) so a trailing initial like "Priya K." yields "PK", not
 * "P.".
 *
 * Used consistently across testimonial avatars site-wide (home, about,
 * course pages) so initials read the same regardless of section.
 *
 * @param name Display name as it appears in the testimonial data.
 * @returns Up to two uppercase letters. Empty string when the name has no
 *   alphabetic characters (effectively unreachable in production data).
 *
 * @example
 *   getInitials("Amina O.")  // → "AO"
 *   getInitials("Javier R.") // → "JR"
 *   getInitials("Dana K.")   // → "DK"
 */
export function getInitials(name: string): string {
  return name
    .split(NAME_WHITESPACE)
    .map((part) => part.charAt(0).toUpperCase())
    .filter((ch) => ASCII_UPPER_LETTER.test(ch))
    .slice(0, 2)
    .join('');
}
