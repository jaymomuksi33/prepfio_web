/**
 * Detects whether a course person-photo path is a placeholder rather than a
 * real, person-specific photograph.
 *
 * The four `/images/students/student-{1..4}.jpg` files are shared stock images
 * reused across every course's instructors, case studies, and featured quote —
 * so a "faculty" headshot and a "student" headshot routinely resolve to the
 * same face, which undercuts the "real faculty / real students" claims. Until
 * genuine, distinct photography exists, consumers treat any path into that
 * stock pool (or an empty path) as "no real photo" and render an
 * initials-avatar (students) or a role badge (faculty) instead.
 *
 * This is the seam for re-introducing real photos: set a genuine, non-stock
 * path on the CMS `photo` field and the image renders automatically — no code
 * change required.
 *
 * @param src - The CMS-provided photo path (may be empty).
 * @returns `true` when the path is empty or points at the shared stock pool.
 *
 * @example
 * isPlaceholderPhoto('/images/students/student-2.jpg'); // true
 * isPlaceholderPhoto('/images/faculty/imani-carter.jpg'); // false
 * isPlaceholderPhoto(''); // true
 */
export function isPlaceholderPhoto(src: string): boolean {
  return src === '' || src.startsWith('/images/students/student-');
}
