---
title: "Playwright MCP Visual Testing: Use toHaveScreenshot Specs as the CI Gate"
url: https://currents.dev/posts/playwright-mcp-visual-testing-screenshot-checks-for-ci
source: currents.dev
date: 2026-12-29
category: practices
score: 4
summary: The article argues that an agent's look at a page through Playwright MCP cannot serve as a pull request regression gate. MCP works on the accessibility tree, and the agent's verdict is a model's reading of an image that nothing stores or reruns. It recommends having the agent write a committed spec with named toHaveScreenshot() assertions and masks on dynamic regions, with baselines changed only after human approval. MCP is kept for the development loop.
aiSummary: true
---
