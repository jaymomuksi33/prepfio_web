#!/usr/bin/env bash
# End-to-end verification of the live PrepFio stack: apex, canonicalisation,
# the CMS, the CDN and the brand purge. Run it after any deploy that touches
# hosts, DNS or content.
#
# It is here rather than in a runbook because a written rule is advisory and a
# script is not. Every check asserts a specific value, not merely "not an
# error": the brand check counts occurrences and requires 0, the CDN check
# refuses if it could not find an asset to probe in the first place, and the
# webhook check asserts the guard rejects a wrong secret rather than that the
# route answers.
# End-to-end verification of the live PrepFio stack.
set -uo pipefail
fail=0
chk() { # chk LABEL EXPECTED ACTUAL
  if [ "$2" = "$3" ]; then printf '  ok   %-52s %s\n' "$1" "$3"
  else printf '  FAIL %-52s expected %s, got %s\n' "$1" "$2" "$3"; fail=$((fail+1)); fi
}
code() { local c; c=$(curl -sS -o /dev/null -w '%{http_code}' --max-time 45 "$@" 2>/dev/null || true); echo "${c:-000}"; }
loc()  { curl -sS -o /dev/null -w '%{redirect_url}' --max-time 45 "$@" || echo ''; }

echo "== apex and canonicalisation =="
chk "https://prepfio.com/"            200 "$(code https://prepfio.com/)"
chk "https://www.prepfio.com/ redirects" 308 "$(code https://www.prepfio.com/)"
chk "  -> target"  "https://prepfio.com/" "$(loc https://www.prepfio.com/)"
chk "hosted.app origin redirects"     308 "$(code https://prepfio-cms-web--prepfio.us-east4.hosted.app/)"

echo "== key routes =="
for p in / /blog /pricing /courses /about /questions /for-schools /terms; do
  chk "GET $p" 200 "$(code "https://prepfio.com$p")"
done

echo "== legacy-brand redirect =="
chk "/blog/testavia-vs-ati-teas" 308 "$(code https://prepfio.com/blog/testavia-vs-ati-teas)"
chk "  -> target" "https://prepfio.com/blog/prepfio-vs-ati-teas" "$(loc https://prepfio.com/blog/testavia-vs-ati-teas)"
chk "new slug serves" 200 "$(code https://prepfio.com/blog/prepfio-vs-ati-teas)"

echo "== old apex =="
if [ -z "$(dig +short testavia.com)" ]; then
  echo "  note testavia.com is NXDOMAIN — the 308 in src/proxy.ts is unreachable"
else
  chk "https://testavia.com/" 308 "$(code https://testavia.com/)"
fi

echo "== brand purge on live HTML =="
total=0
for p in / /blog /pricing /about /blog/prepfio-vs-ati-teas; do
  n=$(curl -sS --max-time 45 "https://prepfio.com$p" | grep -oic testavia || true)
  total=$((total+n))
  printf '  %-34s testavia=%s\n' "$p" "$n"
done
chk "total testavia occurrences" 0 "$total"

echo "== CMS =="
chk "staging /up"                  200 "$(code https://staging.prepfio.com/up)"
chk "staging /cp redirects to login" 302 "$(code https://staging.prepfio.com/cp)"
chk "graphql unauthenticated"      401 "$(code -X POST https://staging.prepfio.com/graphql -H 'Content-Type: application/json' -d '{"query":"{__typename}"}')"
chk "old cms host no longer resolves" "" "$(dig +short cms.prepfio.com | tr -d '\n')"

echo "== revalidation webhook =="
chk "wrong secret is rejected" 401 "$(code -X POST https://prepfio.com/api/revalidate -H 'Content-Type: application/json' -d '{"secret":"wrong","collection":"posts"}')"

echo "== CDN =="
key=$(curl -sS --max-time 45 https://prepfio.com/blog | grep -oE 'https://cdn\.prepfio\.com/[A-Za-z0-9._/%-]+' | sed -n '1p')
if [ -n "$key" ]; then
  chk "CDN asset ${key##*/}" 200 "$(code "$key")"
else
  echo "  FAIL no cdn.prepfio.com asset found on /blog"; fail=$((fail+1))
fi
chk "direct S3 is blocked" 403 "$(code https://prepfio-cdn.s3.amazonaws.com/)"

echo
[ "$fail" -eq 0 ] && echo "ALL CHECKS PASSED" || echo "$fail CHECK(S) FAILED"
exit "$fail"
