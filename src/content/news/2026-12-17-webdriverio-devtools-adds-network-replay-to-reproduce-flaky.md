---
title: WebdriverIO DevTools adds network replay to reproduce flaky test failures
url: https://webdriver.io/blog/2026/12/17/devtools-replay-network
source: webdriver.io
date: 2026-12-17
category: tools
score: 5
summary: WebdriverIO DevTools can now keep a failing run and replay it with the recorded network responses. With recordOrder on, it also replays them in the order the page saw them, so a race that failed once fails on every replay. Comparing a replayed and a live rerun points to the cause, and each replay checks itself against the recording. It works with WebdriverIO, Selenium (JavaScript and Python) and Nightwatch on Chrome, Edge and Firefox via BiDi.
aiSummary: true
---
