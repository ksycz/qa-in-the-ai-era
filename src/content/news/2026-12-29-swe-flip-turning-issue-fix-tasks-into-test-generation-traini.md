---
title: "SWE-Flip: Turning Issue-Fix Tasks into Test-Generation Training Tasks for Coding Agents"
url: https://arxiv.org/abs/2612.46058
source: arxiv.org
date: 2026-12-29
category: research
score: 4
summary: The paper swaps the roles of patch and tests in existing SWE-bench-style instances, so an agent must write a test that reproduces the reported bug. To block tests that check nothing, a test must also fail on damaged versions of the reference patch and pass on behaviour-preserving rewrites of the fix. This yields 30,605 tasks, 23,520 of which pass a verifier audit. Joint RL on both tasks raised Qwen3.5-9B from 48.2% to 54.1% on SWE-bench Verified and from 38.2% to 43.7% on TDD-Bench Verified. The dataset is released.
aiSummary: true
---
