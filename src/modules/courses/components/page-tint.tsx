import type { CSSProperties, ReactNode } from 'react';
import type { CourseColor } from '@/modules/courses/types';

/**
 * CSS-property type extended to allow custom-property keys (e.g. `--accent`)
 * alongside the standard React `CSSProperties`. Required because the React
 * types treat `style` as `CSSProperties`, which omits the `--*` namespace
 * even though React passes them through to the DOM at runtime.
 */
type CSSPropertiesWithVars = CSSProperties & Record<`--${string}`, string>;

interface CoursePageTintProps {
  readonly color: CourseColor;
  readonly children: ReactNode;
}

/**
 * Page-level wrapper that retints `--accent` and `--accent-soft` based on the
 * course's family color. Cascades through every section that uses
 * `var(--accent)` / `var(--accent-soft)` — chips, eyebrows, dots, gradient
 * overlays, badge borders — so each exam landing page reads in its own hue
 * without per-component changes.
 *
 * Brand CTA tokens (`--primary`) are intentionally NOT overridden — primary
 * buttons stay brand-blue across every page to preserve a single recognizable
 * "click here to convert" signal. Only ambient accents shift per exam.
 *
 * The mapping points back to the existing `--exam-{color}-fg/-bg` tokens
 * declared in `globals.css`, so the dark/light theme inversion is inherited
 * for free.
 */
export function CoursePageTint({ color, children }: CoursePageTintProps) {
  const style: CSSPropertiesWithVars = {
    '--accent': `var(--exam-${color}-fg)`,
    '--accent-soft': `var(--exam-${color}-bg)`,
  };
  return <div style={style}>{children}</div>;
}
