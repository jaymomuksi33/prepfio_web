import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Pin the React version so eslint-plugin-react skips its auto-detect path,
  // which crashes under ESLint 10 (detectReactVersion). Explicit > 'detect'.
  {
    settings: {
      react: { version: "19.2" },
    },
  },
  // No-suppressions, no-shortcuts enforcement (binding engineering rules).
  // Previously these were honoured by discipline only; CI now blocks them.
  {
    // Block every inline escape hatch: `// eslint-disable*`, `// prettier-ignore`.
    linterOptions: {
      noInlineConfig: true,
    },
    rules: {
      // Every form, with no description escape. next/typescript supplies this
      // rule at its default, where `ts-expect-error` is `allow-with-description`
      // — so `// @ts-expect-error because X` passed the gate, which is not the
      // ban the engineering rules describe. Verified: the described form was a
      // surviving mutant before this block was added, and is killed after.
      "@typescript-eslint/ban-ts-comment": [
        "error",
        {
          "ts-ignore": true,
          "ts-expect-error": true,
          "ts-nocheck": true,
          "ts-check": false,
        },
      ],
      // No non-null assertions (`user!.id`) — add a runtime guard instead.
      "@typescript-eslint/no-non-null-assertion": "error",
      // No type assertions (`x as Foo`, `<Foo>x`, `as unknown as Foo`, `as any`).
      // `as const` (literal narrowing) is the one allowed form. Fix the type at
      // its source instead of casting.
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "TSAsExpression:not([typeAnnotation.typeName.name='const'])",
          message:
            "Type assertions (`as Foo`) are banned — fix the type at its source or narrow with a type guard / Zod. Only `as const` is allowed.",
        },
        {
          selector: "TSTypeAssertion",
          message:
            "Angle-bracket type assertions (`<Foo>x`) are banned — fix the type at its source or narrow with a type guard / Zod.",
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Every Next dist dir, not just the default one. `next dev` here runs with
    // NEXT_DIST_DIR=.next-dev and verification builds have used .next-verify
    // and .next-verify-live, so the literal ".next/**" left 4.5GB of generated
    // output in scope. ESLint does not read .gitignore, so that list and this
    // one are maintained separately and had already drifted — the glob is what
    // stops them drifting again.
    ".next*/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Vendored base-ui / shadcn primitives — not hand-maintained. They carry
    // upstream `as` casts; excluded at config level rather than suppressed inline.
    "src/modules/core/components/ui/**",
    // Runtime CommonJS cache handler — Next `require.resolve`s it at runtime,
    // outside the typed `src/` build, so it must use `require()`. Excluded at
    // config level rather than suppressed inline.
    "cache-handlers/**",
  ]),
]);

export default eslintConfig;
