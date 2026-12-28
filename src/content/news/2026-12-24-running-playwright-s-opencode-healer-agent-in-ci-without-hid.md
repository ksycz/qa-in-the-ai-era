---
title: Running Playwright's OpenCode healer agent in CI without hiding real bugs
url: https://currents.dev/posts/opencode-playwright-heal-ci-failures-without-hiding-bugs
source: currents.dev
date: 2026-12-24
category: agents
score: 4
summary: The post from Currents, a test reporting vendor, describes a CI setup where Playwright's healer agent (generated via `init-agents --loop=opencode`) runs in its own job on the failing test and its trace, then opens a pull request. It warns that healers tend to add skips, waits or looser assertions, and recommends repeated runs with `--fail-on-flaky-tests` and failing the check if the diff adds a skip or fixme. It also advises pinning the model and OpenCode version and regenerating agent definitions on each Playwright upgrade.
aiSummary: true
---
