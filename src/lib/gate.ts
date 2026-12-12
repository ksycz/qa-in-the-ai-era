import { parse } from 'yaml';
import type { LAYERS, KINDS } from '../content/schemas';

/** One job of the golden path's quality gate workflow, as the site shows it. */
export interface GateStage {
  /** Job id in the workflow, e.g. "fast". Test types point at a stage with `gateJob`. */
  job: string;
  /** "Stage 1 · Fast" */
  title: string;
  /** ["lint", "types", "tests", "risks"]: the part of the job name after the title, split at commas. */
  checks: string[];
  /** Other shown stages this one waits for. */
  after: string[];
}

export class GateParseError extends Error {}

/** The lab and file the stages are read from, so the site always shows the gate the repo really runs. */
export const GATE_LAB = 'quality-golden-path';
export const GATE_WORKFLOW = '.github/workflows/quality.yml';

/** Jobs that only decide which gates apply; they check nothing themselves. */
const ROUTING_JOBS = new Set(['changes']);

export function parseGateStages(workflowYaml: string): GateStage[] {
  const jobs = (parse(workflowYaml) as { jobs?: Record<string, { name?: string; needs?: string | string[] }> })?.jobs;
  if (!jobs || Object.keys(jobs).length === 0) throw new GateParseError('the quality gate workflow has no jobs');
  const shown = Object.keys(jobs).filter((j) => !ROUTING_JOBS.has(j));
  return shown.map((job) => {
    const name = jobs[job].name ?? job;
    // "Stage 1 · Fast · lint, types…" → title "Stage 1 · Fast", checks ["lint", "types", …]
    const parts = name.split(' · ');
    const checks = parts.length > 1 ? parts.pop()!.split(',').map((c) => c.trim()).filter(Boolean) : [];
    const needs = jobs[job].needs ?? [];
    const unknown = (Array.isArray(needs) ? needs : [needs]).filter((n) => !(n in jobs));
    if (unknown.length) throw new GateParseError(`job "${job}" needs "${unknown.join('", "')}", but the workflow has: ${Object.keys(jobs).join(', ')}`);
    return { job, title: parts.join(' · '), checks, after: (Array.isArray(needs) ? needs : [needs]).filter((n) => shown.includes(n)) };
  });
}

export type PyramidTier = 'unit' | 'service' | 'system';
export const PYRAMID_TIERS: PyramidTier[] = ['system', 'service', 'unit']; // top to bottom

export function pyramidPlacement(
  layer: (typeof LAYERS)[number],
  kind: (typeof KINDS)[number],
): { tiers: PyramidTier[]; note: string | undefined } {
  if (kind === 'non-functional') return { tiers: [], note: 'across layers' };
  if (layer === 'meta') return { tiers: ['unit', 'service', 'system'], note: 'checks the tests on any layer' };
  if (layer === 'across') return { tiers: ['unit', 'service', 'system'], note: 'reruns the tests on every layer' };
  if (layer === 'production') return { tiers: [], note: 'after release, in production' };
  return { tiers: [layer], note: undefined };
}

/** The stages a test type runs in, in gate order; a name the workflow lacks fails the build instead of showing nothing. */
export function findStages(stages: GateStage[], jobs: string[], typeId: string): GateStage[] {
  const missing = jobs.filter((j) => !stages.some((s) => s.job === j));
  if (missing.length) {
    throw new GateParseError(`test type "${typeId}" names gate stage "${missing.join('", "')}", but the workflow has: ${stages.map((s) => s.job).join(', ')}`);
  }
  return stages.filter((s) => jobs.includes(s.job));
}

/** Where a test type runs in the gate, and where it fits but the lab doesn't run it yet. Unknown names fail the build. */
export function typeStages(stages: GateStage[], type: { gateJobs: string[]; gateFit: string[] }, typeId: string): { runs: GateStage[]; fits: GateStage[] } {
  return { runs: findStages(stages, type.gateJobs, typeId), fits: findStages(stages, type.gateFit, `${typeId} (gateFit)`) };
}

/** One card of the gate drawn as a pipeline: where it sits and when it starts. */
export interface PipelineCard {
  job: string;
  /** The stage title; the side job's "Beside … ·" prefix is dropped, since the note says when it runs. */
  title: string;
  checks: string[];
  /** Length of the job's longest `needs` chain; the gate is always the last column. */
  column: number;
  /** Row within the column; the side job gets a row under the main line. */
  row: number;
  /** Columns the card covers: the side job spans the jobs it runs beside. */
  span: number;
  /** Only the gate waits for it, and it doesn't start at once. */
  side: boolean;
  /** A job in the column right after this card needs it, so an arrow joins them. */
  arrow: boolean;
  /** The gate itself. */
  final: boolean;
  /** "starts at once", "after Stage 1", … */
  note: string;
}

const FINAL_JOB = 'gate';

/** Each job's column: the length of its longest needs chain. A cycle fails the build. */
function columnsOf(stages: GateStage[]): Map<string, number> {
  const byJob = new Map(stages.map((s) => [s.job, s]));
  const col = new Map<string, number>();
  const visit = (job: string, path: string[]): number => {
    if (path.includes(job)) throw new GateParseError(`the quality gate workflow has a needs cycle: ${[...path.slice(path.indexOf(job)), job].join(' → ')}`);
    const known = col.get(job);
    if (known !== undefined) return known;
    const after = byJob.get(job)?.after ?? [];
    const c = after.length ? Math.max(...after.map((n) => visit(n, [...path, job]))) + 1 : 0;
    col.set(job, c);
    return c;
  };
  for (const s of stages) visit(s.job, []);
  return col;
}

const stageNumber = (title: string) => /^Stage (\d+) · /.exec(title)?.[1];
const joinAnd = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}` : xs[0]);

/** The gate laid out as a pipeline, cards in running order. Pure, so the layout is unit tested. */
export function layoutPipeline(stages: GateStage[]): PipelineCard[] {
  const col = columnsOf(stages);
  const lastMain = Math.max(0, ...stages.filter((s) => s.job !== FINAL_JOB).map((s) => col.get(s.job)!));
  if (stages.some((s) => s.job === FINAL_JOB)) col.set(FINAL_JOB, lastMain + 1);
  const neededBy = (job: string) => stages.filter((s) => s.after.includes(job)).map((s) => s.job);
  // Ends the main line early: it doesn't start at once, and main-line jobs still run after it.
  const isSide = (s: GateStage) => s.job !== FINAL_JOB && col.get(s.job)! > 0 && col.get(s.job)! < lastMain && neededBy(s.job).every((j) => j === FINAL_JOB);
  // "Stage 1" when only one job has that number; otherwise the name, e.g. "New packages" of the two Stage 0 jobs.
  const label = (s: GateStage) => {
    const n = stageNumber(s.title);
    return n && stages.filter((o) => stageNumber(o.title) === n).length === 1 ? `Stage ${n}` : s.title.replace(/^Stage \d+ · /, '');
  };
  const byJob = new Map(stages.map((s) => [s.job, s]));
  const startsAfter = (s: GateStage) => joinAnd(s.after.filter((n) => col.get(n) === col.get(s.job)! - 1).map((n) => label(byJob.get(n)!)));

  const main = stages.filter((s) => !isSide(s));
  // Rows, from the gate back: a job takes the row of the next-column job that needs it, so a chain is one straight row.
  const rows = new Map<string, number>();
  const lastCol = Math.max(...main.map((s) => col.get(s.job)!));
  for (let c = lastCol; c >= 0; c--) {
    const here = main.filter((s) => col.get(s.job) === c);
    const preferred = (s: GateStage) => main.find((o) => col.get(o.job) === c + 1 && o.after.includes(s.job) && rows.has(o.job));
    const taken = new Set<number>();
    for (const s of [...here.filter(preferred), ...here.filter((s) => !preferred(s))]) {
      const want = preferred(s) ? rows.get(preferred(s)!.job)! : 0;
      let r = want;
      if (taken.has(r)) r = 0;
      while (taken.has(r)) r++;
      taken.add(r);
      rows.set(s.job, r);
    }
  }
  const rowOf = (s: GateStage) => rows.get(s.job)!;
  const besideOf = (s: GateStage) => main.filter((o) => o.job !== FINAL_JOB && col.get(o.job)! >= col.get(s.job)!);
  const spanOf = (s: GateStage) => {
    const beside = besideOf(s);
    return beside.length ? Math.max(...beside.map((o) => col.get(o.job)!)) - col.get(s.job)! + 1 : 1;
  };
  // Side jobs go under the main line, sharing a row with other off-chain cards unless their columns overlap.
  const occupied = main.map((s) => ({ row: rowOf(s), from: col.get(s.job)!, to: col.get(s.job)! }));
  for (const s of stages.filter(isSide)) {
    const from = col.get(s.job)!, to = from + spanOf(s) - 1;
    let r = 1;
    while (occupied.some((o) => o.row === r && o.from <= to && from <= o.to)) r++;
    occupied.push({ row: r, from, to });
    rows.set(s.job, r);
  }
  const onlyGateWaits = (s: GateStage) => s.job !== FINAL_JOB && neededBy(s.job).every((j) => j === FINAL_JOB);

  const cards = stages.map((s, i): PipelineCard & { order: number } => {
    const column = col.get(s.job)!;
    const final = s.job === FINAL_JOB;
    const base = { job: s.job, title: s.title, checks: s.checks, column, final };
    const arrowTo = (span: number) => stages.some((o) => col.get(o.job) === column + span && o.after.includes(s.job));
    if (isSide(s)) {
      const nums = [...new Set(besideOf(s).map((o) => stageNumber(o.title) ?? label(o)))];
      const besideText = nums.every((n) => /^\d+$/.test(n)) ? `Stage${nums.length > 1 ? 's' : ''} ${joinAnd(nums)}` : joinAnd(nums);
      const span = spanOf(s);
      return { ...base, title: s.title.replace(/^Beside [^·]+ · /, ''), row: rowOf(s), span, side: true, arrow: arrowTo(span), note: `after ${startsAfter(s)}, at the same time as ${besideText}`, order: column - 0.5 + i / 1000 };
    }
    const atOnce = onlyGateWaits(s) ? 'starts at once · only the gate waits for it' : 'starts at once';
    const note = final ? 'after every stage' : column === 0 ? atOnce : `after ${startsAfter(s)}`;
    return { ...base, row: rowOf(s), span: 1, side: false, arrow: arrowTo(1), note, order: column + i / 1000 };
  });
  return cards.sort((a, b) => a.order - b.order).map(({ order: _order, ...c }) => c);
}
