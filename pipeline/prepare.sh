#!/usr/bin/env bash
# Sets up a news run in $WORK (from the news workflow). Run from the repository, with origin set.
#   $WORK/pending   worktree of the branch news items go to: the open PR's branch if there is one, else a fresh one from main
#   $WORK/main      worktree of origin/main (its news are already published)
#   $WORK/seen.json the "already seen" list from the news-state branch ({} on the first run)
# Prints open=<PR number or empty> for $GITHUB_OUTPUT. Needs GH_TOKEN and GITHUB_REPOSITORY for gh.
set -euo pipefail
: "${WORK:?}" "${GITHUB_REPOSITORY:?}"

git fetch -q origin main
# --head matches by branch name only, so leave out PRs from forks.
open=$(gh pr list --repo "$GITHUB_REPOSITORY" --head news/pending --base main --state open \
  --json number,isCrossRepository --jq '[.[] | select(.isCrossRepository | not)][0].number // empty')
if [ -n "$open" ]; then
  git fetch -q origin news/pending
  git worktree add -q -B news/pending "$WORK/pending" origin/news/pending
else
  git worktree add -q -B news/pending "$WORK/pending" origin/main
fi
git worktree add -q --detach "$WORK/main" origin/main

# Only a missing branch means a first run. Any other failure stops the run: starting from an empty
# list would bring back items the owner already deleted.
if git ls-remote --exit-code -q origin refs/heads/news-state >/dev/null; then
  git fetch -q origin news-state
  git show origin/news-state:seen.json > "$WORK/seen.json"
else
  status=$?
  [ "$status" -eq 2 ] || { echo "prepare: can't read news-state (git ls-remote exit $status)" >&2; exit 1; }
  echo '{}' > "$WORK/seen.json"
fi
echo "open=$open"
