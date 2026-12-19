# Sources for "Giving and receiving feedback: situation, behaviour, impact"

Every source was fetched on **2026-12-18** with `curl`, converted to text, and searched for each quote. Quotes are short and exact, except that curly quotation marks and apostrophes may be shown as straight ones, and line breaks inside a quote are removed.

## External sources

| URL | Claim in the draft | What the source says |
|---|---|---|
| https://doi.org/10.1037/0033-2909.119.2.254 (Kluger and DeNisi 1996, Psychological Bulletin 119(2), 254-284). Abstract read through the OpenAlex record for this DOI. | 607 effect sizes, 23,663 observations; feedback helped on average; more than a third of cases got worse | "A meta-analysis (607 effect sizes; 23,663 observations) suggests that FIs improved performance on average (d =.41) but that over '/3 of the FIs decreased perfor-mance." **The fraction is damaged in this copy ("'/3").** It is read as one third. See "Not verified". |
| same | Feedback works less well closer to the self | "The results suggest that FI effectiveness decreases as attention moves up the hierarchy closer to the self and away from the task." |
| same | The authors call their theory preliminary | Title: "a preliminary feedback intervention theory". Abstract: "The authors proposed a preliminary FI theory (FIT)". The abstract also says the findings "are further moderated by task characteristics that are still poorly understood". |
| https://doi.org/10.3102/003465430298487 (Hattie and Timperley 2007, Review of Educational Research 77(1), 81-112). Abstract read through OpenAlex. | The impact can go either way | "Feedback is one of the most powerful influences on learning and achievement, but this impact can be either positive or negative." |
| https://www.ccl.org/articles/leading-effectively-articles/closing-the-gap-between-intent-vs-impact-sbii/ (page title: "Use SBI (Situation-Behavior-Impact) to Inquire About Intent") | The model in one line | "When giving feedback, remember the simple SBI method: clarify the situation, describe the behavior, then share the impact." |
| same | The three parts | "Describe the specific situation in which the behavior occurred." "Describe the actual, observable behavior. Keep to the facts. Don't insert any opinions or judgements." "Describe the results of the behavior." |
| same | Behaviour, not judgement | "Example: "You interrupted me while I was telling the team about the monthly budget," instead of "You were rude."" |
| same | Asking about intent | "The only way to know what someone intended is to ask them" and "Example: "What were you hoping to accomplish with that?"" The page calls the extended model SBII. |
| same | CCL's claim about its research | "Our research on feedback shows that SBI reduces anxiety around giving feedback, as well as the defensiveness of the recipient in hearing it." No study is named or linked next to this sentence. |
| https://www.ccl.org/articles/leading-effectively-articles/review-time-how-to-give-different-types-of-feedback/ (page title: "Tips for Giving Feedback & Avoiding Feedback Mistakes") | Four kinds of feedback, with CCL's examples | "Directive feedback tells someone what to do", "Contingency feedback gives a future consequence", "Attribution feedback describes someone or their actions in terms of a quality or label", "Impact feedback informs the receiver about the effect their actions have had on other people or on the organization." The four example sentences in the table are on the page. |
| same | Start with impact | "Among the 4 types of feedback, impact feedback is the most effective to start with because it informs a person about the results of their behavior without dissecting the details, assuming motivation, or placing blame." |
| same | Don't guess motives | "Don't: Psychoanalyze the motives behind behavior. [...] whatever you think you know about someone's intents and motives is probably wrong." |
| same | Timing | "Give negative feedback as soon as possible after a key event, so the employee can accurately recall the event and avoid repeating the same behavior." |
| same | The sandwich; always and never; feedback as a question | "Don't: Sandwich negative feedback between positive messages." "Don't: Use exaggerations such as "always" and "never." Words like these can make people feel defensive because there's usually that one time that was an exception." "Don't: Phrase feedback as a question. It's too indirect to be effective" |
| https://google.github.io/eng-practices/review/reviewer/comments.html | Summary rules | "Be kind." "Explain your reasoning." |
| same | About the code | "be sure that you are always making comments about the code and never making comments about the developer" |
| same | Label how much a comment matters | "Consider labeling the severity of your comments, differentiating required changes from guidelines or suggestions." and "without comment labels, authors may interpret all comments as mandatory" |
| same | Comment on good things | "Remember that people learn from reinforcement of what they are doing well and not just what they could do better." |
| https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/bosu2015useful.pdf (Bosu, Greiler and Bird, "Characteristics of Useful Code Reviews: An Empirical Study at Microsoft") | Size of the study | "In total, we analyzed 1.5 millions review comments from five Microsoft projects" |
| same | What authors rated useful | "Authors consider identification of any functional issues [15] as useful review comments." and "Sometimes reviewers identify validation issues or alternate scenarios (i.e. corner cases) where the current implementation may fail. [...] Authors indicated that review comments related to such validations are very useful." |
| same | Questions and praise rated not useful | "Sometimes reviewers comment on a code segment not to point out an issue in the code, but rather to ask questions to understand the implementation. [...] are not considered useful by the author as they do not improve the code." and "Some of the review comments praise code segments. Those comments may help building positive impressions between the team members, and encourage good coding, but interviewees rated those as 'Not useful'." |
| https://google.github.io/eng-practices/review/developer/handling-comments.html | Receiving a comment | "Ask yourself, "What is the constructive thing that the reviewer is trying to communicate to me?"" "Your first question to yourself should always be, "Do I understand what the reviewer is asking for?"" "Never respond in anger to code review comments." |
| same | Tone problems go to a private talk | "if a reviewer isn't providing feedback in a way that's constructive and polite, explain this to them in person" |
| https://doi.org/10.2307/2666999 (Edmondson 1999, Administrative Science Quarterly 44(2), 350-383). Abstract read through OpenAlex. | Definition, sample and finding | "team psychological safety—a shared belief held by members of a team that the team is safe for interpersonal risk taking" and "Results of a study of 51 work teams in a manufacturing company [...] show that team psychological safety is associated with learning behavior" |

## The lab

Nothing from the lab is shown or quoted on this page. The golden path lab has one maintainer and no human review comments: its pull request comments at the time of writing are from the Renovate bot only (checked with `gh api repos/ksycz/quality-golden-path/pulls/comments`). The page mentions "the line that says who ran the agent" once, as something a lead can observe; that line is covered on the linked rules pages.

## Illustrations

Every example of feedback is made up, and the page says so after the opening story and in the table headers:

- the opening story (the message in the team channel);
- the refund example in the SBI table and the answer to the intent question;
- the five rows of observable behaviour in "Feedback on how someone works with an agent";
- the example questions under "Receiving feedback".

## Author's reasoning

Marked on the page:

- the link between CCL's "attribution" feedback and Kluger and DeNisi's finding about the self;
- when praise in a review is worth writing;
- a review comment for one change, a private conversation for a pattern;
- the whole section "Feedback on how someone works with an agent". No published guidance was found for it. It builds on the site's own pages;
- "Feedback to an agent is something else";
- the three points for a lead under "Receiving feedback";
- everything under "What changes with AI", and the pitfalls that carry no source number.

## Not verified

- **The fraction in Kluger and DeNisi's abstract.** The only copy that could be fetched (OpenAlex) has a scanning error: "over '/3". The publisher's page (psycnet.apa.org) answered 403, Crossref has no abstract, and Semantic Scholar says the publisher withheld it. The page says "more than a third", which is how the paper is usually cited. A second, independent read of the same OpenAlex record showed the same damage. **Decided by the owner on 2026-12-19:** the claim stays, and the page says next to it that the copy is damaged at the fraction, that it was read as one third, and that it could not be checked against a clean copy.
- **Only abstracts were read** for Kluger and DeNisi, Hattie and Timperley, and Edmondson. The full papers were not opened. The page marks each as "Abstract only".
- **CCL's research claim** about anxiety and defensiveness. The article names no study. The page says so.
- **CCL's survey numbers** (65% and 77%, 35% and 23%, and the 75/25 ratio) are on the second CCL page without a named study. They were left out of the draft.
- **The year and venue of the Microsoft paper.** The copy read is Microsoft Research's PDF. Its file name and upload path say 2015 and 2016; the text read does not name the conference. The page cites it as "Microsoft Research copy of the paper, 2015".
- **Any effect of feedback in software teams working with agents.** No study was found. The page says the research is from before coding agents.
- **Effect of SBI compared with other models.** Not looked for beyond CCL's own claim.
