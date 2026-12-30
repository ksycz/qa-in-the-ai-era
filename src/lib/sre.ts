/**
 * The map of the SRE for QA area. A topic gets an href once its page is published;
 * until then the landing page lists it as planned.
 */
export interface SreTopic { title: string; text: string; href?: string; }
export interface SreArea { title: string; text: string; topics: SreTopic[]; }

export const SRE_AREAS: SreArea[] = [
  {
    title: 'Reliability targets',
    text: 'Say how reliable the service must be, in numbers a tester can check.',
    topics: [
      { title: 'SLIs, SLOs and error budgets', text: 'What to measure, the target, and how much failure is allowed.', href: '/guides/slis-slos-and-error-budgets' },
      { title: 'Burn-rate alerts', text: 'Alert when the budget is being used up too fast, not on every error.' },
    ],
  },
  {
    title: 'Metrics',
    text: 'One page per metric: what it means, where the data comes from, and how it misleads.',
    topics: [
      { title: 'Delivery metrics', text: 'Lead time, deployment frequency, change failure rate and time to restore.' },
      { title: 'Quality metrics', text: 'Escaped defects, risk coverage, and why coverage % is not one of them.' },
      { title: 'Service metrics', text: 'Latency, availability, and the business signals a 200 OK can hide.' },
    ],
  },
  {
    title: 'Checks in production',
    text: 'Keep testing after the merge.',
    topics: [
      { title: 'Synthetic checks', text: 'The same Playwright journey as the e2e test, run against production with a synthetic account.' },
      { title: 'Canary releases and rollback', text: 'Release to a few first, and roll back on its own when the numbers turn red.' },
      { title: 'Resilience testing and chaos engineering', text: 'What the service does when something it depends on is slow, down or restarted.', href: '/guides/resilience-testing-and-chaos-engineering' },
    ],
  },
  {
    title: 'Observability',
    text: 'Find out why something failed, not only that it did.',
    topics: [
      { title: 'Logs, metrics and traces', text: 'Follow one payment across services, without customer data in the logs.' },
    ],
  },
  {
    title: 'Incidents',
    text: 'What happens when the alert fires.',
    topics: [
      { title: 'Incidents and postmortems', text: 'Who is paged, what gets written down, and how it becomes a new test.' },
    ],
  },
  {
    title: 'Tooling',
    text: 'The tools behind the pages, each with what it does and when a team needs it.',
    topics: [
      { title: 'The SRE toolbox', text: 'Prometheus, Grafana, Alertmanager, OpenTelemetry, Elastic and Kibana, and SLO generators such as Sloth.' },
    ],
  },
];
