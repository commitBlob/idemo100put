#!/usr/bin/env bash
# Runs on the hosting account from cron, and installs the latest GitHub release of the website.
# GitHub holds no key to the server; the server only downloads from a public address.
#
# The copy on the server is installed by hand and never updated by a release, so a bad release
# cannot change these rules:
#   - only known website file types are accepted; PHP, hidden files and links reject the whole release
#   - api/, .well-known/, cgi-bin/ and .htaccess are never touched
#   - index.html goes last, and the previous release's scripts stay for visitors with the old page open
#
# Install one release only: cron runs this every 5 minutes and it stops if nothing is new.
# Roll back: on GitHub, edit the older release and tick "Set as the latest release".
set -euo pipefail
umask 022
export LC_ALL=C

releases=https://github.com/commitBlob/idemo100put/releases
site=${SITE_DIR:-$HOME/public_html}
state=${STATE_DIR:-$HOME/site-releases}

script='[A-Za-z0-9_-]+(\.[0-9a-f]{16,})?\.(js|css)'
image='assets/([A-Za-z0-9_-]+/)*[A-Za-z0-9_-]+\.(jpg|jpeg|png|svg|webp|gif|JPG|JPEG|PNG)'
allowed="^(index\.html|favicon\.ico|3rdpartylicenses\.txt|$script|$image)$"

mkdir -p "$state"
chmod 700 "$state"
exec 9> "$state/lock"
flock -n 9 || exit 0

log() { echo "$(date '+%F %T') $*" >> "$state/log"; }
# Printed text is emailed by cron, so a rejected release is reported at most once an hour.
reject() {
  log "REJECTED $tag: $*"
  echo "Website release $tag was rejected: $*. The live site is unchanged." >&2
  echo "$tag" > "$state/rejected"
  exit 1
}
fetch() { curl -fsS --proto '=https' --proto-redir '=https' --connect-timeout 20 --max-time 180 "$@" 2>> "$state/log"; }

# /releases/latest redirects to the tag. Drafts are not public, so a half-built release is never seen.
address=$(fetch -o /dev/null -w '%{redirect_url}' "$releases/latest") || exit 0
tag=${address##*/}
[[ "$tag" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]] || exit 0
[ "$tag" != "$(cat "$state/current" 2> /dev/null)" ] || exit 0
if [ "$tag" = "$(cat "$state/rejected" 2> /dev/null)" ] && [ -z "$(find "$state/rejected" -mmin +60)" ]; then
  exit 0
fi

work=$(mktemp -d "$state/work.XXXXXX")
trap 'rm -rf "$work"' EXIT
fetch -L --max-filesize 100000000 -o "$work/website.zip" "$releases/download/$tag/website.zip" || { log "Could not download $tag"; exit 0; }

# Check the names before unpacking, and what was unpacked afterwards.
unzip -Z1 "$work/website.zip" > "$work/names" 2> /dev/null || reject 'not a zip file'
check_names() {
  if grep -avE "$allowed|^assets/([A-Za-z0-9_-]+/)*$" "$1" > "$work/bad"; then
    reject "file not allowed: $(head -n 1 "$work/bad" | tr -cd '[:print:]')"
  fi
}
check_names "$work/names"
[ "$(unzip -Z "$work/website.zip" | grep -c '^l' || true)" = 0 ] || reject 'contains a link'
size=$(unzip -l "$work/website.zip" | tail -n 1 | awk '{print $1}')
[ "$size" -lt 300000000 ] || reject 'too large'
mkdir "$work/new"
unzip -q "$work/website.zip" -d "$work/new" || reject 'could not unpack'
[ -z "$(find "$work/new" ! -type f ! -type d)" ] || reject 'contains a link or special file'
(cd "$work/new" && find . -type f | sed 's|^\./||' | sort) > "$work/files"
check_names "$work/files"
bundles=$(grep -oE '(src|href)="[A-Za-z0-9_.-]+\.(js|css)"' "$work/new/index.html" 2> /dev/null | cut -d'"' -f2 || true)
[ -n "$bundles" ] || reject 'index.html is missing or names no scripts'
for name in $bundles; do
  [ -f "$work/new/$name" ] || reject "index.html needs missing file $name"
done

# Before the first install, treat the scripts already on the site as the previous release.
[ -f "$state/files" ] || (cd "$site" && find . -maxdepth 1 -type f | sed 's|^\./||' | sort) > "$state/files"
touch "$state/files.previous"

while read -r name; do
  [ "$name" != index.html ] || continue
  cmp -s "$work/new/$name" "$site/$name" && continue
  mkdir -p "$(dirname "$site/$name")"
  cp "$work/new/$name" "$site/$name.new"
  mv -f "$site/$name.new" "$site/$name"
done < "$work/files"
cp "$work/new/index.html" "$site/index.html.new"
mv -f "$site/index.html.new" "$site/index.html"

# Delete scripts from two releases ago. Only names this script installed are ever considered.
{ grep -xE "$script" "$state/files.previous" || true; } | while read -r name; do
  grep -qxF -- "$name" "$work/files" "$state/files" || rm -f -- "$site/$name"
done
mv -f "$state/files" "$state/files.previous"
cp "$work/files" "$state/files"
echo "$tag" > "$state/current"
rm -f "$state/rejected"
log "Installed $tag"
