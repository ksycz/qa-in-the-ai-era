// What a lab commit bump would do to the site: which code excerpts moved, changed or lost their file.

export interface Range { start: number; end: number; }
/** One place where a page uses a lab file: a <LabSnippet> or a front-matter lab link with a path. */
export interface LabRef { page: string; line: number; lab: string; path: string; lines?: Range; }
/** One file in GitHub's compare result. A missing patch means GitHub left it out (binary or too big). */
export interface FileChange { status: string; patch?: string; newPath?: string; }
export type Drift =
  | { kind: 'unchanged' }
  | { kind: 'moved'; now: Range }
  | { kind: 'changed' }
  | { kind: 'deleted' }
  | { kind: 'renamed'; newPath: string }
  | { kind: 'file-changed' };

function lineAt(text: string, index: number): number {
  return text.slice(0, index).split('\n').length;
}

function parseRange(spec: string): Range {
  const [a, b] = spec.split('-').map(Number);
  return { start: a, end: b ?? a };
}

export function findLabRefs(page: string, text: string): LabRef[] {
  const refs: LabRef[] = [];

  // Front matter: list items under labs: that name a path.
  const fm = /^---\n([\s\S]*?)\n---/.exec(text);
  if (fm) {
    let lab: string | undefined;
    fm[1].split('\n').forEach((row, i) => {
      const item = /^\s*-\s+lab:\s*(\S+)/.exec(row);
      if (item) { lab = item[1]; return; }
      const path = /^\s+path:\s*(\S+)/.exec(row);
      if (path && lab) refs.push({ page, line: i + 2, lab, path: path[1] });
    });
  }

  for (const m of text.matchAll(/<LabSnippet\b([^>]*?)\/>/g)) {
    const attrs = Object.fromEntries([...m[1].matchAll(/(\w+)="([^"]*)"/g)].map((a) => [a[1], a[2]]));
    if (!attrs.lab || !attrs.path) continue;
    const ref: LabRef = { page, line: lineAt(text, m.index), lab: attrs.lab, path: attrs.path };
    if (attrs.lines) ref.lines = parseRange(attrs.lines);
    refs.push(ref);
  }
  return refs;
}

/** Old-file line numbers that were deleted, and the old line each new line was inserted before. */
export function parsePatch(patch: string): { deleted: number[]; insertedBefore: number[] } {
  const deleted: number[] = [];
  const insertedBefore: number[] = [];
  let old = 0;
  for (const row of patch.split('\n')) {
    const hunk = /^@@ -(\d+)/.exec(row);
    if (hunk) { old = Number(hunk[1]); continue; }
    if (row.startsWith('\\')) continue; // "\ No newline at end of file"
    if (row.startsWith('-')) { deleted.push(old); old += 1; }
    else if (row.startsWith('+')) insertedBefore.push(old);
    else old += 1;
  }
  return { deleted, insertedBefore };
}

export function classify(range: Range | undefined, change: FileChange | undefined): Drift {
  if (!change) return { kind: 'unchanged' };
  if (change.status === 'removed') return { kind: 'deleted' };
  if (change.status === 'renamed' && change.newPath) return { kind: 'renamed', newPath: change.newPath };
  if (!range || change.patch === undefined) return { kind: 'file-changed' };

  const { deleted, insertedBefore } = parsePatch(change.patch);
  const touched = deleted.some((l) => l >= range.start && l <= range.end) || insertedBefore.some((l) => l > range.start && l <= range.end);
  if (touched) return { kind: 'changed' };
  const shift = insertedBefore.filter((l) => l <= range.start).length - deleted.filter((l) => l < range.start).length;
  return shift === 0 ? { kind: 'unchanged' } : { kind: 'moved', now: { start: range.start + shift, end: range.end + shift } };
}

export function describe(ref: LabRef, d: Drift): string {
  const where = `${ref.path}${ref.lines ? ` ${ref.lines.start}-${ref.lines.end}` : ''}`;
  switch (d.kind) {
    case 'unchanged': return `${where}: unchanged`;
    case 'moved': return `${where}: same code, now at lines="${d.now.start}-${d.now.end}"`;
    case 'changed': return `${where}: the code inside the range changed: reread the snippet and the text around it`;
    case 'deleted': return `${where}: the file was deleted`;
    case 'renamed': return `${where}: the file was renamed to ${d.newPath}`;
    case 'file-changed': return `${where}: the file changed: check it by hand`;
  }
}
