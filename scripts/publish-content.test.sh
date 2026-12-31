#!/usr/bin/env bash
# Tests publish-content.sh on throw-away repositories. Usage: publish-content.test.sh
set -euo pipefail
here=$(cd "$(dirname "$0")/.." && pwd)
root=$(mktemp -d)
trap 'rm -rf "$root"' EXIT
export RETRY_SECONDS=0 REPORT=$root/report
export GIT_AUTHOR_NAME=test GIT_AUTHOR_EMAIL=test@example.com GIT_COMMITTER_NAME=test GIT_COMMITTER_EMAIL=test@example.com
photos=src/assets/images/apartments lavanda=src/content/apartments/lavanda.json

git init --quiet --bare "$root/origin.git"
git init --quiet -b master "$root/editor"
cd "$root/editor"
mkdir -p src/assets/images scripts
cp -r "$here/src/content" src/
cp -r "$here/$photos" src/assets/images/
cp "$here/scripts/check-content.js" "$here/scripts/publish-content.sh" scripts/
git add -A && git commit --quiet -m 'start'
git remote add origin "$root/origin.git"
git push --quiet origin master
git clone --quiet -b master "$root/origin.git" "$root/runner"

run() { (cd "$root/runner" && git checkout --quiet master && bash "$root/editor/scripts/publish-content.sh") > "$root/out" 2>&1; }
at() { git --git-dir="$root/origin.git" rev-parse "$1"; }
fail() { echo "FAILED: $*"; cat "$root/out"; exit 1; }
# Start from the published state, on the branch an editor or a developer works on
on() { git fetch --quiet && git checkout --quiet -B "$1" "origin/$1"; }
save() { git add -A && git commit --quiet -m "$1" && git push --quiet origin HEAD; }
price() { sed -i "s/\"$1\": [0-9]*/\"$1\": $2/" "$lavanda"; }
published() { run || fail "$1"; [ "$(at master)" = "$(at content)" ] || fail "$1: branches differ"; echo "ok: $1"; }
refused() {
  local before; before=$(at master)
  if run; then fail "$1: was published"; fi
  [ "$(at master)" = "$before" ] || fail "$1: master changed"
  grep -q "$2" "$REPORT" || fail "$1: no reason given"
  echo "ok: refused $1"
  git push --quiet --force origin origin/master:content
}

published 'the first run creates the content branch'
on content; price jul 199; save 'content(lavanda): update'; published 'a new price'
git --git-dir="$root/origin.git" show "master:$lavanda" | grep -q '"jul": 199' || fail 'price is not on master'
git --git-dir="$root/origin.git" log --format=%s master | grep -q '^content(lavanda): update$' || fail 'commit message is lost, so nothing would be released'
before=$(at master); published 'nothing new'; [ "$(at master)" = "$before" ] || fail 'an empty run changed master'

on content; cp $photos/lavanda/1.jpg $photos/lavanda/abc123.jpg; git rm --quiet $photos/lavanda/10.jpg
sed -i 's#lavanda/10.jpg#lavanda/abc123.jpg#' "$lavanda"; save 'content(lavanda): new photo'; published 'a replaced photo'

on master; echo 'x' > code.ts; save 'fix: code'; published 'a code change on master reaches content'
on master; echo 'y' > code.ts; save 'fix: code'; on content; price jan 77; save 'content(lavanda): update'
published 'an edit and a code change together'

on content; echo 'evil' > code.ts; save 'content(lavanda): update'; refused 'a code change' 'code.ts'
on content; echo 'process.exit(0)' > scripts/check-content.js; save x; refused 'a changed check' 'check-content.js'
on content; mkdir -p .github/workflows; echo 'on: push' > .github/workflows/x.yml; save x; refused 'a new workflow' 'x.yml'
on content; echo '<?php' > $photos/lavanda/x.php; save x; refused 'a script among the photos' 'x.php'
on content; git mv scripts/check-content.js $photos/lavanda/moved.jpg; save x; refused 'code moved away' 'check-content.js'
on content; ln -sf /etc/passwd $photos/lavanda/link.jpg; save x; refused 'a link' 'link.jpg'
on content; touch "$photos/lavanda/my photo.jpg"; save x; refused 'a name the server refuses' 'my photo.jpg'
on content; git rm --quiet $photos/lavanda/2.jpg; save x; refused 'a photo deleted while in use' 'does not exist'
on content; price jul 0; save x; refused 'a missing price' 'no price for jul'
on master; price feb 11; save 'fix: price'; on content; price feb 22; save x; refused 'the same line changed on both' 'lavanda.json'

# GitHub cannot be reached: stop, and do not report success. Starts from a clean run, or an old refusal hides the result.
published 'nothing left over'
on content; price apr 55; save 'content(lavanda): update'
before=$(at master)
git -C "$root/runner" remote set-url origin "$root/gone.git"
if run; then fail 'a failed fetch was ignored'; fi
git -C "$root/runner" remote set-url origin "$root/origin.git"
[ "$(at master)" = "$before" ] || fail 'a failed fetch changed master'
published 'the edit waits until GitHub is back'

# master moves once, just before the push
on content; price mar 88; save 'content(lavanda): update'; on master; echo z > code.ts; git commit --quiet -am 'chore(release): x'
cat > "$root/runner/.git/hooks/pre-push" <<HOOK
#!/bin/sh
rm "\$0"
cd "$root/editor" && git push --quiet origin master
HOOK
chmod +x "$root/runner/.git/hooks/pre-push"
published 'an edit while a release moves master'
grep -q 'master moved on' "$root/out" || fail 'the race was not tested'
echo 'publish-content ok'
