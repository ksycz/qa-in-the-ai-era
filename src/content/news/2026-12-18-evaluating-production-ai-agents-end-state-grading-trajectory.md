---
title: "Evaluating Production AI Agents: End-State Grading, Trajectory Assertions and CI Regression Gates"
url: https://ai.nal.co.jp/en/articles/agents-evaluation-and-ops
source: ai.nal.co.jp
date: 2026-12-18
category: testing-ai
score: 4
summary: Part 5 of a series argues that agents should be graded by end state and trajectory assertions rather than final-answer text. It shows examples where the agent says "Created INC-1" while the store is empty, and uses τ-bench pass^k to show how flaky success looks. It builds a Python CI gate using Wilson intervals and a confidence interval on the success-rate difference, returning PASS, FAIL or INCONCLUSIVE. Statistical checks use a seeded simulated model, so those numbers are illustrative.
aiSummary: true
---
