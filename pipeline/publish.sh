#!/usr/bin/env bash
# Publishes a news run prepared by prepare.sh (from the news workflow).
# 1. New item files in $WORK/pending are committed and pushed to news/pending first
#    (a duplicate tomorrow is recoverable, a lost item isn't).
# 2. The PR is opened if none is open ($OPEN empty), and the run's report is added as a comment.
# 3. seen.json is committed to the news-state branch, outside the PR, so deleting an item
#    from the PR or closing the PR never brings it back.
# Needs PUSH_URL (remote with a token that can push), GH_TOKEN and GITHUB_REPOSITORY.
set -euo pipefail
: "${WORK:?}" "${PUSH_URL:?}" "${GITHUB_REPOSITORY:?}"
OPEN=${OPEN:-}
here=$(cd "$(dirname "$0")" && pwd)

cd "$WORK/pending"
git add src/content/news
if ! git diff --cached --quiet; then
  count=$(git diff --cached --name-only --diff-filter=A | wc -l | tr -d ' ')
  git commit -q -m "news: $count new item(s) to review"
  if [ -n "$OPEN" ]; then
    git push -q "$PUSH_URL" HEAD:refs/heads/news/pending
    gh pr comment "$OPEN" --repo "$GITHUB_REPOSITORY" --body-file "$WORK/report.md"
  else
    git push -q --force "$PUSH_URL" HEAD:refs/heads/news/pending
    url=$(gh pr create --repo "$GITHUB_REPOSITORY" --base main --head news/pending \
      --title "News: items to review" --body-file "$here/PR_BODY.md")
    gh pr comment "$url" --repo "$GITHUB_REPOSITORY" --body-file "$WORK/report.md"
  fi
fi

parent=$(git rev-parse -q --verify origin/news-state || true)
blob=$(git hash-object -w "$WORK/seen.json")
tree=$(printf '100644 blob %s\tseen.json\n' "$blob" | git mktree)
if [ -z "$parent" ] || [ "$(git rev-parse "$parent^{tree}")" != "$tree" ]; then
  commit=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "news: update the seen list")
  git push -q "$PUSH_URL" "$commit:refs/heads/news-state"
fi
