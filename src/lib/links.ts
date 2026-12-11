export interface LinkRef { from: string; to: string; }

export function assertLinksResolve(refs: LinkRef[], known: Set<string>): void {
  const missing = refs.filter((r) => !known.has(r.to));
  if (missing.length) {
    throw new Error(`Broken content links:\n${missing.map((r) => `  ${r.from} → ${r.to}`).join('\n')}`);
  }
}

export function isVisible(entry: { status: 'published' | 'draft' }, env: Record<string, string | undefined> = process.env): boolean {
  return entry.status === 'published' || env.INCLUDE_DRAFTS === '1';
}

export function readingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

export function formatReviewed(d: Date): string {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(d);
}
