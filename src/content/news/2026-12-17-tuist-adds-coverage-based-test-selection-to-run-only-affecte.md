---
title: Tuist adds coverage-based test selection to run only affected tests in CI
url: https://tuist.dev/blog/2026/12/17/test-selection
source: tuist.dev
date: 2026-12-17
category: tools
score: 4
summary: Tuist now supports coverage-based test selection (test impact analysis) for Xcode, Elixir, Gradle, Rust and others. It builds a map from source files to tests using per-test coverage from full runs on main, then runs only tests tied to changed files plus new ones. In Tuist's own CI, unit test runs dropped from three to five minutes to under 40 seconds, and about two thirds of tests were skipped. The vendor describes the results from its own CI and compares graph-based, file-tracing, history-based and rule-based selection.
aiSummary: true
---
