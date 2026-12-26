#!/usr/bin/env bash
#
# manual-release.sh: release the PrepFio marketing site (prepfio.com) from an operator machine, in two steps.
# Nothing goes live without having been staged first.
#
#   deploy/manual-release.sh stage [--ref <git-ref>] [--skip-gates] [--dry-run] [--allow-unpushed]
#                                  [--allow-no-catalog]
#   deploy/manual-release.sh prod  [--from vX.Y.Z-rc.N] [--yes] [--dry-run] [--allow-no-catalog]
#
#   stage  gates and builds ONCE the next version as a numbered release candidate (vX.Y.Z-rc.N), ships it to
#          the VM and proves it boots there with the live settings, without serving it. It asks for no
#          confirmation because nothing goes live, and tags vX.Y.Z-rc.N locally.
#   prod   promotes a staged candidate (the newest one not released yet, or --from) to PRODUCTION as vX.Y.Z.
#          Nothing is rebuilt or uploaded: the VM re-stamps the very bytes it staged, boots them once more
#          with the live settings, switches, checks health and rolls back by itself. It asks you to type the
#          version, unless --yes. It tags vX.Y.Z locally on the candidate's commit.
#
#   --ref                what to stage (default origin/staging). It is built in a throwaway worktree, so your
#                        branch and uncommitted work are never touched.
#   --dry-run            stage: gate and build the artifact, ship nothing, tag nothing.
#                        prod: show what would be promoted, change nothing.
#   --skip-gates         skip type-check, lint and tests (the build still runs).
#   --yes                do not ask for confirmation.
#   --allow-unpushed     stage a commit that is on no remote branch (it cannot be rebuilt later).
#   --allow-no-catalog   go on although the PrepFio app catalog is not answering. The site then falls back to
#                        its safe default (it hides the unfinished services).
#
# Nothing is pushed: tags are created locally and the push commands are printed.
# Artifacts and logs live in $PREPFIO_RELEASE_HOME (default ~/.prepfio-web-releases).
#
# The live settings (CMS tokens and the like) are read from the VM into the build process memory only.
# They are never written to disk, to a log, or to a command line.
#
set -euo pipefail

GCLOUD_ACCOUNT="${PREPFIO_GCLOUD_ACCOUNT:-iriswest03@gmail.com}"
GCP_PROJECT="${PREPFIO_GCP_PROJECT:-prepfio-main}"
GCP_ZONE="${PREPFIO_GCP_ZONE:-us-east4-b}"
VM="${PREPFIO_WEB_VM:-prepfio-cms-vm}"
VM_ENV_FILE="/var/www/prepfio-web/shared/.env"
SITE_URL="${PREPFIO_WEB_URL:-https://prepfio.com}"
API_URL_DEFAULT="https://study.prepfio.com"
NODE_MAJOR="${PREPFIO_NODE_MAJOR:-24}"
MIN_RAM_GB="${PREPFIO_MIN_RAM_GB:-4}"
MAX_LOAD="${PREPFIO_MAX_LOAD:-8}"

say()  { printf '==> %s\n' "$*"; }
warn() { printf '  ! %s\n' "$*" >&2; }
die()  { printf 'FAIL: %s\n' "$*" >&2; exit 1; }
usage() { sed -n '3,33p' "$0" | sed 's/^# \{0,1\}//' >&2; exit 2; }

DRY_RUN=0; ASSUME_YES=0; SKIP_GATES=0; ALLOW_UNPUSHED=0; ALLOW_NO_CATALOG=0; REF="origin/staging"; MODE=""; FROM=""
case "${1:-}" in stage|prod) MODE="$1"; shift ;; *) usage ;; esac
while [ $# -gt 0 ]; do
  case "$1" in
    --dry-run) DRY_RUN=1 ;;
    --yes) ASSUME_YES=1 ;;
    --skip-gates) SKIP_GATES=1 ;;
    --allow-unpushed) ALLOW_UNPUSHED=1 ;;
    --allow-no-catalog) ALLOW_NO_CATALOG=1 ;;
    --ref) REF="${2:-}"; [ -n "$REF" ] || usage; shift ;;
    --from) FROM="${2:-}"; [ -n "$FROM" ] || usage; shift ;;
    *) usage ;;
  esac
  shift
done
[ -z "$FROM" ] || [ "$MODE" = prod ] || usage
[ "$MODE" = stage ] || { [ "$SKIP_GATES" = 0 ] && [ "$ALLOW_UNPUSHED" = 0 ] || usage; }
[ "$SKIP_GATES" = 0 ] || warn "--skip-gates: type-check, lint and tests will NOT run"

REPO="$(git -C "$(dirname "$0")/.." rev-parse --show-toplevel)"
TOOLS="$REPO/deploy"
STORE="${PREPFIO_RELEASE_HOME:-$HOME/.prepfio-web-releases}"
LOGS="$STORE/logs"
mkdir -p "$LOGS"

exec 9>"$STORE/.lock"
flock -n 9 || die "another release is running (lock: $STORE/.lock)"

# Node 24 is what the server runs and what the lockfile was resolved with: use the nvm one when the shell has another.
node_major() { node -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0; }
if [ "$(node_major)" != "$NODE_MAJOR" ]; then
  NVM_NODE="$(ls -d "$HOME"/.nvm/versions/node/v${NODE_MAJOR}.*/bin 2>/dev/null | sort -V | tail -1 || true)"
  [ -z "$NVM_NODE" ] || export PATH="$NVM_NODE:$PATH"
fi
for t in git node tar python3 sha256sum flock gcloud curl; do command -v "$t" >/dev/null || die "missing tool: $t"; done
[ "$(node_major)" = "$NODE_MAJOR" ] || die "Node $NODE_MAJOR.x required; have $(node -v)"
if command -v pnpm >/dev/null; then PNPM=(pnpm); else PNPM=(npx --yes pnpm@10); fi

# Workstation discipline: one heavy job at a time, and never on a loaded machine.
AVAIL_GB="$(free -g | awk '/^Mem:/{print $7}')"; LOAD="$(cut -d' ' -f1 /proc/loadavg)"
[ "$AVAIL_GB" -ge "$MIN_RAM_GB" ] || die "only ${AVAIL_GB} GB RAM available (need $MIN_RAM_GB): stop something first"
awk -v l="$LOAD" -v m="$MAX_LOAD" 'BEGIN{exit !(l > m)}' && die "load average $LOAD is above $MAX_LOAD: wait for the machine to settle"

GCLOUD_ERR="$LOGS/gcloud.err"
gc() { gcloud "$@" --project="$GCP_PROJECT" --account="$GCLOUD_ACCOUNT" 2>>"$GCLOUD_ERR"; }
vm()  { gc compute ssh "$VM" --zone="$GCP_ZONE" --tunnel-through-iap --quiet --command="$1"; }
vm_copy() { gc compute scp --zone="$GCP_ZONE" --tunnel-through-iap --quiet "$@" "$VM:/tmp/"; }

# run <step> <command...>: the full output goes to a log, and only its tail is shown when the step fails.
run() {
  local step="$1"; shift
  "$@" >"$LOGS/$VERSION-$step.log" 2>&1 || { tail -n 40 "$LOGS/$VERSION-$step.log" >&2; die "$step failed (full log: $LOGS/$VERSION-$step.log)"; }
}

WT=""
cleanup() {
  [ -n "$WT" ] || return 0
  git -C "$REPO" worktree remove --force "$WT" >/dev/null 2>&1 || true
  rm -rf "$WT"; git -C "$REPO" worktree prune
}
trap cleanup EXIT
trap 'exit 130' INT TERM

# The live settings, held in a shell variable: never exported to children until the build step, never on disk.
# Sets RAW_ENV and API_URL.
read_settings() {
  say "reading the live site settings from $VM"
  RAW_ENV="$(vm "sudo cat $VM_ENV_FILE")" || { tail -n 5 "$GCLOUD_ERR" >&2; die "could not read $VM_ENV_FILE on $VM"; }
  API_URL="${PREPFIO_API_URL:-}"
  [ -n "$API_URL" ] || API_URL="$(sed -n 's/^PREPFIO_API_URL=//p' <<<"$RAW_ENV" | head -1 | tr -d "\"'")"
  [ -n "$API_URL" ] || API_URL="$API_URL_DEFAULT"
}

# The site is only as good as the app it reads: refuse to go on while the app's catalog is not answering.
check_catalog() {
  local programs
  say "checking the PrepFio app catalog at $API_URL/api/v1/catalog"
  programs="$(curl -fsS --max-time 20 "$API_URL/api/v1/catalog" 2>/dev/null \
    | python3 -c 'import json,sys;print(len(json.load(sys.stdin)["data"]["programs"]))' 2>/dev/null || true)"
  if [ -z "$programs" ]; then
    [ "$ALLOW_NO_CATALOG" = 1 ] || die "the app catalog is not answering at $API_URL/api/v1/catalog. Release the app first. (--allow-no-catalog overrides.)"
    warn "catalog not answering: the site will use its safe default"
  else
    say "catalog answers: $programs live program(s)"
  fi
}

if [ "$MODE" = prod ]; then
  say "fetching origin (branches and tags)"
  git -C "$REPO" fetch origin --tags --prune --quiet || die "git fetch origin failed: is the remote set up and pushed?"
  CAND="$FROM"
  if [ -n "$CAND" ]; then
    [[ "$CAND" =~ ^v[0-9]+\.[0-9]+\.[0-9]+-rc\.[0-9]+$ ]] || die "--from must be a release candidate (vX.Y.Z-rc.N), not '$CAND'"
    git -C "$REPO" rev-parse -q --verify "refs/tags/$CAND" >/dev/null || die "no staged release candidate $CAND (no such local tag)"
  else
    # The newest candidate whose final version has not been tagged yet.
    while read -r tag; do
      [ -n "$tag" ] || continue
      git -C "$REPO" rev-parse -q --verify "refs/tags/${tag%-rc.*}" >/dev/null || { CAND="$tag"; break; }
    done < <(git -C "$REPO" tag -l 'v[0-9]*-rc.*' | grep -E '^v[0-9]+\.[0-9]+\.[0-9]+-rc\.[0-9]+$' | sort -V -r)
    [ -n "$CAND" ] || die "no staged release candidate to promote. Stage one first: deploy/manual-release.sh stage"
  fi
  VERSION="${CAND%-rc.*}"
  git -C "$REPO" rev-parse -q --verify "refs/tags/$VERSION" >/dev/null && die "$CAND is already released as $VERSION"

  read_settings
  unset RAW_ENV
  check_catalog
  if [ "$DRY_RUN" = 1 ]; then say "dry run: would promote $CAND to $VERSION on $VM, nothing changed"; exit 0; fi

  if [ "$ASSUME_YES" = 0 ]; then
    [ -t 0 ] || die "production needs confirmation: run in a terminal, or pass --yes"
    read -r -p "Promote $CAND to PRODUCTION as $VERSION ($SITE_URL)? Type $VERSION to continue: " ANSWER
    [ "$ANSWER" = "$VERSION" ] || die "not confirmed: nothing promoted"
  fi

  say "promoting $CAND to $VERSION on $VM (nothing is rebuilt or uploaded)"
  vm_copy "$TOOLS/bin/prepfio-web-release" || { tail -n 5 "$GCLOUD_ERR" >&2; die "copy to the VM failed"; }
  vm "set -e; sudo install -m 0755 -o root -g root /tmp/prepfio-web-release /usr/local/bin/prepfio-web-release; rm -f /tmp/prepfio-web-release; \
    sudo prepfio-web-release ensure-env PREPFIO_API_URL '$API_URL'; \
    sudo prepfio-web-release promote $CAND $VERSION" \
    || die "promotion on the VM failed (it rolls back by itself; see the output above)"

  CODE="$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "$SITE_URL/" || true)"
  [ "$CODE" = 200 ] || die "$SITE_URL answered '$CODE' from this machine. On the VM: sudo prepfio-web-release rollback"
  say "$SITE_URL answers 200 and the VM confirmed it serves $VERSION"

  git -C "$REPO" tag -a "$VERSION" "$(git -C "$REPO" rev-list -n1 "$CAND")" -m "$VERSION (production, promoted from $CAND)"
  say "tagged $VERSION locally. Operator follow-up (this script never pushes):"
  echo "    git -C $REPO push origin $VERSION"
  exit 0
fi

say "fetching origin (branches and tags)"
git -C "$REPO" fetch origin --tags --prune --quiet || die "git fetch origin failed: is the remote set up and pushed?"
SHA="$(git -C "$REPO" rev-parse --verify "$REF^{commit}" 2>/dev/null)" \
  || die "unknown ref: $REF. Push the branch to origin first, or pass --ref."
if [ "$ALLOW_UNPUSHED" = 0 ] && [ -z "$(git -C "$REPO" branch -r --contains "$SHA" 2>/dev/null)" ]; then
  die "$REF (${SHA:0:9}) is on no remote branch: push it first so the release can be rebuilt. (--allow-unpushed overrides.)"
fi
EXISTING="$(git -C "$REPO" tag -l --points-at "$SHA" 'v[0-9]*.[0-9]*.[0-9]*' | grep -v -- '-' | head -1 || true)"
[ -z "$EXISTING" ] || die "${SHA:0:9} is already released as $EXISTING"
STAGED="$(git -C "$REPO" tag -l --points-at "$SHA" 'v[0-9]*.[0-9]*.[0-9]*-rc.*' | head -1)"
[ "$MODE" != stage ] || [ -z "$STAGED" ] || die "${SHA:0:9} is already staged as $STAGED"

# A disposable detached worktree: the checkout and its uncommitted work are never touched.
WT="$(mktemp -d "${TMPDIR:-/tmp}/prepfio-web-release.XXXXXX")"; rmdir "$WT"
git -C "$REPO" worktree add --detach --quiet "$WT" "$SHA"
VERSION="$(cd "$WT" && "$TOOLS/next-version.sh")"
[[ "$VERSION" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]] || die "next-version.sh printed '$VERSION'"
if [ "$MODE" = stage ]; then
  # The next free candidate number of that version: rc.1, then rc.2 for another commit, and so on.
  LAST_RC="$(git -C "$REPO" tag -l "$VERSION-rc.*" | sed 's/.*-rc\.//' | sort -n | tail -1)"
  VERSION="$VERSION-rc.$(( ${LAST_RC:-0} + 1 ))"
fi
git -C "$REPO" rev-parse -q --verify "refs/tags/$VERSION" >/dev/null && die "tag $VERSION already exists"
say "releasing $VERSION  ($REF @ ${SHA:0:9})"

read_settings
check_catalog

cd "$WT"
run install "${PNPM[@]}" install --frozen-lockfile
if [ "$SKIP_GATES" = 0 ]; then
  say "gates: type-check, lint, tests"
  run type-check "${PNPM[@]}" run type-check
  run lint "${PNPM[@]}" run lint
  run test "${PNPM[@]}" exec vitest run --maxWorkers=2
fi

say "building the production artifact"
(
  while IFS= read -r line; do
    case "$line" in ''|'#'*) continue ;; esac
    key="${line%%=*}"; val="${line#*=}"
    [[ "$key" =~ ^[A-Z][A-Z0-9_]*$ ]] || continue
    [ "$key" = NODE_ENV ] && continue
    val="${val%\"}"; val="${val#\"}"; val="${val%\'}"; val="${val#\'}"
    export "$key=$val"
  done <<<"$RAW_ENV"
  export PREPFIO_API_URL="$API_URL" NEXT_TELEMETRY_DISABLED=1
  run build "${PNPM[@]}" run build
)
unset RAW_ENV
[ -f .next/BUILD_ID ] || die "the build produced no .next/BUILD_ID"

# Ship only what `next start` needs: production dependencies, never the dev tooling.
rm -rf node_modules
run prod-install "${PNPM[@]}" install --prod --frozen-lockfile
ls node_modules/.pnpm | grep -q '^@img+sharp-linux-x64' || die "the sharp native binary is missing from the production install"
[ -f node_modules/next/package.json ] || die "next is missing from the production install"

python3 - "$VERSION" "$SHA" "$NODE_MAJOR" <<'PY'
import json, platform, sys, time
version, sha, node_major = sys.argv[1:4]
doc = {
    "version": version,
    "commit": sha,
    "node_major": node_major,
    "arch": platform.machine(),
    "built_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
}
with open("version.json", "w") as handle:
    json.dump(doc, handle)
PY

ART="$STORE/prepfio-web-$VERSION.tar.gz"
tar -czf "$ART" --exclude='.next/cache' --exclude='.next/dev' \
  .next public node_modules package.json next.config.ts tsconfig.json cache-handlers version.json \
  src/modules/core/lib/hidden-pages.ts
(cd "$STORE" && sha256sum "$(basename "$ART")" > "$(basename "$ART").sha256")
say "artifact: $ART ($(du -h "$ART" | cut -f1))"

if [ "$DRY_RUN" = 1 ]; then say "dry run: gated and built, nothing shipped, no tag"; exit 0; fi

BASE="$(basename "$ART")"
say "shipping to $VM"
vm_copy "$ART" "$ART.sha256" "$TOOLS/bin/prepfio-web-release" || { tail -n 5 "$GCLOUD_ERR" >&2; die "copy to the VM failed"; }

vm "set -e; sudo install -m 0755 -o root -g root /tmp/prepfio-web-release /usr/local/bin/prepfio-web-release; rm -f /tmp/prepfio-web-release; \
  sudo prepfio-web-release ensure-env PREPFIO_API_URL '$API_URL'; \
  rc=0; sudo prepfio-web-release stage /tmp/$BASE $VERSION || rc=\$?; rm -f /tmp/$BASE /tmp/$BASE.sha256; exit \$rc" \
  || die "staging on the VM failed (nothing was switched; see the output above)"
git -C "$REPO" tag -a "$VERSION" "$SHA" -m "$VERSION (staging candidate, manual release)"
say "staged $VERSION on $VM: it boots with the live settings and is not serving. Tagged locally. Operator follow-up (this script never pushes):"
echo "    git -C $REPO push origin $VERSION"
exit 0
