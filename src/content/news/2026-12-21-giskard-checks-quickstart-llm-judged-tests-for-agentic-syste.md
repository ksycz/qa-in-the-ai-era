---
title: "Giskard Checks quickstart: LLM-judged tests for agentic systems with CI output"
url: https://docs.giskard.ai/oss/solutions/test-agentic-systems
source: docs.giskard.ai
date: 2026-12-21
category: testing-ai
score: 4
summary: Giskard's documentation walks through writing tests for a non-deterministic agent using Giskard Checks. You wrap the agent in an async function with typed Pydantic input and output, then state rules in plain language, which an LLM judge evaluates with checks such as Conformity. Scenarios are grouped into a suite that can run in parallel and export JUnit XML for CI, with a warning that the judge can flip borderline verdicts between runs.
aiSummary: true
---
