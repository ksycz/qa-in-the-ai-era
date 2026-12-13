# Sources for "AI challenges in testing"

Every source was fetched on **2026-12-13** (the page's `reviewed` date is 2026-12-12, as the brief asks). Each claim below was checked against the page text (curl, then the HTML stripped to text and searched, or for the NIST PDF, the text extracted with PDFKit and searched). Quotes are short and exact. PDF ligatures ("ﬀ") are written as plain "ff".

## OWASP Top 10 for LLM Applications (2025)

The OWASP site navigation also lists an "LLM Top 10 for 2026". The page cites the 2025 items, whose pages are the stable LLMxx:2025 URLs below.

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://genai.owasp.org/llm-top-10/ | The 2025 list and its ten items, prompt injection first (LLM01) | Lists "LLM01:2025 Prompt Injection" through "LLM10:2025 Unbounded Consumption" |
| https://genai.owasp.org/llmrisk/llm01-prompt-injection/ | Prompt injection: text in a file or web page changes what the model does | "Indirect prompt injections occur when an LLM accepts input from external sources, such as websites or files." |
| https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/ | (background only, not cited on the page) Secrets and personal data are sensitive information | "This includes personal identifiable information (PII), financial details, health records, confidential business data, security credentials, and legal documents." |
| https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ | Excessive agency: "damaging actions" from wrong output | "Excessive Agency is the vulnerability that enables damaging actions to be performed in response to unexpected, ambiguous or manipulated outputs from an LLM" |
| https://genai.owasp.org/llmrisk/llm092025-misinformation/ | Made-up packages listed under misinformation: "insecure or non-existent code libraries" | "The model suggests insecure or non-existent code libraries, which can introduce vulnerabilities when integrated into software systems" |
| same | People accept output that looks finished | "Overreliance occurs when users place excessive trust in LLM-generated content, failing to verify its accuracy." |
| https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/ | Unbounded consumption includes cost | "attackers exploit the cost-per-use model of cloud-based AI services, leading to unsustainable financial burdens on the provider" |

## NIST AI 600-1, Generative AI Profile (July 2024)

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence | NIST AI 600-1 is a profile of the AI RMF for generative AI | "This document is a cross-sectoral profile of and companion resource for the AI Risk Management Framework (AI RMF 1.0) for Generative AI" |
| https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf | It lists risks "novel to or exacerbated by the use of GAI" | "This document defines risks that are novel to or exacerbated by the use of GAI." |
| same | Automation bias | "This phenomenon is an example of automation bias, or excessive deference to automated systems." Also, under Human-AI Configuration: "automation bias, over-reliance" |
| same | Provenance data tracking tells "the origin and history of content" | "Provenance data tracking and synthetic content detection mechanisms provide information about the origin and history of content to assist in GAI risk management efforts." |
| same | (background, not quoted on the page) Confabulation and data privacy as named risks | "Confabulation: The production of confidently stated but erroneous or false content"; "Data Privacy: Impacts due to leakage and unauthorized use, disclosure, or de-anonymization of" |

## Dropped

- OWASP LLM03:2025 Supply Chain: fetched, but the page's made-up packages point is better supported by LLM09, which names it directly. Not cited.
- NIST "Information Security" risk: the extracted text ran into a footnote, so the wording could not be checked cleanly. Not cited.
- No vendor docs were needed: the page makes no product claims of its own; it links to the site's pages, which carry their own sources.

## Internal links

Every row links to a published guide in `src/content/guides` (checked: `status: published`). Facts in the "What goes wrong" column are short restatements of those pages' own tl;drs, which cite their own sources.
