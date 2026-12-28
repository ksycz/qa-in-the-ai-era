---
title: Tuist adds coverage-based test selection to run only affected tests in CI
url: https://dev.to/tuist/coverage-based-test-selection-run-only-affected-tests-in-ci-1gne
source: dev.to
date: 2026-12-24
category: tools
score: 4
summary: Tuist, a vendor describing its own product, now offers coverage-based test selection (test impact analysis) for Xcode, Elixir, Gradle, Rust and others. It builds a map from per-test coverage on main runs and runs only tests tied to changed files, plus new tests. Changes coverage can't see, like dependency bumps, trigger a full run. In Tuist's own CI, unit test runs dropped from 3-5 minutes to under 40 seconds, and the post compares graph, file-tracing, history and rule-based selection.
aiSummary: true
---
