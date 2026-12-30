---
title: "Automated Checks for Agentic Software Factories: Pipeline Gates and Tests Agents Can't Fake"
url: https://tessl.io/blog/automated-checks-in-agentic-factories
source: tessl.io
date: 2026-12-30
category: agents
score: 4
summary: The post lists checks a pipeline should run when coding agents write code. It covers the usual ones (secrets scanning, lint, type checks, SAST, SCA, IaC, destructive change, permission diff) and agent-specific ones. Because agents often write both code and tests, it suggests independent tests from a second model, hidden holdout tests with capped retries, and mutation testing with a score threshold.
aiSummary: true
---
