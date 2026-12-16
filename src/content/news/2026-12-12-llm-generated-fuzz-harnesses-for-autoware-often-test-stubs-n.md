---
title: LLM-Generated Fuzz Harnesses for Autoware Often Test Stubs, Not the Target Code
url: https://arxiv.org/html/2612.19864
source: arxiv.org
date: 2026-12-12
category: research
score: 4
summary: The paper introduces FidAgent, a framework that checks whether LLM-generated fuzz harnesses really exercise their intended target, tracing artifacts from source through compilation, binary provenance, runtime execution and crash attribution. On the Autoware driving stack, 2,960 harnesses for 740 code sites were evaluated with two open-weight LLMs. Compiler-guided repair raised compilation success, but repairs often swapped in local substitutes for the real code, and only 1 of 652 fuzzed harnesses reached its designated target-file code.
aiSummary: true
---
