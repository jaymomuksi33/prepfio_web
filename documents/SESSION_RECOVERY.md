# Session recovery log (milestone entries only)

## 2026-11-18 — docs/readme-business-model-and-run-guide
- Local `npm install` failed (`Cannot read properties of null (reading 'matches')`): repo is a pnpm project and `node_modules` was pnpm-built. `sudo corepack enable` provided `pnpm` (12.21.0); `rm -rf node_modules && pnpm install` succeeded (476 packages).
- README.md rewritten: business model, CMS + live program catalog data flow, routes, env table, run/check commands (dev port 4062, start 3062), deploy notes.
- Verified in session: `pnpm test` 58 passed (7 files), `pnpm type-check` and `pnpm lint` clean.
- Found, NOT changed (outside README scope): `PREPFIO_API_URL` is required by `src/modules/core/lib/env.ts` but absent from `apphosting.yaml`; no `.env*` file exists locally, so `pnpm dev` needs a `.env.local` (see README §3). `apphosting.yaml` header still says auto GitHub deploy; `deploy/apphosting-deploy.sh` says there is no GitHub connection.
- Branch stack: feat/live-program-catalog -> docs/readme-business-model-and-run-guide (one commit each, nothing pushed).

## 2026-11-18 (later) — local full-stack setup, blocker
- **GCP moved:** project is now owned by `iriswest03@gmail.com`, project id **`prepfio-main`** (was `prepfio`). `support@prepfio.com` to be added later (its token is expired). Use `--account=iriswest03@gmail.com --project=prepfio-main`. `deploy/apphosting-deploy.sh` / `apphosting.yaml` still name the old project/account (stale).
- CMS VM `prepfio-cms-vm`, zone `us-east4-b`. SSH only works through IAP: `gcloud compute ssh ... --tunnel-through-iap` (rule `prepfio-allow-iap-ssh` already exists). Same project also has `testavia-prod`: never touch.
- CMS facts (read from the VM, read-only): Statamic 6 + Laravel 13, PHP ^8.5, **SQLite + flat-file content in a git repo** (`/var/www/prepfio-cms/shared/content`, branch master, remote `joenyambura/prepfio-cms-app`), sessions/cache/queue on Redis, production has `STATAMIC_GIT_PUSH=true`. No MySQL/Postgres, so no DB credentials are involved.
- Pulled to `../blog_prepfio` (streamed tar + SQLite file, nothing written on the VM). Local `.env` created: APP_URL `http://127.0.0.1:8002`, file session/cache, sync queue, mail=log, **STATAMIC_GIT_ENABLED/AUTOMATIC/PUSH=false**, **fresh random** API key / GraphQL token / revalidate secret (production secrets were never copied). `database/database.sqlite` integrity_check = ok.
- `web_prepfio/.env.local` created (git-ignored) pointing at local CMS :8002 and local app :8001; app is `php artisan serve` on **8001** (8000 is the unrelated homeways_delivery server).
- **Blocker:** `composer install` in blog_prepfio was blocked by the resource hook because another session's Gradle daemon (homeways_delivery) was alive. Not mine; not killed. Remaining: `php8.5 /usr/local/bin/composer install`, `php8.5 artisan key:generate`, local admin user, `statamic:stache:warm`, user starts CMS (`php8.5 artisan serve --port=8002`) and `pnpm dev`, then Playwright before/after on localhost:4062.
