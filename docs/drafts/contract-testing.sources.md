# Sources for "Contract testing" and "Set up contract tests"

Every source was fetched on **2026-12-12**. Each claim below was checked against the page text (a fetch with the quote compared, or the raw Markdown from GitHub read with curl plus a text search). Quotes are short and exact.

## What a contract test is

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.pact.io/ | Definition: test an integration point by checking each side alone | "Contract testing is a technique for testing an integration point by checking each application in isolation" |
| same | Consumer and provider | "a contract is between a consumer (for example, a client that wants to receive some data) and a provider" |
| same | Integration tests are the expensive alternative; no need to deploy everything | "the only way to ensure that applications will work correctly together is by using expensive and brittle integration tests"; "without having to deploy the world first" |
| https://martinfowler.com/bliki/ContractTest.html (Martin Fowler, 12 January 2011) | Contract tests check that the test double still behaves like the real service; they check format, not exact values | Contract tests check that calls against test doubles "return the same results as a call to the external service would" |
| same | A failing contract test needn't break the build like a normal failure | "A failure in a contract test shouldn't necessarily break the build in the same way that a normal test failure would." |

## Consumer-driven versus provider contracts

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://martinfowler.com/articles/consumerDrivenContracts.html (Ian Robinson, 12 June 2006) | A provider contract describes everything the provider offers | A provider contract "expresses a service provider's business function capabilities" |
| same | Consumer-driven: the contract comes from what consumers need | "provider contracts emerge to meet consumer expectations and demands" |
| same | Postel's law, as quoted in the article | "an implementation must be conservative in its sending behaviour and liberal in its receiving behaviour" |
| https://raw.githubusercontent.com/pact-foundation/pact-js/master/docs/consumer.md (rendered at https://docs.pact.io/implementation_guides/javascript/docs/consumer) | Pact is consumer-driven: the consumer writes a test of what it needs | "the API `Consumer` writes a test to set out its assumptions and needs of its API `Provider`(s)" |
| same | The five steps: mock, contract file, publish, replay against provider, stub provider dependencies | "Pact writes the interactions into a contract file (as a JSON document)"; "Pact retrieves the contracts and replays the requests against a locally running provider" |
| https://docs.pact.io/consumer | Only what the consumer uses; loose matchers | "Only include data and operations used by the consumer"; "Your Pact tests should be as loose as they possibly can be," |
| https://docs.pact.io/getting_started/what_is_pact_good_for | Not for public APIs with unknown consumers | "Testing APIs where the consumers cannot be individually identified (eg. public APIs)." |
| same | Not for functional testing of the provider | Functional testing is "what the provider's own tests should do." |

## Pact JS: the example code

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://raw.githubusercontent.com/pact-foundation/pact-js/master/docs/consumer.md | Package and V4 interface | `import { Pact, Matchers, SpecificationVersion } from '@pact-foundation/pact';`; "`PactV4` aliased as `Pact` is the latest version of this library" |
| same | Builder: `addInteraction().given().uponReceiving().withRequest().willRespondWith().executeTest()`; `dir: path.resolve(process.cwd(), 'pacts')`; `eachLike` from `Matchers` | Example section, lines 105 to 165 of the file |
| same | `executeTest` writes the pact file when the test passes | "If successful, the pact file is updated." |
| same | Publish with `pact-broker publish` from `@pact-foundation/pact-cli`; token in `PACT_BROKER_TOKEN` | "You'll need to install [`@pact-foundation/pact-cli`]"; "use the environment variable `PACT_BROKER_TOKEN`" |
| same | PactFlow offers a hosted broker | "sign-up for a [free hosted Pact Broker](https://pactflow.io) with our friends at PactFlow" |
| https://raw.githubusercontent.com/pact-foundation/pact-js/master/docs/provider.md (rendered at https://docs.pact.io/implementation_guides/javascript/docs/provider) | `Verifier`, `providerBaseUrl`, `pactUrls`, `stateHandlers`, `publishVerificationResult` only in CI, `providerVersion` as the git SHA | "The provider interface is: `Verifier`."; "Publish verification result to Broker (_NOTE_: you should only enable this during CI builds)"; "recommended to be the git sha" |
| same | Without state handlers, provider states are ignored | "If this option is not configured, the `Verifier` will ignore the provider states defined in the pact and log a warning." |

## Can I deploy?

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.pact.io/pact_broker/can_i_deploy | What `can-i-deploy` checks | a version is checked as "compatible with the versions of the other apps that already exist in that environment" |
| same | Command | `pact-broker can-i-deploy --pacticipant Foo --version 23 --to-environment production` |
| same | Record each deployment | `pact-broker record-deployment --pacticipant Bar --version 56 --environment production`; "recording the deployments allows the Pact Broker to know which version of each application is in each environment" |

## Schema diffs

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://github.com/oasdiff/oasdiff | What oasdiff is | "Command-line tool to compare and detect breaking changes in OpenAPI specs." |
| https://raw.githubusercontent.com/oasdiff/oasdiff-action/main/README.md (rendered at https://github.com/oasdiff/oasdiff-action) | Workflow: `oasdiff/oasdiff-action/breaking@v0` with `base`, `revision`, `fail-on`; fetch the base branch first | Quick start YAML: `uses: oasdiff/oasdiff-action/breaking@v0`, `base: 'origin/${{ github.base_ref }}:openapi.yaml'`, `revision: 'HEAD:openapi.yaml'`, `fail-on: WARN` |
| same | `fail-on` levels | "Fail the job when a change is at or above this severity: `ERR` or `WARN`" ; "Empty never fails." |
| same | `@v0` moves with releases; pin a tag to control upgrades | "pin to a specific release tag from the [Releases page]" |

## Dropped

- PactFlow bi-directional contract testing docs (https://docs.pactflow.io/docs/bi-directional-contract-testing): returned 404 on 2026-12-12, so the draft doesn't describe bi-directional testing.

## The owner's repos (pinned)

| Repo and commit | Path and lines | Used for |
|---|---|---|
| quality-golden-path @ 076aeb4c8312cdb9a77cb32f926ee0dd0aa09b0c | ROADMAP.md line 71 | "**Contract tests.** Need a second service to agree a contract with." |
| same | README.md line 129 | Contract tests are "Described in the strategy, not built here" |
