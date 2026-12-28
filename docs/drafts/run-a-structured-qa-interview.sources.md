# Sources for "Run a structured interview and a work-sample task"

Every source was fetched on **2026-12-20** with `curl`, converted to text, and searched for each quote. Quotes are short and exact, except that curly quotation marks and apostrophes may be shown as straight ones, and line breaks inside a quote are removed.

## External sources

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/guide.pdf (US Office of Personnel Management, "Structured Interviews: A Practical Guide", September 2008) | Start from the job (step 1) | "The purpose of a job analysis is to identify the requirements of the job and the competencies necessary to perform them." |
| same | Same questions (step 2) | "All candidates are asked the same questions in the same order." |
| same | Follow-up questions (step 2) | "When probes are necessary, interviewers should use very similar probes for all candidates to ensure candidates are given the same opportunities to excel." |
| same | Three levels (step 3) | "Create at least three proficiency levels, but aim for five to seven levels." |
| same | Notes (step 7) | "Notes should include actual behavioral examples and ratings should be defensible and supported by the notes." |
| same, Appendix D | Score alone, then discuss (step 7) | "In a panel interview, each panel member should individually observe, record, and evaluate the responses of the candidates. After each candidate, panel members should discuss their individual ratings." |
| same, Appendix F | Halo effect (step 7) | "Halo Effect: Allowing ratings of performance in one competency to influence ratings for other competencies." |
| same, table of contents and Section I | Pilot test (limits) | "6. Pilot Test the Interview Questions and Evaluate the Interview Process" |
| https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/structured-interviews/ | Two kinds of question (step 2) | "Situational interview questions ask applicants to describe what they would do or how they would behave in a situation similar to those encountered on the job." "Behavioral description interview questions ask applicants to describe a past behavior demonstrated in a situation relevant to the competency of interest." |
| same | People prefer less structure (limits) | "interviewers and applicants tend to favor less structured formats" |
| https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/work-samples-and-simulations/ | Definition of a work sample (step 4) | "Work sample tests require applicants to perform tasks or work activities that mirror the tasks employees perform on the job." |

The research on what predicts job performance is on the concept page and in `hiring-qa-engineers.sources.md`.

## The lab

From https://github.com/ksycz/quality-golden-path at commit `ebdbc868dedb5e22c8f6030efa0d84f66e0f9bd8`, the commit pinned in `data/labs.yaml`. Read in a local clone at that commit. The page shows two snippets through `LabSnippet`.

| File and lines | What the page uses it for |
|---|---|
| `requirements/daily-transfer-limit.md`, lines 20-26 | The rules REQ-TL-1 to REQ-TL-5, shown as the requirement the candidate gets |
| `requirements/daily-transfer-limit.md`, lines 28-40 | The examples table: the rows "one cent over" and "one cent under", and the half-cent row for the order of checks (in the prose and the planted-mistakes table) |
| `tests/transfer-limit.test.ts`, lines 35-43 | The lab's real test for one cent under the limit, shown as a comparison for the interviewers |
| `src/transfer-limit.ts`, lines 57-100 | Read to check the made-up test file against the real behaviour: `decideTransfer` takes `sentTodayCents` and `amountCents`, returns `status`, `reason` and `remainingTodayCents`, and a rejection returns the remaining amount unchanged |

The arithmetic in the planted-mistakes table: default limit 500,000 cents (REQ-TL-5), 400,000 sent, so 100,000 cents (1,000.00) is left, and a rejected transfer leaves it unchanged (REQ-TL-4).

## Made up, and labelled on the page

- The five competencies in step 1.
- The four example questions and the two follow-ups in step 2.
- The rubric for the flaky-test question in step 3.
- The task text and **the test file in step 4. It is not in the lab.** It was written for this page to contain mistakes 1, 5, 6 and 10 from "Mistakes to look for in AI-written tests", one test that proves nothing, and one missing case.
- The task rubric, the strong answer and the weak answer in step 6.

No real company's interview questions are used.

## Author's choice

- **AI assistants during the task (step 5).** The page chooses: allowed for the 45 minutes with disclosure, and the conversation without. It is labelled as the author's choice. The case for the other choice is given, with a middle way (the same assistant for everyone, or none).

## Author's advice

Not from a source, and marked on the page:

- an hour of job analysis with the people who do the job, and at most five competencies;
- changing a question when interviewers can't agree on a strong answer;
- keeping the task to an hour inside the interview;
- setting the bar before meeting anyone;
- comparing notes where scores differ by two points;
- what to do when the scores and the feeling disagree;
- the six-month check in step 9;
- the lists under "Check it works, and its limits" and "Pitfalls", except the lines with a source number.

## Legal note

The page says twice that it is not legal advice and that employment and anti-discrimination law differs by country. It sends the reader to HR or legal for questions, tasks, rubrics, notes and how long to keep them. No law is cited.

## Not verified

- **The task, the questions and the rubrics were not tried on real candidates**, or on colleagues. Whether they are too easy, too hard or unfair to some group is unknown. The page says so in "Before you start", in step 4 and under limits.
- **The made-up test file was not run.** That its second test would fail against the lab's real code follows from reading `src/transfer-limit.ts`. Its imports and call shape match the real file by reading.
- **Whether an AI assistant finds the planted mistakes.** Not tried. The page lists it as a risk in the case for the other choice.
- **Whether this process predicts performance in QA roles.** Nothing was measured.
- **Rules on keeping interview notes** in any country were not looked up.
