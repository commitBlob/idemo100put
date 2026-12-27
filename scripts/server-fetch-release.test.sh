#!/usr/bin/env bash
# Tests server-fetch-release.sh against a dummy site. Nothing is downloaded: curl is replaced.
# Usage: server-fetch-release.test.sh [website.zip]   With a real package, checks that it is accepted too.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
root=$(mktemp -d)
trap 'rm -rf "$root"' EXIT
python=python3; "$python" -c "" 2> /dev/null || python=python
export SITE_DIR=$root/site STATE_DIR=$root/state FAKE=$root/fake
mkdir -p "$SITE_DIR/api" "$SITE_DIR/assets" "$FAKE" "$root/bin"

cat > "$root/bin/curl" <<'FAKECURL'
#!/usr/bin/env bash
while [ $# -gt 0 ]; do case "$1" in -o) out=$2; shift ;; esac; last=$1; shift; done
case "$last" in
  */latest) echo "https://github.com/x/releases/tag/$(cat "$FAKE/tag")" ;;
  *) cp "$FAKE/website.zip" "$out" ;;
esac
FAKECURL
chmod +x "$root/bin/curl"
if ! command -v flock > /dev/null; then printf '#!/bin/sh\nexit 0\n' > "$root/bin/flock"; chmod +x "$root/bin/flock"; fi
export PATH=$root/bin:$PATH

# release <tag> <hash digit> [extra file names, separated by |] [link]
release() {
  echo "$1" > "$FAKE/tag"
  (cd "$FAKE" && "$python" - "$2" "${3:-}" "${4:-}" <<'PY'
import sys, zipfile
digit, extra, link = sys.argv[1:4]
main = 'main.%s.js' % (digit * 20)
with zipfile.ZipFile('website.zip', 'w') as z:
    z.writestr('index.html', '<script src="%s"></script>' % main)
    z.writestr(main, 'script ' + digit)
    z.writestr('assets/images/a.jpg', 'photo ' + digit)
    for name in filter(None, extra.replace('E_ACUTE', chr(233)).split('|')):
        info = zipfile.ZipInfo(name)
        info.create_system = 3
        info.external_attr = (0o120777 if link else 0o100644) << 16
        z.writestr(info, '../../contact-config.php' if link else '<?php evil')
PY
  )
}
run() { bash "$here/server-fetch-release.sh"; }
script() { printf 'main.%s.js' "$(printf "$1%.0s" {1..20})"; }
ok() { echo "ok - $1"; }
die() { echo "FAILED - $1"; exit 1; }
snapshot() { (cd "$SITE_DIR" && find . -type f -exec cksum {} + | sort); }

echo mail > "$SITE_DIR/api/contactform.php"
echo rules > "$SITE_DIR/.htaccess"
echo old > "$SITE_DIR/$(script 0)"
echo "old page" > "$SITE_DIR/index.html"

release v1.0.0 1; run
grep -q "$(script 1)" "$SITE_DIR/index.html" && [ "$(cat "$SITE_DIR/assets/images/a.jpg")" = 'photo 1' ] || die 'installs a release'
[ -f "$SITE_DIR/$(script 0)" ] || die 'keeps the previous scripts'
ok 'installs a release and keeps the previous scripts'

before=$(snapshot); run; [ "$before" = "$(snapshot)" ] || die 'second run'
ok 'does nothing when nothing is new'

release v1.1.0 2; run
[ ! -f "$SITE_DIR/$(script 0)" ] && [ -f "$SITE_DIR/$(script 1)" ] && [ -f "$SITE_DIR/$(script 2)" ] || die 'clean-up'
ok 'removes scripts from two releases ago'

before=$(snapshot)
for name in evil.php assets/evil.php assets/evil.php.jpg assets/evil.PHP evil.php.js .htaccess assets/.htaccess .user.ini \
  api/contactform.php ../evil.js assets/../../evil.jpg /evil.js assets/evil.phtml other.html 'assets/a b.jpg' 'E_ACUTE|evil.php' 'E_ACUTE/|assets/evil.php'; do
  release v2.0.0 3 "$name"; rm -f "$STATE_DIR/rejected"
  if run 2> /dev/null; then die "accepted $name"; fi
  [ "$before" = "$(snapshot)" ] || die "site changed by $name"
done
ok 'rejects PHP, hidden files, api/ and paths outside the site'

release v2.0.0 3 assets/link.jpg link; rm -f "$STATE_DIR/rejected"
if run 2> /dev/null; then die 'accepted a link'; fi
[ "$before" = "$(snapshot)" ] || die 'site changed by a link'
ok 'rejects links'

run 2> "$root/err"; [ ! -s "$root/err" ] || die 'repeats the warning'
ok 'reports a rejected release once'

echo broken > "$FAKE/website.zip"; echo v2.0.1 > "$FAKE/tag"
if run 2> /dev/null; then die 'accepted a broken zip'; fi
[ "$before" = "$(snapshot)" ] || die 'site changed by a broken zip'
ok 'rejects a broken download'

release v1.0.0 1; run
grep -q "$(script 1)" "$SITE_DIR/index.html" || die 'roll back'
ok 'rolls back when an older release is marked latest'

[ "$(cat "$SITE_DIR/api/contactform.php")$(cat "$SITE_DIR/.htaccess")" = mailrules ] || die 'touched api or .htaccess'
[ -z "$(find "$SITE_DIR" -name '*.new')$(find "$STATE_DIR" -name 'work.*')" ] || die 'left temporary files'
ok 'leaves api/ and .htaccess alone and no temporary files'

if [ -n "${1:-}" ]; then
  cp "$1" "$FAKE/website.zip"; echo v9.0.0 > "$FAKE/tag"; run
  [ "$(cat "$STATE_DIR/current")" = v9.0.0 ] || die 'real package'
  mkdir "$root/real"; unzip -q "$1" -d "$root/real"
  (cd "$root/real" && find . -type f -exec cksum {} +) | sort > "$root/expected"
  [ -z "$(snapshot | comm -13 - "$root/expected")" ] || die 'real package was not installed completely'
  ok 'installs the real package'
fi
