# Sources for "Reviewing AI-written tests: three questions for the team"

Every source was fetched on **2026-12-18**. Web pages were fetched with `curl`, converted to text, and searched for each quote. The two PDFs (the ISTQB syllabus and the authors' copy of the ICSE paper) were downloaded and their text extracted with macOS PDFKit. Quotes are short and exact, except that curly quotation marks and apostrophes may be shown as straight ones, and line breaks inside a quote from a PDF are removed.

The opening story and every number in the examples are made up, and the page says so. No lab data is used on this page; its how-to uses the lab.

## Code review

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://google.github.io/eng-practices/review/reviewer/looking-for.html | A person has to check the tests | "Tests do not test themselves, and we rarely write tests for our tests—a human must ensure that tests are valid." |
| same | Question 2 | "Will the tests actually fail when the code is broken?" |
| https://google.github.io/eng-practices/review/developer/small-cls.html | Small changes get a better review | "Reviewed more thoroughly. With large changes, reviewers and authors tend to get frustrated by large volumes of detailed commentary shifting back and forth" |
| same | 100 and 1,000 lines | "100 lines is usually a reasonable size for a CL, and 1000 lines is usually too large, but it's up to the judgment of your reviewer." |
| https://dora.dev/capabilities/working-in-small-batches/ | Review effort for AI-written code | "the cognitive load required to review a small chunk of machine-generated code may be higher per line than reviewing human-written code" |

## Research

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://repository.tudelft.nl/file/File_37dca5b5-0b43-4895-ba67-af850cd0fe7e (authors' copy of https://doi.org/10.1145/3180155.3180192) | Size of the study; open-source projects | "analyze more than 300,000 code reviews, and interviewed 12 developers"; the projects are "open source projects (Eclipse, OpenStack and Qt)" |
| same | Tests get less attention | "Finding 1. Test files are almost 2 times less likely to be discussed during code review when reviewed together with production files." The same finding adds: "Yet, the difference is small in terms of the number and length of the comments, and the number of reviewers involved." |
| same | Some reviewers start with the tests | "Finding 3. [...] Reviewers who start inspecting tests use them to determine what the production code should do and whether it does only that." |
| same | Time and management | "Finding 7. Developers have a limited amount of time to spend on reviewing and are driven by management policies to review production code instead of test code which is considered less important." |
| https://arxiv.org/abs/2412.14137 (abstract) | Generated tests that pass on buggy code | "Using real human-written buggy code as input, we evaluate these tools, showing how LLM-generated tests can fail to detect bugs and, more alarmingly, how their design can worsen the situation by validating bugs in the generated test suite and rejecting bug-revealing tests." |
| https://arxiv.org/abs/2410.10628 (abstract) | Overlap with tests people wrote | "Comparisons reveal overlaps with human-written tests" |

The page reports both sentences of Finding 1.

Only the abstracts of the two arXiv papers were read, not the full papers. The first paper studies specific tools (the abstract names Codium CoverAgent and CoverUp). The page says "tools that generate tests with large language models" and does not claim it holds for every tool or for coding agents in general.

## ISTQB

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf, section 1.4.4 | Traceability | "Traceability of test cases to requirements can verify that the requirements are covered by test cases." |
| same, section 1.5.3 | Independence helps | "A certain degree of independence makes the tester more effective at finding defects due to differences between the author's and the tester's cognitive biases" |
| same | Levels of independence | "Work products can be tested by their author (no independence), by the author's peers from the same team (some independence), by testers from outside the author's team but within the organization (high independence), or by testers from outside the organization (very high independence)." |
| same | A drawback | "Developers may lose a sense of responsibility for quality." |

The syllabus talks about independence of testing between people. Applying it to coding agents is the author's reasoning, and the page says so.

## Author's reasoning and illustrations

Not quoted from a source, and marked that way on the page:

- the opening story;
- the three questions as a summary, and the table that says who can answer each;
- the description of a test oracle (a standard testing term; no source is quoted for the wording);
- "no tool we know of answers this question";
- the limit of mutation testing for copied expected values (shown with a worked example on the page Review agent-written unit tests);
- the four cases of independence for agents;
- reading the requirement and the tests before the code;
- the three things a lead can do about review time;
- the table of what a tool can tell and what a person has to judge;
- every point under "What changes with AI" except the overlap with tests people wrote;
- the pitfalls.

## Not verified

- **How often reviewers skip AI-written tests.** The 2018 study is about tests in general, before coding agents. No study of review of agent-written tests was found and read for this draft.
- **Whether a second agent shares the first one's blind spots.** This is reasoning, not a measured result.
- **The full text of the two arXiv papers.** Only the abstracts were read.
- Nothing was built or run locally. Node is not installed on the machine this was written on.
