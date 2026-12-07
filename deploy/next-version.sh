#!/usr/bin/env bash
#
# next-version.sh: derive the next release version from conventional commits.
#
#   deploy/next-version.sh      -> v0.2.0
#
# Bump rules, applied to the commits since the last release tag (vX.Y.Z, no suffix):
#   BREAKING CHANGE / <type>!:  major
#   feat:                       minor
#   anything else               patch
# With no release tag yet, the first release is v0.1.0 (v1.0.0 when a breaking change is already in).
#
# Prints one line, so manual-release.sh can capture it. Run it inside the git tree to be released.
#
set -euo pipefail

# Last release tag, sorted by version and not by date. Suffixed tags (v1.3.0-rc.1) are not releases.
LAST="$(git tag -l 'v[0-9]*.[0-9]*.[0-9]*' | grep -Ev -- '-' | sort -V | tail -1 || true)"

if [ -z "$LAST" ]; then
  RANGE=""
else
  RANGE="${LAST}..HEAD"
fi

# shellcheck disable=SC2086
SUBJECTS="$(git log --no-merges --format='%s%n%b' ${RANGE} 2>/dev/null || true)"

BUMP=patch
# Here-strings, not `printf | grep -q`: under pipefail, grep -q exiting on its first match
# SIGPIPEs a printf that is still writing a long changelog, and the match reads as a miss.
if grep -qE '^BREAKING CHANGE:|^[a-z]+(\([^)]*\))?!:' <<<"$SUBJECTS"; then
  BUMP=major
elif grep -qE '^feat(\([^)]*\))?:' <<<"$SUBJECTS"; then
  BUMP=minor
fi

if [ -z "$LAST" ]; then
  if [ "$BUMP" = major ]; then echo "v1.0.0"; else echo "v0.1.0"; fi
  exit 0
fi

VER="${LAST#v}"
MAJOR="${VER%%.*}"; REST="${VER#*.}"
MINOR="${REST%%.*}"; PATCH="${REST#*.}"
case "$BUMP" in
  major) MAJOR=$((MAJOR + 1)); MINOR=0; PATCH=0 ;;
  minor) MINOR=$((MINOR + 1)); PATCH=0 ;;
  patch) PATCH=$((PATCH + 1)) ;;
esac

echo "v${MAJOR}.${MINOR}.${PATCH}"
