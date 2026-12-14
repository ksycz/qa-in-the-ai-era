---
title: How Expedia Group Evaluates Its AI Agents with LangSmith, End to End
url: https://www.langchain.com/blog/evaluation-of-agentic-products-powered-by-langsmith-at-expedia-group
source: langchain.com
date: 2026-12-12
category: practices
score: 5
summary: Expedia Group describes moving from a central evaluation service to a standard lifecycle built on LangSmith, where each agent team owns its datasets, judges, thresholds and release gate. Evaluators are written once as plain functions and run locally, in a CI gate on pull requests, and on sampled production traffic. LLM judges only label, code does the scoring, and every judge is calibrated against human labels and documented in an evaluator card. The post is published by LangChain, the vendor of LangSmith, and describes Expedia's own setup.
aiSummary: true
---
