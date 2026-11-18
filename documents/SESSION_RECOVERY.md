# Session recovery log (milestone entries only)

## 2026-11-18 — docs/readme-business-model-and-run-guide
- Local `npm install` failed (`Cannot read properties of null (reading 'matches')`): repo is a pnpm project and `node_modules` was pnpm-built. `sudo corepack enable` provided `pnpm` (12.21.0); `rm -rf node_modules && pnpm install` succeeded (476 packages).
- README.md rewritten: business model, CMS + live program catalog data flow, routes, env table, run/check commands (dev port 4062, start 3062), deploy notes.
- Verified in session: `pnpm test` 58 passed (7 files), `pnpm type-check` and `pnpm lint` clean.
- Found, NOT changed (outside README scope): `PREPFIO_API_URL` is required by `src/modules/core/lib/env.ts` but absent from `apphosting.yaml`; no `.env*` file exists locally, so `pnpm dev` needs a `.env.local` (see README §3). `apphosting.yaml` header still says auto GitHub deploy; `deploy/apphosting-deploy.sh` says there is no GitHub connection.
- Branch stack: feat/live-program-catalog -> docs/readme-business-model-and-run-guide (one commit each, nothing pushed).
