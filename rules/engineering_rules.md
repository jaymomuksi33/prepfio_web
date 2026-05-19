## 🔍 ENGINEERING RULES — Fresh Eyes Review & Principles Check

### 1. ✅ **Type Safety First**
- **Never** use `any` or `never` in hand-written code.
- **`unknown` is restricted to two places, and nowhere else:**
  1. Type-guard parameters: `function isFoo(x: unknown): x is Foo { ... }`.
  2. I/O parse boundaries where the very next statement narrows the
     value via Zod / a type guard / `typeof` / `instanceof`. Examples:
     `catch (error: unknown)`, `JSON.parse(...)` results, the
     `CustomEvent.detail` field, third-party APIs whose return types
     leak `any`.
- **`unknown` is banned in:** component props, model interfaces,
  domain function parameters and return types, generic defaults, and
  anywhere downstream of the initial narrowing site.
- Always prefer **strict, explicit types** (interfaces, enums,
  generics with meaningful constraints, discriminated unions).
- Prefer **type inference** and **type guards** for clarity.
- Don't launder `unknown` into a generic `<T>` purely to avoid
  writing the keyword — `function foo<T>(x: T): R` used once is
  semantically identical to `function foo(x: unknown): R`, and the
  lint rule `@typescript-eslint/no-unnecessary-type-parameters`
  will (correctly) flag it. If a function genuinely accepts
  "anything", that's an I/O boundary; use `unknown` honestly.

### 2. ✅ **React 19 & Modern Standards**
- Use React 19 stable features only.
- Avoid legacy optimizations like `useMemo` and `useCallback` unless justified by profiling.
- Favor simpler, predictable render logic.

### 3. ✅ **No TypeScript Shortcuts**
- Avoid `as` type assertions — define proper types or fix the source of type mismatch.
- No non-null assertions (`!`) unless you’re absolutely certain.
- Use **utility types** or **discriminated unions** to express intent safely.

### 4. ✅ **Readable, Clean Code**
- Prioritize **clarity over cleverness**.
- Small, composable functions/components.
- Consistent naming conventions — no abbreviations or ambiguous names.
- Remove dead code, unused imports, and console logs.

### 5. ✅ **Comprehensive Documentation**
- Every component, hook, and utility must have a **JSDoc or TSDoc** block.
- Include param/return types and examples when useful.
- Ensure README and inline docs explain **why**, not just **how**.

### 6. ✅ **Understand Before Changing**
- Never modify code you don’t fully understand.
- Trace data flow and dependencies before making updates.
- Ask: *What will break if I change this?* — verify impact.

### 7. ✅ **Think Systemically**
- Every change should align with architectural principles.
- Evaluate how a decision affects **DX**, **maintainability**, and **scalability**.
- Document design patterns or conventions established in your modules.

### 8. ✅ **Pattern Consistency**
- Follow the **Layered Pattern** — structure features around purpose, not framework.
- Group files by **domain or feature**, not by type.
- Promote **reusability** and **decoupled design**.

### 9. ✅ **Testing & Validation**
- Write unit and integration tests for core logic.
- Use mocks/stubs responsibly — prefer **behavioral testing** over implementation tests.
- Always validate API contracts (schemas, response types, etc.).

### 10. ✅ **Fresh Eyes Principle**
- After finishing a task, re-read your code as if reviewing someone else’s work.
- Ask: *Is this the simplest, clearest version possible?*
- Code review is not just a gate — it’s a feedback loop for improvement.

### 11. ✅ **No Suppressions — Fix Root Causes**
**Banned outright** — silencing the toolchain is hiding the bug, not fixing it.
The ESLint config enforces this with `noInlineConfig: true`; CI fails if any of
the following appear:
- ❌ `// eslint-disable`, `/* eslint-disable */`, `// eslint-disable-next-line`
- ❌ `// eslint-disable-line`
- ❌ `// @ts-ignore`, `// @ts-expect-error`, `// @ts-nocheck`
- ❌ Non-null assertion `!` (e.g. `user!.id`)
- ❌ Type assertions `as Foo` outside `as const` (literal narrowing) — that
  includes `as unknown as Foo`, `as never`, `as any`
- ❌ `// prettier-ignore`

**Allowed exceptions** — narrow, justified, documented in the surrounding code:
- `as const` for literal-type narrowing on tuples / option arrays.

> Generated / vendored directories are **excluded from the type checker
> and the linter at the config level**, not via inline suppressions. If
> something needs to escape the rules, add it to `tsconfig.json` `exclude`
> and `eslint.config.mjs` `ignores` — one place, reviewed once. Currently
> excluded: `src/__registry__/*` (shadcn registry scaffold) and
> `src/modules/core/components/ui/**` (vendored shadcn primitives).

**What to do instead:**
- Wrong type? Fix the type at its source (the interface, the API client return
  type, the function signature).
- Possibly-undefined value? Add a runtime guard (`if (!x) return;` or `typeof
  x === 'string'`), then TypeScript narrows it for you.
- Need to narrow a `string` to a string-literal union? Use a Zod schema
  `safeParse`, a `Set<string>.has`-backed predicate, or a hand-written type
  guard returning `value is Foo`.
- Genuinely-unsupported lint rule? Fix the config in `eslint.config.mjs`
  (one place, reviewed once) — never silence inline.
