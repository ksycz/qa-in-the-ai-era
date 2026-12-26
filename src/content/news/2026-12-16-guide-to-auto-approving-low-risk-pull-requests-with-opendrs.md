---
title: Guide to auto-approving low-risk pull requests with opendrs
url: https://error-path.github.io/opendrs/auto-approve.html
source: error-path.github.io
date: 2026-12-16
category: practices
score: 4
summary: "A guide from the opendrs project on setting up a CI gate that approves a PR automatically when its risk score is under 0.3, it touches no blocked path and the AI review passed. It proposes a staged rollout: score only, backtest and calibrate on your own history, enable branch rules, approve with sampling, then merge automatically. It cites Meta's RADAR study (observational, not a controlled trial), where auto-approved diffs had about a third of the revert rate."
aiSummary: true
---
