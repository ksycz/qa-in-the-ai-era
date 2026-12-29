---
title: Cypress 16.6.0 adds testTimeout to cap total test duration
url: https://www.cypress.io/blog/put-a-time-limit-on-every-cypress-test-with-testtimeout
source: cypress.io
date: 2026-12-28
category: tools
score: 4
summary: Cypress 16.6.0 introduces a `testTimeout` option that fails a test once the test and its hooks exceed a set time. It defaults to 0 (no limit) and can be set globally, per suite, per test or on the command line. beforeEach hooks share the test's budget, afterEach gets its own, and cy.session() no longer silently recreates a session when time runs out during validation.
aiSummary: true
---
