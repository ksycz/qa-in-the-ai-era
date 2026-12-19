---
title: Structure-Aware Uncertainty Predicts Errors in LLM-Generated Code and Routes Agent Edits
url: https://arxiv.org/html/2612.22031
source: arxiv.org
date: 2026-12-14
category: research
score: 4
summary: The paper proposes a test-free method that aggregates token entropy by AST structure (statement type, nesting depth, reverse depth). Across seven open-weight LLMs and three Python benchmarks (16,735 programs), classifiers trained on these features reach 0.7065 mean ROC-AUC, ahead of Global Max and Top-5 token entropy baselines. On SWE-bench Verified, routing the riskiest 10%-25% of agent edits to a cloud LLM flags failing runs with up to 93.8% precision, and on SlopCodeBench it recovers over half of the pass-rate gaps using about 11-13% of cloud-only calls.
aiSummary: true
---
