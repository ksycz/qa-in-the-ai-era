---
title: "mp-lint: Open-Source Go Gate That Blocks AI Agent Pushes Until Checks Pass"
url: https://karpo.ai/blog/mp-lint
source: karpo.ai
date: 2026-12-11
category: tools
score: 4
summary: Karpo Research open-sources mp-lint, a single Go binary that scans only the added lines of a pull request and blocks git push in Claude Code, Codex and Antigravity until blocking findings are fixed. By the authors' own figures, the median scan takes 22.8 ms, 86 of 88 clean merged open-source PRs passed, and all 24 injected agent failure cases were caught. It targets agent shortcuts such as tautological tests, hollow stubs and swallowed errors, with an optional LLM judge for ambiguous cases.
aiSummary: true
---
