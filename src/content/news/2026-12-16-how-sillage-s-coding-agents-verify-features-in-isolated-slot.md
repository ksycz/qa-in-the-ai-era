---
title: How Sillage's coding agents verify features in isolated slots before human review
url: https://www.getsillage.com/blog/agents-that-test-their-own-work
source: getsillage.com
date: 2026-12-16
category: agents
score: 4
summary: A startup CTPO describes a harness where coding agents check their own features on a running isolated copy of the stack. Each slot has its own Valkey queue and database copy, and a socket-level guard blocks paid vendors. A checker subagent drives headless Chromium through every touched screen, compares it with the ticket and mockup, and reads the database to confirm effects. A separate test writer keeps no test by default.
aiSummary: true
---
