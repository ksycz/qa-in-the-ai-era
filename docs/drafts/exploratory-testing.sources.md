# Sources for "Exploratory testing and error guessing" and "Run an exploratory session"

Every source was fetched on **2026-12-13** (the brief's date is 2026-12-12; the fetch ran a day later, as for the other technique pages). Each claim was checked against the source text: the ISTQB PDF was downloaded and its text extracted with macOS PDFKit, then searched; the Satisfice page was fetched with curl and the quote found with grep. Quotes are short and exact.

## ISTQB Foundation Level syllabus

https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf (v4.0.1, 2024-09-15), section 4.4, pages 43 and 44. The same URL the other technique pages cite.

| Claim in the draft | What the source says |
|---|---|
| Section 4.4 lists three experience-based techniques | "Error guessing", "Exploratory testing", "Checklist-based testing" (list under 4.4) |
| Error guessing defined | "Error guessing is a test technique used to anticipate the occurrence of errors, defects, and failures, based on the tester's knowledge" |
| Its three sources of knowledge | "How the application has worked in the past"; "The types of errors the developers tend to make"; "The types of failures that have occurred in other, similar applications" |
| Problem areas, including "wrong operator" | "input (e.g., correct input not accepted, parameters wrong or missing), output (...), logic (e.g., missing cases, wrong operator), computation (...), interfaces (...), or data (...)" |
| Fault attacks and their lists | "Fault attacks are a way to implement error guessing."; "create or acquire a list of possible errors, defects and failures"; "These lists can be built based on experience, defect and failure data, or from common knowledge about why software fails." |
| Exploratory testing defined | "tests are simultaneously designed, executed, and evaluated while the tester learns about the test object" |
| Three uses | "to learn more about the test object, to explore it more deeply with focused tests, and to create tests for untested areas" |
| Session-based: time box, charter, debrief, sheets | "exploratory testing is performed within a defined time box"; "The tester uses a test charter containing test objectives to guide the testing."; "usually followed by a debriefing that involves a discussion between the tester and stakeholders"; "test session sheets to document the steps followed and the discoveries made" |
| Test objectives as high-level test conditions | "In this approach test objectives may be treated as high-level test conditions." |
| When it is useful | "useful when there are few or inadequate specifications or there is significant time pressure on the testing"; "also useful to complement other more formal test techniques" |
| Tester skill | "more effective if the tester is experienced, has domain knowledge and has a high degree of essential skills, like analytical skills, curiosity and creativeness" |
| Can use other techniques | "Exploratory testing can incorporate the use of other test techniques (e.g., equivalence partitioning)." |
| Book references | "(Kaner 1999, Whittaker 2009, Hendrickson 2013)"; bibliography: "Whittaker, J. (2009) Exploratory Software Testing: Tips, Tricks, Tours, and Techniques to Guide Test Design, Addison Wesley"; "Hendrickson, E. (2013) Explore It!: Reduce Risk and Increase Confidence with Exploratory Testing, The Pragmatic Programmers" |

## James Bach, Satisfice

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://www.satisfice.com/exploratory-testing | Short definition | "Exploratory testing means performing tests while learning things that may influence the testing" |

## Book reference (not quoted)

- Elisabeth Hendrickson, *Explore It!* (2013). Cited only as further reading, through the ISTQB bibliography entry above. The text was not fetched, so nothing from it is quoted or paraphrased. The charter shape on the pages ("Explore *target*, with *resources*, to discover *information*") is presented as the page's own format, not attributed to the book.

## Dropped

- James Bach, "Session-Based Test Management" (https://www.satisfice.com/download/session-based-test-management). The download page loads, but the PDF link returns an HTML page, twice (with and without a cookie jar and Referer). The text could not be read, so the paper is not cited. Session length numbers and the paper's session sheet format are not used.
