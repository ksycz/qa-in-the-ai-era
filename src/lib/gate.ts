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
