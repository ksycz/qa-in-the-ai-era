---
title: "Failure Is Not a Score: Broken Runs Distort LLM-Agent Security Benchmarks"
url: https://arxiv.org/abs/2612.42603
source: arxiv.org
date: 2026-12-26
category: research
score: 5
summary: The preprint shows that AgentDojo's ToolFilter defense looks near-perfect on attack success because many runs never worked. Two implementation faults, dropped tool definitions and the filter's question staying in the conversation, caused the utility loss. Fixing both raised benign utility from 6 to 66 and from 5 to 58 of 97 tasks on two models. In six benchmark harnesses, 85 of 140 unresolved provider-fault conditions still produced a score. The authors propose exposure-aware reporting and a guard that admits a score only when provider evidence is valid.
aiSummary: true
---
