/**
 * Bard prose runs ship from Statamic as augmented HTML strings (`BardText.text`).
 * Rather than re-parse that HTML into typed blocks, we render it directly (see
 * `PostBody`'s `html` case) so tables, inline images, lists, and inline marks
 * render natively — the battle-tested pattern from the sibling guides app.
 *
 * This module owns the two HTML-level transforms we still need:
 *  - `transformBardHtml` injects stable `id` anchors into h2/h3 so the
 *    table-of-contents can scroll-link to them.
 *  - `extractHeadings` reads those same h2/h3 back out (in document order) to
 *    build the TOC, minting the identical slug so anchors and links match.
 */

/** Match h2/h3 with their attrs + inner HTML. Construct fresh per call — a
 *  shared `/g` regex carries `lastIndex` state across calls and would desync
 *  `transformBardHtml` and `extractHeadings`. */
function headingRegex(): RegExp {
  return /<(h2|h3)([^>]*)>([\s\S]*?)<\/\1>/gi;
}

/** Slug used for both the injected anchor id and the TOC href. */
export function slugifyHeading(inner: string): string {
  return inner
    .replace(/<[^>]+>/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Inject `id` + scroll-margin onto h2/h3 so TOC links land below the header. */
export function transformBardHtml(html: string): string {
  return html.replace(headingRegex(), (_match, tag: string, attrs: string, inner: string) => {
    const id = slugifyHeading(inner);
    return `<${tag} id="${id}" class="scroll-mt-24"${attrs}>${inner}</${tag}>`;
  });
}

/** A single table-of-contents heading. */
export interface HeadingEntry {
  readonly id: string;
  readonly text: string;
  readonly level: 2 | 3;
}

/** Extract h2/h3 headings (in order) from a Bard HTML run for the TOC. */
export function extractHeadings(html: string): HeadingEntry[] {
  const out: HeadingEntry[] = [];
  const re = headingRegex();
  let m: RegExpExecArray | null = re.exec(html);
  while (m !== null) {
    out.push({
      id: slugifyHeading(m[3]),
      text: m[3].replace(/<[^>]+>/g, '').trim(),
      level: m[1].toLowerCase() === 'h2' ? 2 : 3,
    });
    m = re.exec(html);
  }
  return out;
}
