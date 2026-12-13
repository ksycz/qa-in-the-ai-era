# Sources for "AI challenges in testing"

Every source was fetched on **2026-12-13** (the page's `reviewed` date is 2026-12-12, as the brief asks). Each claim below was checked against the page text (curl, then the HTML stripped to text and searched, or for the NIST PDF, the text extracted with PDFKit and searched). Quotes are short and exact. PDF ligatures ("ﬀ") are written as plain "ff".

## OWASP Top 10 for LLM Applications 2026

All 2025 citations were replaced with their 2026 items. Every 2025 item the page used has a 2026 equivalent, so no 2025 item is kept.

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://genai.owasp.org/top-10-for-llm-applications-2026/ | The 2026 list; prompt injection is first (LLM01:2026) | Lists "LLM01:2026 Prompt Injection" through "LLM10:2026 Improper Output Handling", with "LLM03:2026 Excessive Agency", "LLM04:2026 Supply Chain", "LLM06:2026 Unbounded Consumption" and "LLM07:2026 Misinformation" |
| https://genai.owasp.org/llm2026/llm012026-prompt-injection/ | Prompt injection: text in a file, issue or web page changes what an agent does | "A prompt-injection vulnerability occurs when input to a large language model (LLM), whether direct user input, retrieved content, tool output, image, audio, or video content, intermediate reasoning, or persistent memory, alters the model’s behavior in ways the application developer did not intend." |
| https://genai.owasp.org/llm2026/llm022026-sensitive-information-disclosure/ | OWASP counts "tool-call arguments" and logs as places where data leaks | "tool-call arguments, reasoning traces, retrieved chunks, multimodal output, logs, telemetry, embeddings, and observable inference properties (timing, token length, log-probabilities, confidence, cache-hit behavior) are all disclosure surfaces." |
| https://genai.owasp.org/llm2026/llm032026-excessive-agency/ | Excessive agency: "damaging actions" when output is wrong | "Excessive Agency is the vulnerability that enables damaging actions to be performed in response to unexpected, ambiguous or manipulated outputs from an LLM, regardless of what is causing the LLM to malfunction." |
| https://genai.owasp.org/llm2026/llm042026-supply-chain/ | Made-up packages under supply chain | "LLM coding assistants add a new variant: they hallucinate plausible but nonexistent package names at scale (Spracklen et al., 2025), which attackers register in advance (“slopsquatting”) so that unverified AI-suggested dependencies resolve to malicious code." |
| https://genai.owasp.org/llm2026/llm062026-unbounded-consumption/ | Unbounded consumption includes cost | "enabling attackers to disrupt service availability, inflict unsustainable financial costs, or steal intellectual property through model cloning" |
| https://genai.owasp.org/llm2026/llm072026-misinformation/ | "non-existent (hallucinated) packages" under misinformation | "The model produces incorrect code recommendations or references non-existent (hallucinated) packages" |

## OWASP Top 10 for Agentic Applications 2026

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://genai.owasp.org/top-10-for-agentic-applications-2026/ | The agentic list exists, ASI01 to ASI10 | Lists "ASI02: Tool Misuse and Exploitation", "ASI03: Identity and Privilege Abuse", "ASI04: Agentic Supply Chain Vulnerabilities", "ASI09: Human-Agent Trust Exploitation" among ten items |
| https://genai.owasp.org/agentic-applications-2026/asi02-tool-misuse-and-exploitation/ | Tool misuse, such as passing model output to a shell | "Unvalidated input forwarding: Agent passes untrusted model output to a shell" |
| https://genai.owasp.org/agentic-applications-2026/asi03-identity-and-privilege-abuse/ | Agents that reuse credentials to gain more access | "Agent-to-agent trust or inherited credentials can be exploited to escalate access, hijack privileges, or execute unauthorized actions." |
| https://genai.owasp.org/agentic-applications-2026/asi04-agentic-supply-chain-vulnerabilities/ | The agent's own tools and plug-ins as a supply chain | "Agentic Supply Chain Vulnerabilities arise when agents, tools, and related artefacts they work with are provided by third parties and may be malicious, compromised, or tampered with in transit." Mitigation: "scan for typosquats (PyPI, npm, LangChain, LlamaIndex)" |
| https://genai.owasp.org/agentic-applications-2026/asi09-human-agent-trust-exploitation/ | "approving actions without independent validation" | "In agentic systems, this risk is amplified when humans over-rely on autonomous recommendations or unverifiable rationales, approving actions without independent validation." |

Not used, because they don't match a row on the page without stretching: ASI01 Agent Goal Hijack (close to prompt injection, which is "not covered yet"), ASI05 Unexpected Code Execution, ASI06 Memory & Context Poisoning, ASI07 Insecure Inter-Agent Communication, ASI08 Cascading Failures, ASI10 Rogue Agents.

## NIST AI 600-1, Generative AI Profile (July 2024)

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence | NIST AI 600-1 is a profile of the AI RMF for generative AI | "This document is a cross-sectoral profile of and companion resource for the AI Risk Management Framework (AI RMF 1.0) for Generative AI" |
| https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf | It lists risks "novel to or exacerbated by the use of GAI" | "This document defines risks that are novel to or exacerbated by the use of GAI." |
| same | Automation bias | "This phenomenon is an example of automation bias, or excessive deference to automated systems." Also, under Human-AI Configuration: "automation bias, over-reliance" |
| same | Provenance data tracking tells "the origin and history of content" | "Provenance data tracking and synthetic content detection mechanisms provide information about the origin and history of content to assist in GAI risk management efforts." |
| same | (background, not quoted on the page) Confabulation and data privacy as named risks | "Confabulation: The production of confidently stated but erroneous or false content"; "Data Privacy: Impacts due to leakage and unauthorized use, disclosure, or de-anonymization of" |

## Dropped

- All OWASP 2025 item pages (LLM01, LLM02, LLM06, LLM09, LLM10:2025, and the archive list page): replaced by the 2026 items above.
- OWASP LLM04:2026 Supply Chain was cited after all, because the 2026 Misinformation page points to it for registered hallucinated names.
- NIST "Information Security" risk: the extracted text ran into a footnote, so the wording could not be checked cleanly. Not cited.
- No vendor docs were needed: the page makes no product claims of its own; it links to the site's pages, which carry their own sources.

## Internal links

Every row links to a published guide in `src/content/guides` (checked: `status: published`). Facts in the "What goes wrong" column are short restatements of those pages' own tl;drs, which cite their own sources.
