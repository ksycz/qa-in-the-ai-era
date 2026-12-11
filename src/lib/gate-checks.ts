/**
 * Checks in the golden path gate that will get their own page under Quality gates.
 * A check is listed as planned until a quality-gates guide with the same title is published.
 */
export interface PlannedCheck { title: string; job: string; text: string; }

export const PLANNED_CHECKS: PlannedCheck[] = [
  { title: 'Pull request size', job: 'cheap', text: 'A warning at 400 changed lines, a stop at 1,000 unless the PR says why.' },
  { title: 'New packages', job: 'cheap', text: 'Every new package must exist and be named with a reason. Slopsquatting starts here.' },
  { title: 'No tests removed or skipped', job: 'cheap', text: 'Fewer tests, fewer assertions or more skipped tests fail the PR unless a person approved it.' },
  { title: 'Secrets and customer data', job: 'cheap', text: 'Tokens, keys, passwords and real customer data stopped before they reach main.' },
  { title: 'No real payment data', job: 'fast', text: 'Card numbers and IBANs in code or fixtures fail the build.' },
];
