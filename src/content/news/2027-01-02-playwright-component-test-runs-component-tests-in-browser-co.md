---
title: playwright-component-test runs component tests in-browser; compared with Playwright stories and Vitest
url: https://news.sulat.com/2027/01/02/playwright-component-test/
source: news.sulat.com
date: 2027-01-02
category: tools
score: 4
summary: A hands-on review of playwright-component-test, a new open source library from Devon Govett that runs the whole test body inside the browser. It follows Playwright 1.63 removing its experimental component-testing packages. The author's own tests found it cleared 8 of 9 leftovers between tests (only the clipboard carried over), ran about 2.5x slower than Vitest, and passed all 32 parallel tests where Vitest failed 24. Codex migrated ten old tests in 92 seconds, and the new tests still caught all eight planted bugs.
aiSummary: true
---
