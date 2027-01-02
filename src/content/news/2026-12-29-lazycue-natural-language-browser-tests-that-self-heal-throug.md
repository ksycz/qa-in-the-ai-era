---
title: "LazyCue: Natural-Language Browser Tests That Self-Heal Through a Git-Stored Cache"
url: https://blog.exe.dev/lazycue
source: blog.exe.dev
date: 2026-12-29
category: tools
score: 4
summary: LazyCue is a Go tool where a browser test is a short text description. On the first run an embedded agent generates a cache of browser instructions; in CI the cache runs, and if it fails the agent heals it and commits the update. The author says cache churn has been minimal, and the cache lives in git, which means CI modifies the repo under test. The post is by the tool's own team and gives no formal evaluation.
aiSummary: true
---
