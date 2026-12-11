#!/usr/bin/env bash
# Sets up a news run in $WORK (from the news workflow). Run from the repository, with origin set.
#   $WORK/pending   worktree of the branch news items go to: the open PR's branch if there is one, else a fresh one from main
#   $WORK/main      worktree of origin/main (its news are already published)
#   $WORK/seen.json the "already seen" list from the news-state branch ({} on the first run)
# Prints open=<PR number or empty> for $GITHUB_OUTPUT. Needs GH_TOKEN and GITHUB_REPOSITORY for gh.
set -euo pipefail
: "${WORK:?}" "${GITHUB_REPOSITORY:?}"

git fetch -q origin main
open=$(gh pr list --repo "$GITHUB_REPOSITORY" --head news/pending --base main --state open --json number --jq '.[0].number // empty')
if [ -n "$open" ]; then
  git fetch -q origin news/pending
  git worktree add -q -B news/pending "$WORK/pending" origin/news/pending
else
  git worktree add -q -B news/pending "$WORK/pending" origin/main
fi
git worktree add -q --detach "$WORK/main" origin/main

if git fetch -q origin news-state 2>/dev/null && git show origin/news-state:seen.json > "$WORK/seen.json" 2>/dev/null; then :; else
  echo '{}' > "$WORK/seen.json"
fi
echo "open=$open"
