# Sources for "API testing" and "Write API tests"

Every source was fetched on **2026-12-12**. Each quote below was checked word for word against the page text: the page was fetched with `curl`, tags stripped and whitespace collapsed, and the quote searched for as an exact string. Quotes are short and exact.

## Playwright

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://playwright.dev/docs/api-testing | API tests run without a browser page | "send requests to the server directly from Node.js without loading a page" |
| same | One use is testing your server API | "Test your server API." |
| same | The `request` fixture uses `baseURL` and `extraHTTPHeaders` from the config | "Playwright Test comes with the built-in request fixture that respects configuration options like baseURL or extraHTTPHeaders" |
| same | Create data before and delete it after the tests | "Use beforeAll and afterAll hooks for that." |
| same | `newContext()` creates a request context | "Behind the scenes, request fixture will actually call apiRequest.newContext() ." |
| https://playwright.dev/docs/api/class-apirequestcontext | What APIRequestContext is for | "You can use it to trigger API endpoints, configure micro-services, prepare environment or the service to your e2e test." |
| same | `dispose()` frees the context | "This method discards all its resources" |
| https://playwright.dev/docs/best-practices | Tests must not depend on each other | "Each test should be completely isolated from another test and should run independently" |

## Test pyramid

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://martinfowler.com/articles/practical-test-pyramid.html (Ham Vocke) | End-to-end tests are flaky | "They are notoriously flaky and often fail for unexpected and unforeseeable reasons." |
| same | Many unit tests, few high-level tests | "Write lots of small and fast unit tests"; "very few high-level tests that test your application from end to end" |

## HTTP standards

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://www.rfc-editor.org/rfc/rfc9110 (text read from https://www.rfc-editor.org/rfc/rfc9110.txt) | Meaning of 400 | "status code indicates that the server cannot or will not process the request due to something that is perceived to be a client error" |
| same | Meaning of 401 | "The 401 (Unauthorized) status code indicates that the request has not been applied because it lacks valid authentication credentials for the target resource." |
| same | Meaning of 403 | "The 403 (Forbidden) status code indicates that the server understood the request but refuses to fulfill it." |
| same | Idempotent methods | "Of the request methods defined by this specification, PUT, DELETE, and safe request methods are idempotent." |
| https://www.rfc-editor.org/rfc/rfc9457 (text read from the .txt) | A standard format for errors | "This document defines a \"problem detail\" to carry machine-readable details of errors in HTTP response content" |

## OpenAPI and schema validation

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://spec.openapis.org/oas/v3.1.0.html | What OpenAPI is | "defines a standard, programming language-agnostic interface description for HTTP APIs" |
| same | OpenAPI 3.1 schemas are JSON Schema 2020-12 | "This object is a superset of the JSON Schema Specification Draft 2020-12" |
| https://ajv.js.org/ | Ajv validates JSON Schema 2020-12 | "Out of the box, Ajv supports JSON Schema (drafts 04, 06, 07, 2019-09 and 2020-12)" |
| https://ajv.js.org/json-schema.html | 2020-12 needs the `Ajv2020` class | "To use draft-2020-12 schemas you need to import a different Ajv class" |
| https://rest-assured.io/ | REST Assured, a common Java tool | "Test REST services in Java the way you would describe them." |

## OWASP API Security Top 10 (2023)

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://owasp.org/API-Security/editions/2023/en/0x11-t10/ | BOLA is number one | "API1:2023 - Broken Object Level Authorization" |
| same | Check authorisation wherever an ID comes from the user | "Object level authorization checks should be considered in every function that accesses a data source using an ID from the user." |
| same | Broken authentication is API2 | "API2:2023 - Broken Authentication" |
| same | API3 covers fields a user shouldn't see or set | "the lack of or improper authorization validation at the object property level" (the item "combines API3:2019 Excessive Data Exposure and API6:2019 - Mass Assignment") |
| same | Function level authorisation is API5 | "API5:2023 - Broken Function Level Authorization" |
| https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/ | Write tests for the authorisation mechanism | "Write tests to evaluate the vulnerability of the authorization mechanism." |
| https://owasp.org/API-Security/editions/2023/en/0xa5-broken-function-level-authorization/ | Deny by default | "The enforcement mechanism(s) should deny all access by default" |

## Contract testing

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.pact.io/getting_started/what_is_pact_good_for | Contract tests don't test the provider's business logic | "Functional testing of the provider - that is what the provider's own tests should do." |
| same | Not for public APIs | "Testing APIs where the consumers cannot be individually identified (eg. public APIs)." |

## Labs (pinned commits in data/labs.yaml)

| Lab file | Used for |
|---|---|
| quality-golden-path `tests/transfer-api.test.ts` (076aeb4) lines 42-54 | Negative cases, one row per broken input, each with its own 400 |
| quality-golden-path `smoke/transfer-api.smoke.ts` (076aeb4) lines 18-22, 24-32 | HTTP requests with the `request` fixture; boundary one cent over; a raw-bytes broken body |
| playwright-test-ai-inspector `tests/api/products-api.spec.ts` (b04059d) lines 94-105 | Unknown API path answers JSON 404, not SPA HTML |
| playwright-test-ai-inspector `package.json` (b04059d) | `test:api` runs `--grep @api`; 7 tests in the file |
