#!/usr/bin/env bash
# PrepFio frontend — manual deploy to Firebase App Hosting, run from a workstation.
#
# App Hosting normally builds from a GitHub connection on every push. This
# backend has NO GitHub connection: the account's GitHub billing is suspended,
# so the Developer Connect link was never made. The way round it is
# ArchiveSource — builds.create accepts `source.archive.userStorageUri`, a zip
# in a GCS bucket, and never touches GitHub at all.
#
# The firebase CLI is not usable here either. It has no non-interactive account
# switch, and it is authenticated as a different Google account than the one
# that owns this project, so these calls go straight at the REST API with a
# gcloud user token. That works against firebaseapphosting.googleapis.com as
# long as x-goog-user-project is set; the Firebase *Management* API rejects the
# same token, which is why backend creation still needed the console.
#
# Usage: bash deploy/apphosting-deploy.sh [git-ref]        (default: HEAD)
set -euo pipefail

REF="${1:-HEAD}"
PROJECT=prepfio
REGION=us-east4
BACKEND=prepfio-cms-web
BUCKET=gs://prepfio-apphosting-sources
ACCOUNT="${GCLOUD_ACCOUNT:-jmomuksi33@gmail.com}"
API="https://firebaseapphosting.googleapis.com/v1beta"
BASE="${API}/projects/${PROJECT}/locations/${REGION}/backends/${BACKEND}"
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

log() { printf '\n==== %s ====\n' "$*"; }
tok() { gcloud auth print-access-token --account="$ACCOUNT"; }
api() { # api METHOD URL [BODY]
  local m="$1" u="$2" b="${3:-}"
  if [ -n "$b" ]; then
    curl -sS -X "$m" -H "Authorization: Bearer $(tok)" -H "x-goog-user-project: ${PROJECT}" \
         -H 'Content-Type: application/json' -d "$b" "$u"
  else
    curl -sS -X "$m" -H "Authorization: Bearer $(tok)" -H "x-goog-user-project: ${PROJECT}" "$u"
  fi
}

SHA=$(git -C "$REPO_ROOT" rev-parse --short "$REF")
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
# Build and rollout ids are validated as lowercase-digits-hyphens only, so the
# ISO stamp's T and Z get a 400 from CreateBuildRequest. The zip keeps the
# readable form; the resource ids get their own all-digits stamp.
IDSTAMP="$(date -u +%Y%m%d%H%M%S)"
ID="build-${IDSTAMP}-${SHA}"
ZIP="/tmp/source-${STAMP}-${SHA}.zip"
trap 'rm -f "$ZIP"' EXIT

log "Preflight: the CMS origin this build will prerender against"
# A Cloud Build takes minutes and costs money; an unreachable CMS fails it at
# the very end, while collecting /blog. Check here instead. 401 is the CORRECT
# answer — GraphQL is fail-closed, so anything else (000 from a dead host, 502
# from a dead php-fpm, or a 200 meaning the guard is open) is a stop.
CMS_BASE=$(python3 - "$REPO_ROOT/apphosting.yaml" <<'PY'
import re, sys
text = open(sys.argv[1]).read()
m = re.search(r'^\s*-\s*variable:\s*STATAMIC_BASE\s*\n\s*value:\s*(\S+)\s*$', text, re.M)
if not m:
    sys.exit("could not find STATAMIC_BASE in apphosting.yaml")
print(m.group(1))
PY
)
echo "STATAMIC_BASE = ${CMS_BASE}"
# `|| echo 000` would CONCATENATE with the 000 curl already wrote to stdout on
# a resolution failure, and the refusal then reports a six-digit status.
code=$(curl -sS -o /dev/null -w '%{http_code}' --max-time 30 -X POST "${CMS_BASE}/graphql" \
       -H 'Content-Type: application/json' -d '{"query":"{__typename}"}' || true)
code=${code:-000}
[ "$code" = "401" ] || { echo "REFUSING: ${CMS_BASE}/graphql answered ${code}, expected 401 (reachable and fail-closed)" >&2; exit 1; }
echo "CMS origin reachable and fail-closed (401)"

log "Package the committed tree at ${SHA}"
# From git, never from the working copy: an uncommitted edit that reaches
# production while git says it did not is the whole class of bug this avoids.
git -C "$REPO_ROOT" archive --format=zip -o "$ZIP" "$REF"
unzip -l "$ZIP" > /tmp/ziplist.$$ || { echo "REFUSING: could not list the archive" >&2; exit 1; }
for required in package.json apphosting.yaml next.config.ts; do
  if ! grep -qE "[[:space:]]${required}\$" /tmp/ziplist.$$; then
    echo "REFUSING: ${required} is missing from the source archive" >&2; rm -f /tmp/ziplist.$$; exit 1
  fi
done
rm -f /tmp/ziplist.$$
echo "$(du -h "$ZIP" | cut -f1) archive"

log "Upload to ${BUCKET}"
gcloud storage cp "$ZIP" "${BUCKET}/$(basename "$ZIP")" --project="$PROJECT" --account="$ACCOUNT"
URI="${BUCKET}/$(basename "$ZIP")"

log "Create build ${ID}"
op=$(api POST "${BASE}/builds?buildId=${ID}" "{\"source\":{\"archive\":{\"userStorageUri\":\"${URI}\"}}}")
echo "$op" | python3 -c 'import json,sys; d=json.load(sys.stdin); sys.exit("build create failed: "+json.dumps(d["error"])) if "error" in d else print("operation:", d["name"])'

log "Wait for the build"
for _ in $(seq 1 90); do
  state=$(api GET "${BASE}/builds/${ID}" | python3 -c 'import json,sys; print(json.load(sys.stdin).get("state","?"))')
  printf '  %s\n' "$state"
  case "$state" in
    READY) break ;;
    FAILED)
      # The App Hosting API error is a WRAPPER and routinely points the wrong
      # way — a secret permission problem surfaces here as "grant your backend
      # access", while the real denial (secretmanager.versions.get) appears
      # only in the Cloud Build log. Always read buildLogsUri before believing
      # the message above it.
      api GET "${BASE}/builds/${ID}" | python3 -c '
import json,sys
b=json.load(sys.stdin)
print("error:", json.dumps(b.get("error"), indent=2))
print("logs :", b.get("buildLogsUri"))'
      exit 1 ;;
  esac
  sleep 20
done
[ "$state" = "READY" ] || { echo "REFUSING: build did not reach READY (last state: ${state})" >&2; exit 1; }

log "Roll out"
RID="rollout-${IDSTAMP}-${SHA}"
api POST "${BASE}/rollouts?rolloutId=${RID}" \
    "{\"build\":\"projects/${PROJECT}/locations/${REGION}/backends/${BACKEND}/builds/${ID}\"}" \
  | python3 -c 'import json,sys; d=json.load(sys.stdin); sys.exit("rollout create failed: "+json.dumps(d["error"])) if "error" in d else print("operation:", d["name"])'

for _ in $(seq 1 60); do
  state=$(api GET "${BASE}/rollouts/${RID}" | python3 -c 'import json,sys; print(json.load(sys.stdin).get("state","?"))')
  printf '  %s\n' "$state"
  case "$state" in
    SUCCEEDED) break ;;
    FAILED|CANCELLED) echo "REFUSING: rollout ended ${state}" >&2; exit 1 ;;
  esac
  sleep 15
done
[ "$state" = "SUCCEEDED" ] || { echo "REFUSING: rollout did not succeed (last state: ${state})" >&2; exit 1; }

log "Verify what is actually being served"
# The backend's own uri comes back WITHOUT a scheme, and hitting it plainly is
# a weak check: src/proxy.ts canonicalises every alias host, so the *.hosted.app
# origin answers 308 to the apex and a bare curl would call that a pass. Send
# the canonical Host instead, which is the request real traffic makes, and
# require a 200.
#
# This is a serving check, not an identity check, and it cannot be made into
# one by way of the hostname: *.hosted.app is a wildcard, and a made-up
# nope-prepfio-cms-web--prepfio.us-east4.hosted.app answers 200 with this very
# app. Identity comes from the rollout resource above, which names the build
# this run created.
ORIGIN=$(api GET "$BASE" | python3 -c 'import json,sys; print(json.load(sys.stdin).get("uri",""))')
ORIGIN=${ORIGIN#https://}
[ -n "$ORIGIN" ] || { echo "REFUSING: the backend reported no uri" >&2; exit 1; }
CANON=$(python3 - "$REPO_ROOT/apphosting.yaml" <<'PY2'
import re, sys
m = re.search(r'^\s*-\s*variable:\s*NEXT_PUBLIC_SITE_URL\s*\n\s*value:\s*https://(\S+)\s*$', open(sys.argv[1]).read(), re.M)
if not m:
    sys.exit("could not find NEXT_PUBLIC_SITE_URL in apphosting.yaml")
print(m.group(1))
PY2
)
code=$(curl -sS -o /dev/null -w '%{http_code}' --max-time 30 -H "Host: ${CANON}" "https://${ORIGIN}/" || true)
echo "https://${ORIGIN}/ as Host ${CANON} -> ${code:-000}"
[ "$code" = "200" ] || { echo "REFUSING: the new revision does not serve 200 for ${CANON}" >&2; exit 1; }
echo "Deployed ${ID}"
