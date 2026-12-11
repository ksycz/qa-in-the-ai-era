export interface LabCheck { id: string; pinned: string; head: string; exists: boolean; behindBy?: number; }
export interface LabStatus { level: 'ok' | 'warn' | 'error'; message: string; }

export function labStatus(c: LabCheck): LabStatus {
  if (!c.exists) return { level: 'error', message: `${c.id}: pinned commit ${c.pinned.slice(0, 7)} does not exist` };
  if (c.pinned === c.head) return { level: 'ok', message: `${c.id}: pinned commit is current` };
  const n = c.behindBy ?? '?';
  return { level: 'warn', message: `${c.id}: pinned ${c.pinned.slice(0, 7)} is ${n} commits behind ${c.head.slice(0, 7)}` };
}
