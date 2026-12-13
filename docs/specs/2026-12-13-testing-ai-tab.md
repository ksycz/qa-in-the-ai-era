# Testing AI tab: plan

*Date: 2026-12-13 · Status: approved by the owner on 2026-12-13*

Marks: **[decided]** = the owner's decision, from the site design (2026-12-11) or on 2026-12-13. **[suggested]** = a proposal the owner can still change.

## Why

The rest of the site is about quality when AI writes the code. Teams also ship features that *are* AI: a chatbot, a summary, an agent that takes actions. Those need different testing. The answer can change from run to run, there is often no single right answer to compare with, the model behind it changes under you, and each test run costs money and time. The site design put this in phase 2 as "Testing AI agents": evals, LLM-as-judge, testing tool calls, red teaming, and regression between model versions **[decided]**. Its content plan names the section "Testing AI Systems", with full pages on evals, code checks first and an LLM judge only where code can't decide, fake models that test the tests, hallucination, prompt injection, latency and cost as metrics, and API errors not being failures **[decided]**. The ROADMAP has it under "Later" as the Testing AI tab, starting with evals, LLM-as-judge, hallucination, prompt injection and prompt testing, with the prompt-testing lab **[decided]**.

**Who it's for:** testers and QA leads asked to test an LLM feature or an agent for the first time. They know testing well, and know little about models.

**Boundary with the rest of the site:**
- *AI challenges in testing* (ai-assisted) stays where it is. It is about coding agents that write the code. This tab is about the product's own model.
- Prompt injection and the OWASP lists appear in both. The ai-assisted pages ask "can an agent working in my repo be tricked?". This tab asks "can my product's model be tricked by its users or its data?". Each side links to the other and doesn't repeat it.
- The Testing Agents section (`agents`) plans *Building a QA agent* and *Measuring an agent* with qa-agent-mini; neither is written yet. How to evaluate an agent is explained once, on this tab (page 7). *Measuring an agent* becomes a short page that links to it **[decided]**.

## How the tab works

The tab is built the same way as Audits and SRE for QA, so it needs no new kind of page:

- **A new section `testing-ai`** in `SECTIONS` (`src/content/schemas.ts`), labelled "Testing AI" **[decided: the name]**.
- **A menu item "Testing AI"** at `/testing-ai`, after SRE for QA and before Audits **[decided]**.
- **A landing page** at `/testing-ai`, a map of areas and topics in `src/lib/testing-ai.ts`, like `audits.ts`. A topic links to its guide once the guide is built; until then it shows as planned.
  - The landing page also links the "Testing AI systems" news category and the radar's `evals` area. Both already exist.
- **Pages** are guides in `src/content/guides/`, with `section: testing-ai`. Each is a concept page and a how-to, and goes in as `status: draft`, like every new page.

## Areas and pages

Each line is a concept page and its how-to, unless it says otherwise. The labs named are the examples; theory comes from outside sources (see "Sources to check").

### 1. Foundations
1. **Testing AI features: what is different.** Covers:
   - no fixed expected output, the same input giving different answers, and the model changing under you;
   - cost and latency as quality attributes;
   - a risk list to start from, using the OWASP Top 10 for LLM Applications and NIST AI 600-1.

   *How-to:* start a test plan for an LLM feature. Lab: prompt-testing (the test-report assistant).
2. **Evals.** Covers:
   - a dataset of cases, graders, pass rates over repeated runs, and a baseline;
   - why 100% everywhere means the dataset is too easy.

   *How-to:* write a first eval suite with promptfoo. Labs: prompt-testing suite 2. As a small example, the golden path's `writing-tests` skill evaluation (three scenarios, run with and without the skill).
3. **Graders: code checks first, an AI judge only where code can't decide.** Covers:
   - regex, JSON schema and exact-value checks, including output that must keep its format under unusual input;
   - LLM-as-judge and its biases, such as a judge that grades its own vendor;
   - checking a judge against human labels.

   *How-to:* calibrate an LLM judge. Lab: prompt-testing findings 2.
4. **Testing the tests.** Covers:
   - fake models, always right and always wrong, which prove every check can fail;
   - running that self-test in CI for free, with no API key.

   *How-to:* add a self-test with fake models. Lab: prompt-testing (the self-test, and the `defaultTests` typo finding).

### 2. How AI features fail
5. **Hallucination and grounding.** Covers:
   - answers not supported by the given data;
   - traps: a false premise, a decoy, a fact buried in the data, a wrong summary.

   *How-to:* write grounding test cases. Lab: prompt-testing suite 2 traps.
6. **Prompt injection in your product.** Covers:
   - direct and indirect injection: instructions hidden in the data the model reads;
   - what a guardrail in the prompt does and doesn't do.

   *How-to:* add injection cases to an eval. Lab: prompt-testing (injection in a test title, and the guardrail removal experiment).

### 3. Testing agents
7. **Testing an agent.** Covers:
   - tool calls and their order, and limits enforced in code, not asked for in the prompt;
   - traces as test evidence;
   - scoring against planted bugs: found, false alarms, steps, tokens, cost.

   *How-to:* evaluate an agent against planted bugs. Lab: qa-agent-mini (its eval and traces). Theory: OWASP Top 10 for Agentic Applications.
   - safety limits as tests: a host allowlist, step and token budgets, and loop detection, each with a test that proves it stops the agent (qa-agent-mini limits table).

   This page holds the agent eval for the whole site. *Measuring an agent* in the Testing Agents section links here instead of repeating it **[decided]**.

### 4. Over time and in production
8. **Model and prompt changes as regressions.** Covers:
    - pinning model versions, and re-running the eval on every prompt or model change;
    - retired models, and why an API error (404, 503) is not a failed answer.

    *How-to:* an eval gate for prompt changes. Lab: prompt-testing (findings 3, and the two CI workflows).
9. **Cost, latency and quality SLIs for AI features.** A single concept page with no how-to: the how-to is the SLO how-to in SRE for QA. Covers:
    - latency limits as test checks;
    - token cost per case;
    - sampling production answers for quality.

    Links to the SLO pages in SRE for QA. Labs: prompt-testing latency results, qa-agent-mini cost per run.
10. **Red teaming.** Covers:
    - planned attacks beyond the eval set, and who does them.

    A concept page and a how-to, after the pages above.

### 5. Rules and standards
11. **What the rules ask of AI testing.** A single concept page that points to the Audits tab:
    - the EU AI Act's testing duties for high-risk systems;
    - ISO/IEC 42001;
    - the NIST AI Risk Management Framework.

    The standard pages themselves stay on the Audits tab **[decided: Audits tab plan]**.

## Build order

The tab goes at the end of "Next" on the ROADMAP, after the topics already there **[decided]**. Within the tab **[suggested]**:

1. **The tab shell, its landing map with every topic listed as planned, and page 1.** Readers see the whole map from day one.
2. **Evals and Graders (pages 2 and 3).** These are the core; everything else builds on them.
3. **Testing the tests, then hallucination and prompt injection (pages 4 to 6).**
4. **Testing an agent (page 7),** with qa-agent-mini.
5. **Model changes, and cost and latency (pages 8 and 9).**
6. **Then red teaming and the rules (pages 10 and 11).**

Each batch follows the usual rules:
- writers in their own clones, and pages in as drafts;
- sources verified with exact quotes in `docs/drafts/<slug>.sources.md`;
- one PR per batch, published only when the owner asks.

## Sources to check

These are candidates only; each must be opened and quoted on the day a page uses it. Official docs, standards and release notes only, as on the rest of the site:
- **Evals:**
  - Anthropic docs: defining success criteria, building evaluations, reducing hallucinations, and mitigating jailbreaks and prompt injection;
  - OpenAI's evals and graders guides;
  - Google Cloud's evaluation service docs for generative AI;
  - the promptfoo docs.
- **Risks:** OWASP Top 10 for LLM Applications 2026, OWASP Top 10 for Agentic Applications 2026, and NIST AI 600-1 (Generative AI Profile).
- **Rules:** the EU AI Act text on EUR-Lex, the ISO/IEC 42001 page on iso.org, and the NIST AI Risk Management Framework.
- **Agents:** the official docs of the framework the lab uses (LangGraph), and Anthropic's docs on tool use.

## Labs

| Lab | Pages |
|---|---|
| prompt-testing | 1 to 6, 8, 9 |
| qa-agent-mini | 7, 9 |
| quality-golden-path (`evals/writing-tests/`) | 2, as a small example |

The writer of each page checks the lab at its pinned commit. If a page needs something a lab doesn't show yet, the writer raises it as a question for the owner. Changes to a lab are the owner's decision, in that lab's own PR. Changes that may come up:
- a multi-turn case;
- a model-version comparison;
- judge agreement with human labels.

## Left out on purpose [decided]

- **Training and fine-tuning models, and data science metrics** (precision and recall on a trained classifier). The tab is about testing features built on top of models.
- **Image, audio and video models.** Text first.
- **Benchmarks of models against each other.** The tab is about testing your own feature, not ranking models.
