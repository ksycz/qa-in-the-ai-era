---
title: Running Playwright MCP with Gemini CLI in CI to generate and fix tests
url: https://currents.dev/posts/playwright-with-gemini-cli-generate-and-fix-tests-in-ci
source: currents.dev
date: 2026-12-09
category: agents
score: 4
summary: "The Currents.dev post describes two headless GitHub Actions jobs: one generates Playwright specs through Playwright MCP under GEMINI.md rules, the other turns a failed run's report, error context and trace into a fix PR that has passed --repeat-each. It recommends running MCP headless, isolated and with a saved login state, and keeping the unsafe code-execution tool off. It also warns that an unattended agent may add waits, loosen assertions or skip tests unless rules close those shortcuts."
aiSummary: true
---
