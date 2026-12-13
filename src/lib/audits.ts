/**
 * The map of the Audits area. A topic names the guide that will cover it. The landing page
 * links a topic only when that guide is built (published, or a draft in a drafts build);
 * until then it lists the topic as planned.
 */
export interface AuditTopic { title: string; text: string; guide?: string; }
export interface AuditArea { title: string; text: string; topics: AuditTopic[]; }
export type ResolvedAuditTopic = AuditTopic & { href?: string };
export type ResolvedAuditArea = Omit<AuditArea, 'topics'> & { topics: ResolvedAuditTopic[] };

export const AUDIT_AREAS: AuditArea[] = [
  {
    title: 'Being audited',
    text: 'For testers whose team is about to be audited.',
    topics: [
      { title: 'Being audited: preparing test evidence', text: 'What to gather before the auditor arrives, and how to find it quickly.', guide: 'prepare-test-evidence-for-an-audit' },
      { title: 'Audits for testers', text: 'What an audit is, who takes part, and where testers fit in.', guide: 'audits-for-testers' },
    ],
  },
  {
    title: 'Standards',
    text: 'One page per standard, written for testers, not for compliance specialists.',
    topics: [
      { title: 'ISO/IEC 27001', text: 'Information security management, and where testing touches it.' },
      { title: 'ISO 9001', text: 'Quality management, and how a test process fits into it.' },
      { title: 'ISO/IEC 42001', text: 'AI management systems, for teams that build or use AI.' },
    ],
  },
  {
    title: 'Regulation',
    text: 'Laws that bring their own testing duties.',
    topics: [
      { title: 'DORA, the EU Digital Operational Resilience Act', text: 'Who it applies to and what it means for testers in financial firms.' },
      { title: 'Fintech audits for QA', text: 'The audits a payments or banking team meets, from PCI DSS and SOC 2 to PSD2 and card scheme certification, and what each asks of testing.' },
    ],
  },
  {
    title: 'Evidence',
    text: 'What an auditor asks to see, and what a team already has.',
    topics: [
      { title: 'What evidence an auditor looks for', text: 'The kinds of records an auditor asks for, and what makes them convincing.' },
      { title: 'Tests, gates and logs as evidence', text: 'How test results, quality gates and pipeline logs can serve as evidence.' },
    ],
  },
  {
    title: 'Worked example',
    text: 'One lab, followed from code to audit evidence.',
    topics: [
      { title: 'The ai-provenance-action lab', text: 'It records which changes were AI-assisted, checks them against a policy, and keeps a versioned report.' },
    ],
  },
];

/** The areas with an href on each topic whose guide is built in this build. */
export function auditAreas(built: ReadonlySet<string>, areas: readonly AuditArea[] = AUDIT_AREAS): ResolvedAuditArea[] {
  return areas.map((a) => ({
    ...a,
    topics: a.topics.map((t) => (t.guide && built.has(t.guide) ? { ...t, href: `/guides/${t.guide}` } : { ...t })),
  }));
}
