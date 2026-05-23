// One-shot bitmap-trace for the Testavia logo.
// Source: public/images/about/logo.png (362×362, navy on transparent).
// Output: clean SVG path with fill="currentColor" so the mark inherits
// whatever color the consuming CSS sets (primary/foreground/etc).
//
// Run: node scripts/trace-logo.mjs
// Outputs to: /tmp/logo-work/logo-traced.svg

import potrace from 'potrace';
import { promises as fs } from 'node:fs';

const src = 'public/images/about/logo.png';
const dst = '/tmp/logo-work/logo-traced.svg';

const params = {
  turnPolicy: potrace.Potrace.TURNPOLICY_MINORITY,
  turdSize: 4,
  alphaMax: 1,
  optCurve: true,
  optTolerance: 0.4,
  threshold: 128,
  blackOnWhite: true,
  color: 'currentColor',
  background: 'transparent',
};

potrace.trace(src, params, async (err, svg) => {
  if (err) {
    console.error('Trace failed:', err);
    process.exit(1);
  }
  await fs.writeFile(dst, svg, 'utf8');
  const bytes = (await fs.stat(dst)).size;
  console.log(`Wrote ${dst} (${bytes} bytes)`);
});
