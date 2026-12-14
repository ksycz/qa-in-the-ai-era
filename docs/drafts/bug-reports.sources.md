# Sources for "Bug reports" and "Write a bug report"

Every source was fetched on **2026-12-14**. The ISTQB PDFs were downloaded from istqb.org and read as text (PDFKit); quotes join the PDF's line breaks and are otherwise exact. GitHub Docs pages were read as Markdown through `https://docs.github.com/api/article/body?pathname=<path>`. Syllabus versions are checked in `test-analysis.sources.md`: CTFL v4.0.1, CTAL-TA v4.0, CT-GenAI v1.1 are current.

## ISTQB

| Source | Claim in the draft | What the source says |
|---|---|---|
| CTFL v4.0.1, 5.5 (p. 56) | A reported anomaly may be a defect or something else | "the reported anomalies may turn out to be real defects or something else (e.g., false–positive result, change request)" |
| same | The workflow: log, analyse and classify, decide, close; all stakeholders follow it | "The workflow typically comprises activities to log the reported anomalies, analyze and classify them, decide on a suitable response such as to fix or keep it as it is and finally to close the defect report. The process must be followed by all involved stakeholders." |
| same | Three objectives (paraphrased on the page) | "Provide those responsible for handling and resolving reported defects with sufficient information to resolve the issue" / "Provide a means of tracking the quality of the work product" / "Provide ideas for improvement of the development and test process" |
| CTFL v4.0.1, 5.5 (pp. 56-57) | Typical contents (paraphrased and grouped on the page) | "Unique identifier"; "Title with a short summary of the anomaly being reported"; "Date when the anomaly was observed, issuing organization, and author, including their role"; "Identification of the test object and test environment"; "Context of the defect (e.g., test case being run, test activity being performed, SDLC phase, and other relevant information such as the test technique, checklist or test data being used)"; "Description of the failure to enable reproduction and resolution including the test steps that detected the anomaly, and any relevant test logs, database dumps, screenshots, or recordings"; "Expected results and actual results"; "Severity of the defect (degree of impact) on the interests of stakeholders or requirements"; "Priority to fix"; "Status of the defect (e.g., open, deferred, duplicate, waiting to be fixed, awaiting confirmation testing, re-opened, closed, rejected)"; "References (e.g., to the test case)" |
| same (p. 57) | Tools fill some fields; 29119-3 calls them incident reports | "Some of this data may be automatically included when using defect management tools (e.g., identifier, date, author and initial status)." / "can be found in the ISO/IEC/IEEE 29119-3 standard, which refers to defect reports as incident reports." |
| CTFL v4.0.1, 1.4.3 (p. 20) | Analysis produces defect reports on the test basis | "defect reports regarding defects in the test basis (if not fixed directly)" |
| CTAL-TA v4.0, 1.2.4 (p. 17) | Other causes of an anomaly | "An anomaly may be the consequence of a defect in a test object. Still, other reasons may also exist, including missing preconditions, incorrect test data, defects in test scripts or the test environment, or misunderstanding of specifications." |
| https://glossary.istqb.org/en_US/term/defect-report (en_US, version 2, current) | Definition | "Documentation of the occurrence, nature, and status of a defect." |
| CT-GenAI v1.1, 2.2.3 (p. 27) | GenAI compiles defect reports | "Enhanced defect reporting and root cause analysis: GenAI can facilitate the automatic compilation of comprehensive defect reports with test logs, screenshots, and test environment data." |
| same | Output must be checked | "The generated output must therefore be carefully checked, depending on the associated risk (see chapter 3)." |

## GitHub

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms | Forms live in `.github/ISSUE_TEMPLATE` | "You can create custom issue forms by adding a YAML form definition file to the `/.github/ISSUE_TEMPLATE` folder in your repository." |
| same | Public preview | "Issue forms are currently in public preview and subject to change." |
| same | Labels must exist | `labels`: "If a label does not already exist in the repository, it will not be automatically added to the issue." |
| same | Default title | `title`: "A default title that will be pre-populated in the issue submission form." |
| https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-githubs-form-schema | `required` only in public repositories | `required`: "Prevents form submission until element is completed. Only for public repositories." |
| same | `upload` type | "You can use an `upload` element to add a file upload field to your form." |
| https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/configuring-issue-templates-for-your-repository | `blank_issues_enabled: false`; who still sees a blank issue | "When `blank_issues_enabled` is set to `false`, users with write access or above (Write, Maintain, or Admin roles) will still see the **Blank issue** option in the template chooser, labeled **Maintainers only**. Contributors with Read or Triage roles will only see the configured templates." |
| https://cli.github.com/manual/gh_issue_create | `gh issue create` flags | "-F , --body-file <file> Read body text from file"; "-l , --label <name> Add labels by name"; "-t , --title <string> Supply a title." |

## Lab (playwright-ai-qa-workflow, pinned commit 32b47361cf47808c9c6f98c0f754caa975ed493a)

| File or issue | Used for |
|---|---|
| .github/ISSUE_TEMPLATE/bug.yml, lines 64-85 | Proposed severity and the required "Filed by" field; the intro (line 11) asks for one bug per report and calls severity a proposal |
| docs/bug-triage.md, lines 68-72 | An agent filing with `gh issue create` or the API uses the same headings and adds the labels |
| https://github.com/ksycz/playwright-ai-qa-workflow/issues/25 (read with `gh issue view`, created 2026-11-17) | The rewritten example's prices (€17.01, €18.90, €136.08, €151.20), the test name `prices-group-discount-1-1`, and that 9 and 10 tickets get the discount. The issue ends "Generated by Claude Code", so it is an agent-written report. |

## Not used

- ISO/IEC/IEEE 29119-3: iso.org and standards.ieee.org returned HTTP 403. Mentioned only through the CTFL sentence above.
- GitHub Docs do not say in so many words that an issue created through the API or `gh issue create --body` skips the form's validation. Checked again: no GitHub Docs page or gh manual entry says it. The page words it only as the lab's process (docs/bug-triage.md lines 68-72).
