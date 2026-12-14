/**
 * The map of the Test theory area. A topic names the guide that covers it. The landing page
 * links a topic only when that guide is built (published, or a draft in a drafts build);
 * until then it lists the topic as planned. Some guides live in other sections, such as the
 * test techniques; the map links them where they are.
 */
export interface TheoryTopic { title: string; text: string; guide?: string; }
export interface TheoryArea { title: string; text: string; topics: TheoryTopic[]; }
export type ResolvedTheoryTopic = TheoryTopic & { href?: string };
export type ResolvedTheoryArea = Omit<TheoryArea, 'topics'> & { topics: ResolvedTheoryTopic[] };

export const THEORY_AREAS: TheoryArea[] = [
  {
    title: 'The test process',
    text: 'What testers do, from reading the requirement to closing the work.',
    topics: [
      { title: 'Test analysis', text: 'What to test: the test basis, test conditions, and how analysis differs from design.', guide: 'test-analysis' },
      { title: 'Find test conditions', text: 'Turn one requirement into test conditions, with a question for each gap.', guide: 'find-test-conditions' },
      { title: 'Test implementation and execution', text: 'From test cases to runs, results and confirmation tests.' },
      { title: 'Test completion and reporting', text: 'What a test report says, and what a team keeps when the work ends.' },
    ],
  },
  {
    title: 'Planning and strategy',
    text: 'Decide how a team tests before deciding what to test.',
    topics: [
      { title: 'Test strategy', text: 'Policy, strategy, approach and plan, and the seven strategy types.', guide: 'test-strategy' },
      { title: 'Choose a test approach', text: 'Pick a strategy type per area of a product, and say why.', guide: 'choose-a-test-approach' },
      { title: 'Risk-based testing', text: 'Spend testing where a failure would hurt most.', guide: 'risk-based-testing' },
      { title: 'Definition of tested', text: 'The bar every change meets before it counts as tested.', guide: 'definition-of-tested' },
    ],
  },
  {
    title: 'Test basis and requirements',
    text: 'The requirement is the oracle: where tests get their expected results.',
    topics: [
      { title: 'Tests from requirements', text: 'Expected results come from the requirement, not from the code.', guide: 'tests-from-requirements' },
      { title: 'Write testable requirements', text: 'Rules and examples a tester, a developer and an agent read the same way.', guide: 'write-testable-requirements' },
      { title: 'Test oracles', text: 'How a test knows the right answer, and why it is harder when an agent wrote the code.' },
    ],
  },
  {
    title: 'Test design techniques',
    text: 'How to choose a few tests that find most of the bugs.',
    topics: [
      { title: 'Equivalence partitioning', text: 'One test per group of inputs the system treats the same way.', guide: 'equivalence-partitioning' },
      { title: 'Boundary value testing', text: 'Test at the edges, where most mistakes are.', guide: 'boundary-value-testing' },
      { title: 'Decision table testing', text: 'Every combination of conditions, and the order the rules apply in.', guide: 'decision-table-testing' },
      { title: 'State transition testing', text: 'Every allowed move between states, and the forbidden ones.', guide: 'state-transition-testing' },
      { title: 'Pairwise testing', text: 'Cover every pair of values without testing every combination.', guide: 'pairwise-testing' },
      { title: 'Statement and branch coverage', text: 'Find code no test runs, and what coverage cannot tell you.', guide: 'statement-and-branch-coverage' },
      { title: 'Exploratory testing and error guessing', text: 'Learn, design and run tests at the same time.', guide: 'exploratory-testing-and-error-guessing' },
      { title: 'Property-based tests', text: 'State a rule for any input and let the tool search for a counterexample.', guide: 'property-based-tests' },
    ],
  },
  {
    title: 'Defects',
    text: 'From the moment a bug is found to the moment it is fixed.',
    topics: [
      { title: 'Bug reports', text: 'What a good report holds, and reports written by agents.', guide: 'bug-reports' },
      { title: 'Write a bug report', text: 'Reproduce, rule out other causes, and fill in a ready-to-use issue form.', guide: 'write-a-bug-report' },
      { title: 'Severity and priority', text: 'How bad a bug is, and how soon it gets fixed, are different questions.', guide: 'severity-and-priority' },
      { title: 'Triage bugs', text: 'Confirm a new bug, then set its severity and priority.', guide: 'triage-bugs' },
      { title: 'Defect workflow and root cause analysis', text: 'The states a bug moves through, and finding why it happened.' },
    ],
  },
];

/** The areas with an href on each topic whose guide is built in this build. */
export function theoryAreas(built: ReadonlySet<string>, areas: readonly TheoryArea[] = THEORY_AREAS): ResolvedTheoryArea[] {
  return areas.map((a) => ({
    ...a,
    topics: a.topics.map((t) => (t.guide && built.has(t.guide) ? { ...t, href: `/guides/${t.guide}` } : { ...t })),
  }));
}
