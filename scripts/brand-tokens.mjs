/**
 * Brand token toolkit — converts the PrepFio brand hex values to the OKLCH
 * form `src/app/globals.css` stores them in, and reports the WCAG contrast
 * ratio of every pair the design actually renders.
 *
 * It exists because two of the brand's own pairings fail WCAG and that is not
 * obvious by eye: white on Aha Yellow is 1.67:1, and PrepFio Blue on Prep Navy
 * is 2.53:1. The palette in globals.css is built around those two facts, so
 * anyone changing a brand color needs to re-run this before trusting it.
 *
 * @example
 * node scripts/brand-tokens.mjs           # both tables
 * node scripts/brand-tokens.mjs --check   # contrast only; exits 1 on a failure
 */

/** Brand palette, verbatim from the PrepFio Brand Identity System v1.0. */
const BRAND = {
  'Prep Navy': '#0B2D4A',
  'PrepFio Blue': '#1F5FE0',
  'Aha Yellow': '#FBBF24',
  Cloud: '#F8FAFC',
  'Soft Gray': '#E5E7EB',
  'Text Gray': '#6B7280',
  Success: '#10B981',
  Alert: '#EF4444',
  White: '#FFFFFF',
};

/**
 * Pairs the rendered UI actually produces, each with the WCAG ratio it must
 * clear. 3.0 is the large-text / non-text threshold, 4.5 is normal body text.
 */
const PAIRS = [
  { label: 'Navy ink on Cloud', fg: '#0B2D4A', bg: '#F8FAFC', min: 4.5 },
  { label: 'Text Gray on Cloud', fg: '#6B7280', bg: '#F8FAFC', min: 4.5 },
  { label: 'Blue link on white card', fg: '#1F5FE0', bg: '#FFFFFF', min: 4.5 },
  { label: 'White on Blue button', fg: '#FFFFFF', bg: '#1F5FE0', min: 4.5 },
  { label: 'Navy on Yellow button', fg: '#0B2D4A', bg: '#FBBF24', min: 4.5 },
  { label: 'Yellow on Navy band', fg: '#FBBF24', bg: '#0B2D4A', min: 4.5 },
  { label: 'White on Navy band', fg: '#FFFFFF', bg: '#0B2D4A', min: 4.5 },
  { label: 'Success text on white', fg: '#047857', bg: '#FFFFFF', min: 4.5 },
  { label: 'Alert on white (large)', fg: '#EF4444', bg: '#FFFFFF', min: 3 },
  { label: 'Dark-mode primary on field', fg: '#6FA3FF', bg: '#071E33', min: 4.5 },
  { label: 'Dark-mode ink on Navy card', fg: '#F7F9FB', bg: '#0B2D4A', min: 4.5 },
];

/** sRGB channel (0-1) to linear light. Shared by both color models below. */
function toLinear(channel) {
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

/**
 * Split a `#rrggbb` string into linear-light RGB.
 *
 * @param {string} hex - Six-digit hex color, with or without the leading `#`.
 * @returns {[number, number, number]} Linear-light red, green, blue in 0-1.
 */
function toLinearRgb(hex) {
  const digits = hex.replace('#', '');
  return [0, 2, 4].map((index) => toLinear(parseInt(digits.slice(index, index + 2), 16) / 255));
}

/**
 * Convert a hex color to the OKLCH string CSS expects.
 *
 * Uses Bjorn Ottosson's Oklab matrices (https://bottosson.github.io/posts/oklab/).
 *
 * @param {string} hex - Six-digit hex color.
 * @returns {string} e.g. `oklch(0.2895 0.0656 248.28)`.
 */
export function hexToOklch(hex) {
  const [red, green, blue] = toLinearRgb(hex);

  const long = Math.cbrt(0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue);
  const medium = Math.cbrt(0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue);
  const short = Math.cbrt(0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue);

  const lightness = 0.2104542553 * long + 0.793617785 * medium - 0.0040720468 * short;
  const greenRed = 1.9779984951 * long - 2.428592205 * medium + 0.4505937099 * short;
  const blueYellow = 0.0259040371 * long + 0.7827717662 * medium - 0.808675766 * short;

  const chroma = Math.hypot(greenRed, blueYellow);
  const hue = ((Math.atan2(blueYellow, greenRed) * 180) / Math.PI + 360) % 360;

  return `oklch(${lightness.toFixed(4)} ${chroma.toFixed(4)} ${hue.toFixed(2)})`;
}

/**
 * WCAG 2.1 contrast ratio between two colors. Order-independent.
 *
 * @param {string} first - Six-digit hex color.
 * @param {string} second - Six-digit hex color.
 * @returns {number} Ratio from 1 (identical) to 21 (black on white).
 */
export function contrastRatio(first, second) {
  const luminance = (hex) => {
    const [red, green, blue] = toLinearRgb(hex);
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  };
  const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

function main() {
  const checkOnly = process.argv.includes('--check');

  if (!checkOnly) {
    console.log('PrepFio brand palette → OKLCH\n');
    for (const [name, hex] of Object.entries(BRAND)) {
      console.log(`  ${name.padEnd(14)} ${hex}  ${hexToOklch(hex)}`);
    }
    console.log('');
  }

  console.log('Rendered contrast pairs\n');
  let failures = 0;
  for (const { label, fg, bg, min } of PAIRS) {
    const ratio = contrastRatio(fg, bg);
    const passed = ratio >= min;
    if (!passed) failures += 1;
    console.log(
      `  ${passed ? 'PASS' : 'FAIL'}  ${label.padEnd(28)} ${ratio.toFixed(2)}:1  (needs ${min})`,
    );
  }

  if (failures > 0) {
    console.error(`\n${failures} pair(s) below their required ratio.`);
    process.exit(1);
  }
  console.log('\nAll pairs clear their threshold.');
}

main();
