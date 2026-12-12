# Sources for "Integration testing", "Write integration tests" and the Integration test-type card

Every source was fetched on **2026-12-12**. Quotes are short and exact.

How each quote was checked:
- **ISTQB Glossary**: the site needs JavaScript, so it was read in a browser (page text after load). These quotes could not be re-checked with curl.
- **Martin Fowler**: the HTML was fetched with curl, tags stripped, and each quote found word for word with `grep -F` (including the curly quotes).
- **Testcontainers for Node, Vitest**: the raw Markdown of the docs, from their GitHub repos (`testcontainers/testcontainers-node` `docs/`, `vitest-dev/vitest` `docs/config/`), fetched with curl and searched with `grep -F`. The rendered pages were checked to answer 200.
- **GitHub Docs**: the article body from `docs.github.com/api/article/body`, fetched with curl and searched with `grep -F`.

## Definitions

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://glossary.istqb.org/en_US/term/integration-testing | Definition of integration testing | "A test level that focuses on interactions between components or systems." |
| https://glossary.istqb.org/en_US/term/component-integration-testing | Definition of component integration testing | "The integration testing of components." (synonym: module integration testing) |
| https://glossary.istqb.org/en_US/term/system-integration-testing | Definition of system integration testing | "A test level that focuses on the integration of systems." |

## Narrow versus broad (Martin Fowler, IntegrationTest, 16 January 2018, revised 3 June 2021)

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://martinfowler.com/bliki/IntegrationTest.html | What an integration test determines | "Integration tests determine if independently developed units of software work correctly when they are connected to each other" |
| same | The term is blurred | "The term has become blurred" |
| same | Narrow tests are often unit-sized | "often no larger in scope than a unit test" |
| same | Broad tests need everything live | "require live versions of all services" |
| same | Some call sociable unit tests integration tests | "defining “integration test” to mean sociable unit tests" |
| same | In-process or over-the-wire doubles, mountebank | "against an over-the-wire double, using something like mountebank" |
| same | Contract tests check the double is faithful | "But we can test that separately using ContractTests" |
| same | End to end kept only as a final smoke test | "it's only a final smoke test with a very limited range of paths tested" |
| same | Narrow tests run early in the pipeline | "they often run very fast, so can run in early stages of a DeploymentPipeline" |

## Testcontainers for Node

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://node.testcontainers.org/modules/postgresql/ (raw: docs/modules/postgresql.md) | Install command | "npm install @testcontainers/postgresql --save-dev"; examples use `pg` and `@types/pg` |
| same, example code (packages/modules/postgresql/src/postgresql-container.test.ts) | `new PostgreSqlContainer(image).start()` and `getConnectionUri()` | `new Client({ connectionString: container.getConnectionUri() })` |
| https://node.testcontainers.org/quickstart/usage/ (raw: docs/quickstart/usage.md) | Start in beforeAll, stop in afterAll; prefer a module | "If a module exists for the container you want to use, it's highly recommended to use it." |
| https://node.testcontainers.org/features/containers/ (raw: docs/features/containers.md) | Random host ports | "This is to avoid port conflicts when running tests quickly or in parallel." |
| same | Ryuk cleans up after an unexpected exit | "This only affects automatic cleanup when the process exits unexpectedly or the container is otherwise left running." (about Ryuk cleanup) |
| https://node.testcontainers.org/quickstart/global-setup/ (raw: docs/quickstart/global-setup.md) | One shared container: sequential runs, manage state | "this limits your tests to run sequentially, and you may need to manage the state of the container between tests" |

## Vitest

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://vitest.dev/config/testtimeout | Default test timeout is 5 seconds in Node.js | "**Default:** `5_000` in Node.js" |
| https://vitest.dev/config/hooktimeout | Default hook timeout is 10 seconds in Node.js | "**Default:** `10_000` in Node.js" |

## GitHub Actions

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/actions/tutorials/use-containerized-services/use-docker-service-containers | Service and job containers on GitHub-hosted runners need Ubuntu | "If you are using GitHub-hosted runners, you must use an Ubuntu runner." (said of Docker container actions, job containers and service containers) |

## Author's reasoning (no source cited)

- What to run for real and what to fake (the rule of thumb).
- The table of test types: what each checks and misses (built from Fowler and the site's other guides).
- Gate order (unit, then integration, then broad), the isolation options, and the flakiness causes.
- All "What changes with AI" points.
- Applying the Ubuntu runner advice to Testcontainers (GitHub's page is about service and job containers).

## Labs (pinned commits in data/labs.yaml)

- quality-golden-path @ 076aeb4: `smoke/transfer-api.smoke.ts` lines 6-10 (the server is started by Playwright and called over HTTP). `src/day-ledger.ts` lines 1-2 say the data is kept in memory. No test uses a real database.
- playwright-test-ai-inspector @ b04059d: `tests/api/products-api.spec.ts` calls static JSON served by Vite (`app/public/api/README.md`: "no backend process"). Not used on the page.

## Not used

- WireMock docs: the raw page URL tried returned 404; Fowler's mention of mountebank covers over-the-wire doubles instead.
