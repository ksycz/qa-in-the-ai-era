---
title: Cypress 16.7.0 adds built-in parallel runs with --workers and --shard flags
url: https://www.cypress.io/blog/run-cypress-specs-in-parallel-with-workers-and-shards
source: cypress.io
date: 2026-12-23
category: tools
score: 4
summary: "Cypress 16.7.0 adds two flags to `cypress run`: `--workers` runs specs in several processes on one machine, and `--shard` gives each CI machine a fixed share of the specs. They can be combined, and `--workers` also works with recorded Cypress Cloud runs, where Cloud balances specs across all workers. The post warns that specs sharing data or depending on each other can fail when run in parallel, and that gains depend on machine resources."
aiSummary: true
---
