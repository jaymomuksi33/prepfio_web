# Resume instructions

1. Read `~/.claude/CLAUDE.md`, `AGENTS.md` and `README.md` first (Next.js 16 differs from older versions; docs in `node_modules/next/dist/docs/`).
2. Use **pnpm**, never npm. Do not start `pnpm dev` / `pnpm start`; the user runs servers (dev port 4062, start 3062).
3. Local run needs `.env.local` with the 8 required vars in README §3 (secrets come from the user/Secret Manager).
4. Open decision for the user: add `PREPFIO_API_URL` to `apphosting.yaml` (value = origin of the PrepFio study app, not verifiable from this repo) before the next production build.
5. **GCP:** project is owned by `iriswest03@gmail.com`, id `prepfio-main` (not `prepfio`). SSH to `prepfio-cms-vm` (us-east4-b) only via `--tunnel-through-iap`. Production is read-only for us; never touch `testavia-prod`.
6. **Local stack (isolated from production):** app_prepfio `php artisan serve` on 8001 · blog_prepfio (local Statamic CMS) on 8002 with PHP 8.5 · web on 4062. Local secrets are random, git push is disabled in the local CMS `.env`. User starts all servers.
7. Git: stack new branches from the current branch tip, one commit per branch, never push, no attribution.
