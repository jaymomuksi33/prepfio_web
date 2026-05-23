import { cn } from '@/modules/core/lib/cn';

interface BrandMarkProps {
  name: string;
  /** Kept for backwards compatibility with site-globals consumers. The
   *  inline SVG ignores this — the mark is no longer a typographic letter. */
  mark?: string;
  className?: string;
  size?: 'sm' | 'md';
}

/**
 * Inline SVG of the Testavia mark — the same path data that lives in
 * `src/app/icon.svg`, but written here so the JSX cascade can drive its
 * color via `currentColor`. Set `text-foreground` / `text-primary` etc.
 * on the wrapping element and the mark picks it up.
 *
 * Why inline (vs. <img src="/icon.svg">): `<img>` doesn't propagate CSS
 * `color`, so the mark would only render in its file-baked default
 * (cyan via the media-query style block). Inlining means the brand mark
 * follows whatever color the site header / footer / drawer happens to be
 * using — one source of truth, theme-aware everywhere.
 */
export function BrandMark({ name, className, size = 'md' }: BrandMarkProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex shrink-0 items-center justify-center text-primary',
          size === 'sm' ? 'h-7 w-7' : 'h-9 w-9',
        )}
      >
        <TestaviaMark className="h-full w-full" />
      </span>
      {/* Wordmark — Fraunces (the editorial display serif), semibold, with
          tighter letterspacing than body. The opsz axis is intentionally
          left at the renderer default so the font adapts contrast per
          size; this is what makes Fraunces feel sharp at 18px and rich
          at 28px without manual tuning. */}
      <span
        className={cn(
          'font-serif font-semibold leading-none tracking-tight text-foreground',
          size === 'sm' ? 'text-lg' : 'text-2xl',
        )}
      >
        {name}
      </span>
    </span>
  );
}

interface TestaviaMarkProps {
  className?: string;
}

/**
 * The brand mark itself — circular badge containing a stylized "N"-shaped
 * book/notebook silhouette with a `+` accent and a top-right credential dot.
 * Single compound path (`fill-rule="evenodd"`) so the negative space inside
 * the badge is true transparency, not a hardcoded background color.
 *
 * Trace source: `public/images/about/logo.png` via `scripts/trace-logo.mjs`
 * (potrace, optTolerance 0.4, alphaMax 1, optCurve true). To re-trace if the
 * logo file changes, run `node scripts/trace-logo.mjs` and paste the new
 * path data over the `d=` below.
 */
function TestaviaMark({ className }: TestaviaMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 362 362"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M 162 1.108 C 86.269 9.679, 23.107 66.912, 7.065 141.500 C -15.336 245.657, 57.287 346.322, 163.211 357.935 C 254.044 367.894, 338.724 306.824, 357.935 217.500 C 380.336 113.343, 307.713 12.678, 201.789 1.065 C 190.683 -0.153, 172.973 -0.134, 162 1.108 M 170 12.590 C 123.886 18.050, 94.155 31.892, 63.912 61.981 C -31.640 157.047, 16.970 317.504, 150 346.148 C 165.404 349.464, 199.596 349.464, 215 346.148 C 348.030 317.504, 396.640 157.047, 301.088 61.981 C 274.332 35.361, 245.260 20.323, 209.077 14.385 C 200.314 12.947, 176.303 11.844, 170 12.590 M 168.668 26.062 C 100.081 32.145, 43.141 83.642, 30.061 151.421 C 13.789 235.744, 70.113 317.912, 155 333.685 C 168.159 336.130, 196.841 336.130, 210 333.685 C 247.620 326.694, 283.014 304.898, 305.911 274.621 C 380.032 176.610, 317.591 36.886, 194.813 26.019 C 182.411 24.921, 181.522 24.922, 168.668 26.062 M 160 53.610 C 74.494 69.148, 28.263 162.762, 68.008 239.889 C 96.831 295.823, 162.480 322.773, 222.500 303.310 C 266.938 288.899, 302.057 248.539, 309.384 203.461 C 311.419 190.940, 312.151 180.789, 310.966 181.521 C 310.435 181.849, 310 183.412, 310 184.994 C 310 186.575, 309.323 191.088, 308.495 195.022 C 294.480 261.647, 225.706 307.864, 160.498 294.478 C 151.477 292.626, 137.836 288.332, 135.463 286.597 C 134.167 285.649, 143.099 280.289, 186.195 256.151 C 214.963 240.038, 239.738 225.531, 241.250 223.912 L 244 220.968 244 162.207 C 244 96.656, 244.452 100.802, 236.881 96.939 L 232.893 94.905 183.916 123.069 C 156.978 138.559, 134.165 151.293, 133.219 151.366 C 132.039 151.458, 131.500 150.756, 131.500 149.126 C 131.500 147.044, 137.307 143.414, 178.691 119.626 C 204.647 104.707, 225.105 92.369, 224.155 92.208 C 221.769 91.806, 128.157 144.421, 124.750 148.079 L 122 151.032 122 215.016 C 122 250.207, 121.662 278.996, 121.250 278.990 C 119.842 278.972, 106.554 268.511, 100.938 263 C 66.117 228.823, 56.893 174.400, 78.459 130.371 C 104.483 77.241, 164.990 52.085, 220.403 71.358 C 229.002 74.349, 229.470 74.663, 230.118 77.877 C 233.049 92.405, 251.283 95.608, 259.726 83.078 C 268.440 70.148, 251.686 52.796, 238.343 60.933 L 235.185 62.858 227.449 59.854 C 209.196 52.766, 179.678 50.034, 160 53.610 M 183.667 140.667 C 183.300 141.033, 183 148.851, 183 158.039 L 183 174.745 170.114 182.319 C 160.776 187.808, 156.636 190.853, 155.075 193.378 C 152.268 197.920, 151.372 205.511, 153.143 209.754 L 154.500 213.009 168.328 205.004 C 175.933 200.602, 182.303 197, 182.482 197 C 182.661 197, 182.974 203.188, 183.177 210.750 C 183.589 226.135, 184.503 228.993, 190.462 233.538 C 192.367 234.991, 195.742 236.424, 197.963 236.722 L 202 237.263 202 211.360 L 202 185.457 213.145 178.978 C 229.313 169.581, 233.654 162.573, 230.059 151.678 L 228.885 148.123 216.847 155.129 C 201.053 164.322, 202.004 164.084, 201.978 158.857 C 201.954 154.021, 199.313 147.415, 196.355 144.788 C 192.685 141.530, 185.226 139.107, 183.667 140.667"
      />
    </svg>
  );
}
