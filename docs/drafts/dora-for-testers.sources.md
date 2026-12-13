# Sources for "DORA for testers" and "Prepare for DORA resilience testing"

Every source was fetched on **2026-12-13**. The regulation was read in a real browser (EUR-Lex refuses curl), from `document.body.innerText`, and each quote below was compared word for word. Quotes are short and exact.

## Regulation (EU) 2022/2554 (DORA), https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng

| Article | Claim in the draft | What the source says |
|---|---|---|
| Art. 2(1) | Who it applies to: banks, payment and e-money institutions, investment firms, crypto-asset service providers, insurers and more, and ICT third-party service providers | "(a) credit institutions; (b) payment institutions"; "(d) electronic money institutions"; "(e) investment firms"; "(n) insurance and reinsurance undertakings"; "(u) ICT third-party service providers." |
| Art. 2(2) | Points (a) to (t) are "financial entities" | "entities referred to in paragraph 1, points (a) to (t), shall collectively be referred to as ‘financial entities’." |
| Art. 64 | Applies from 17 January 2025 | "It shall apply from 17 January 2025." |
| Art. 3(17) | Definition of TLPT | "mimics the tactics, techniques and procedures of real-life threat actors"; "controlled, bespoke, intelligence-led (red team) test of the financial entity’s critical live production systems" |
| Art. 25(3) | Microenterprises still run the Article 25(1) tests, in a lighter, risk-based way | "Microenterprises shall perform the tests referred to in paragraph 1 by combining a risk-based approach with a strategic planning of ICT testing" |
| Art. 16(1) | Small and exempted firms follow a simplified framework instead of Articles 5 to 15 | "Articles 5 to 15 of this Regulation shall not apply to small and non-interconnected investment firms, payment institutions exempted pursuant to Directive (EU) 2015/2366"; "electronic money institutions exempted pursuant to Directive 2009/110/EC" |
| Art. 24(1) | A testing programme is required, as part of the ICT risk-management framework, except for microenterprises | "establish, maintain and review a sound and comprehensive digital operational resilience testing programme" |
| Art. 24(3) | Risk-based approach | "shall follow a risk-based approach" |
| Art. 24(4) | Tests by independent parties, internal or external | "tests are undertaken by independent parties, whether internal or external" |
| Art. 24(5) | Findings are prioritised, classified and remedied, and the fix is validated | "prioritise, classify and remedy all issues revealed throughout the performance of the tests" |
| Art. 24(6) | Yearly tests of systems that support critical or important functions | "at least yearly, that appropriate tests are conducted on all ICT systems and applications supporting critical or important functions." |
| Art. 25(1) | The list of tests | "vulnerability assessments and scans, open source analyses, network security assessments, gap analyses, physical security reviews, questionnaires and scanning software solutions, source code reviews where feasible, scenario-based tests, compatibility testing, performance testing, end-to-end testing and penetration testing." |
| Art. 26(1) | TLPT at least every 3 years for identified entities; the authority may change the frequency; Article 16(1) firms and microenterprises are outside it | "shall carry out at least every 3 years advanced testing by means of TLPT"; "request the financial entity to reduce or increase this frequency"; "other than entities referred to in Article 16(1), first subparagraph, and other than microenterprises" |
| Art. 26(2) | TLPT runs on live production systems | "shall be performed on live production systems supporting such functions." |
| Art. 26(8) | Competent authorities pick which entities must do TLPT | "Competent authorities shall identify financial entities that are required to perform TLPT" |
| Art. 26(8) | Internal testers: external testers every three tests | "they shall contract external testers every three tests." |
| Art. 9(4)(e) | ICT change management: every change recorded, tested, assessed, approved, implemented and verified | "all changes to ICT systems are recorded, tested, assessed, approved, implemented and verified in a controlled manner" |
| Art. 11(6)(a) | Business continuity and response and recovery plans tested at least yearly for systems supporting all functions, and after substantive changes to systems behind critical or important functions | "test the ICT business continuity plans and the ICT response and recovery plans"; "in relation to ICT systems supporting all functions at least yearly, as well as in the event of any substantive changes to ICT systems supporting critical or important functions" |
| Art. 19(1) | Major ICT-related incidents are reported to the competent authority | "Financial entities shall report major ICT-related incidents to the relevant competent authority" |
| Art. 30(1), 30(3)(c), 30(3)(d) | A supplier's duties come through its contract with the financial entity; for services supporting critical or important functions the contract includes testing business contingency plans and taking part in TLPT | "The rights and obligations of the financial entity and of the ICT third-party service provider shall be clearly allocated and set out in writing."; "requirements for the ICT third-party service provider to implement and test business contingency plans"; "the obligation of the ICT third-party service provider to participate and fully cooperate in the financial entity’s TLPT" |
| Art. 3(10) | What "major" means | "has a high adverse impact on the network and information systems that support critical or important functions" |

## Lab examples (quality-golden-path at d7390c67de3fb9c4dd8fa84bcc9ab4f130a82bdc)

- `.github/workflows/quality.yml`: stages 0 to 3 (PR checks, fast tests and risks, smoke, end to end), the mutation evidence job, and the single `gate` job.
- `risks.yml`: the risk list, each risk tied to a requirement with a likelihood.
- `.github/CODEOWNERS`: the quality configuration and tests need a code owner's review.
- `.github/rulesets/main.json` line 2: the file is the team version (1 approval, code owner review, the gate required); "The live demo ruleset uses 0 required approvals and no code-owner review"
- Searched the repo for performance or load tests (k6, load, latency, performance): none found.

## Dropped

- Incident reporting deadlines (initial notification, intermediate and final reports). They are set in the supervisors' technical standards, not in the regulation's own text, and I did not open those standards in this session. The pages say only that the deadlines come from those standards.
- The RTS on TLPT (Commission Delegated Regulation (EU) 2025/1190) and TIBER-EU: not opened in this session, so not cited.
