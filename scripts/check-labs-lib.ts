export interface LabCheck {
  id: string;
  pinned: string;
  head: string;
  exists: boolean;
  behindBy?: number;
  /** Set when GitHub could not be asked (rate limit, outage); the pinned commit may be fine. */
  apiError?: string;
  /** false for a lab pinned to a pull request on purpose: never warn that it is behind. */
  followsBranch?: boolean;
}
export interface LabStatus { level: 'ok' | 'warn' | 'error'; message: string; }

export function labStatus(c: LabCheck): LabStatus {
  if (c.apiError) return { level: 'error', message: `${c.id}: could not check (${c.apiError})` };
  if (!c.exists) return { level: 'error', message: `${c.id}: pinned commit ${c.pinned.slice(0, 7)} does not exist` };
  if (c.followsBranch === false) return { level: 'ok', message: `${c.id}: pinned to a pull request on purpose` };
  if (c.pinned === c.head) return { level: 'ok', message: `${c.id}: pinned commit is current` };
  const n = c.behindBy ?? '?';
  return { level: 'warn', message: `${c.id}: pinned ${c.pinned.slice(0, 7)} is ${n} commits behind ${c.head.slice(0, 7)}` };
}
