# Sources for "Resilience testing and chaos engineering"

Every source was fetched on **2026-12-30** with `curl`, converted to text, and searched for each quote. Curly quotation marks and apostrophes may be shown as straight ones.

## External sources

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://principlesofchaos.org/ (last update March 2019) | Definition | "Chaos Engineering is the discipline of experimenting on a system in order to build confidence in the system's capability to withstand turbulent conditions in production." |
| same | Four steps | "Start by defining 'steady state' as some measurable output of a system that indicates normal behavior."; hypothesis; real-world events; "Try to disprove the hypothesis by looking for a difference in steady state between the control group and the experimental group." |
| same | Production, and keeping damage small | "Chaos strongly prefers to experiment directly on production traffic."; "it is the responsibility and obligation of the Chaos Engineer to ensure the fallout from experiments are minimized and contained." |
| https://sre.google/sre-book/addressing-cascading-failures/ | A dependency that never answers | "In addition to testing behavior when the noncritical backend is unavailable, test how the frontend behaves if the noncritical backend never responds" |
| same | Retries | "Always use randomized exponential backoff when scheduling retries."; "Limit retries per request. Don't retry a given request indefinitely."; "separate retriable and nonretriable error conditions" |
| https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/ (redirects to builder.aws.com) | Timeouts | "Timeouts are the maximum amount of time that a client waits for a request to complete."; "A best practice in Amazon is to set a timeout on any remote call" |
| same | Slow calls use up resources | "When a number of requests hold on to resources for a long time, the server can run out of those resources. These resources can include memory, threads, connections" |
| same | Retries, side effects, idempotency | "Retries can amplify the load on a dependent system."; "A timeout or failure doesn't necessarily mean that side effects haven't happened."; "APIs with side effects aren't safe to retry unless they provide idempotency." |
| same | Doubt about circuit breakers | "circuit breakers introduce modal behavior into systems that can be difficult to test, and can introduce significant addition time to recovery"; it prefers "limiting retries locally using a token bucket" |
| https://martinfowler.com/bliki/CircuitBreaker.html | How a breaker works | "the circuit breaker trips, and all further calls to the circuit breaker return with an error, without the protected call being made at all"; "half open - meaning the circuit is ready to make a real call as trial to see if the problem is fixed"; "Breakers on their own are valuable" |
| https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/ | The key and the work in one step | "the process that combines recording the idempotent token and all mutating operations related to servicing the request must meet the properties for an atomic, consistent, isolated, and durable (ACID) operation"; "an "all or nothing" or atomic process" |
| https://github.com/Shopify/toxiproxy (README on `main`) | What the tool is for | "Toxiproxy is a framework for simulating network conditions. It's made specifically to work in testing, CI and development environments"; toxics include `latency`, `timeout` and `reset_peer` |
| https://sre.google/sre-book/testing-reliability/ | Random fault tools | "aren't necessarily repeatable tests. Simply rerunning such tests after a code change doesn't definitively prove that the observed fault is fixed." (about fuzzing, Chaos Monkey and Jepsen) |

## Lab files, at `ebdbc868`

| File | Lines | Claim |
|---|---|---|
| `requirements/idempotent-transfers.md` | 12, 34 | REQ-TL-9, "is decided at most once per key"; out of scope: "the demo keeps keys in memory for the life of the server, like the day ledger" |
| `src/idempotency-keys.ts` | 1-2 | Keys in memory; a real service keeps them in its database, next to the transfer |
| `src/transfer-api.ts` | 36-38 | Each handler makes its own keys; the ledger can be passed in |
| `tests/transfer-api.test.ts` | 173-179 | The test for a repeat. No test in the lab restarts the service or makes a new handler between the two requests |
| `ROADMAP.md` | 106 | A "dependency down" scenario test is planned |

## The experiment, as run on 2026-12-30

Node 22.24.0, on a laptop. No lab file was changed.

1. **Against the server** (`PORT=4399 node src/server.ts`), with `curl`: `POST /transfers`, header `Idempotency-Key: k1`, body `{"customer":"ana","amount":"1000.00"}`, sent twice, then `GET /transfers/today?customer=ana`. Once in one server's life, and once with the server stopped and started between the two requests. All four answers to the transfer were identical: `approved`, `leftToday` €4,000.00. `/transfers/today` said €4,000.00 both times.
2. **A check that the key was really forgotten:** after a restart, `k1` with 1,000.01 was approved. Without a restart it got the 422 error for a reused key.
3. **With a ledger that survives:** a script outside the lab called `createHandler(ledger)` from `src/transfer-api.ts`, sent the request, made a new handler with the same ledger, and sent it again. `leftToday` €3,000.00 and `ledger.sentToday('ana')` 200,000 cents. With one handler: €4,000.00 and 100,000 cents.

The total that survives is a stand-in for a database. No database was used.

## Illustrations

The opening story, the 99.9% example and the experiment template are made up. The page labels them.

## Author's reasoning

The table of faults, the comparison of test and experiment, the three rungs, the two checks after a payment fault, the three lessons, and the whole section "What changes with AI".

## Not checked

- Toxiproxy was not run.
- No experiment was run in a shared test environment or in production.
- DORA is described only through the site's own pages, which cite the regulation.
