#!/usr/bin/env bash
# Moves what editors saved on the "content" branch to master, which publishes it, and keeps "content" up to date.
# Run by .github/workflows/content.yml from a checkout of master. Pages CMS may write to "content" only, so this is
# what stands between that service and the live site: nothing but apartment texts and photos gets through.
#
# Nothing here runs code from the content branch before the list of changed files has been checked.
set -euo pipefail
export LC_ALL=C

allowed='^src/(content/apartments/[a-z-]+\.json|assets/images/apartments/([A-Za-z0-9_-]+/)*[A-Za-z0-9_-]+\.(jpg|jpeg|png|webp|JPG|JPEG|PNG))$'

refuse() {
  echo "$*" | tee "${REPORT:-/dev/null}" >&2
  exit 1
}

publish() {
  git fetch --quiet origin '+refs/heads/*:refs/remotes/origin/*'
  if ! git rev-parse --quiet --verify origin/content > /dev/null; then
    git push --quiet origin origin/master:refs/heads/content
    echo 'Created the content branch'
    return
  fi
  git checkout --quiet --detach origin/master
  if ! git merge --quiet --no-ff -m 'chore(content): publish edits from Pages CMS' origin/content > /dev/null; then
    local conflicts
    conflicts=$(git diff --name-only --diff-filter=U)
    git merge --abort
    refuse "Changed on both master and content, so it needs a person to choose: $conflicts"
  fi

  if ! git diff --quiet origin/master HEAD; then
    # Status and new mode of every changed file. Mode 100644 is an ordinary file: no links, nothing executable.
    local mode path changes
    changes=$(mktemp)
    git diff --raw -z --no-renames origin/master HEAD > "$changes"
    [ -s "$changes" ] || refuse 'Could not list the changed files'
    while IFS=$'\t' read -r -d '' mode && IFS= read -r -d '' path; do
      [[ "$path" =~ $allowed ]] || refuse "Not apartment content, so not published: $(tr -cd '[:print:]' <<< "$path")"
      [[ "$mode" =~ ^:[0-9]+\ (100644|000000)\  ]] || refuse "Not an ordinary file: $path"
    done < "$changes"
    local result
    result=$(node scripts/check-content.js 2>&1) || refuse "$result"
    git push --quiet origin HEAD:master || return 2
    echo 'Published'
  fi
  # Refused when an editor saved in the meantime. That save starts another run.
  git merge-base --is-ancestor HEAD origin/content || git push --quiet origin HEAD:content || echo 'content moved on, the next run updates it'
}

# Each attempt is its own process: bash ignores errors inside a function whose exit code is being tested.
if [ "${1:-}" = once ]; then
  publish
  exit
fi

# A release can move master at the same moment: start again from the new master.
for attempt in 1 2 3; do
  code=0
  bash "$0" once || code=$?
  [ "$code" = 2 ] || exit "$code"
  echo "master moved on (attempt $attempt)"
  sleep "${RETRY_SECONDS:-10}"
done
refuse 'master kept changing, so nothing was published. Run the workflow again.'
