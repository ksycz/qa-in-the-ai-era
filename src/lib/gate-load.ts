import { getEntry } from 'astro:content';
import { loadLabFile, blobUrl } from './labs';
import { parseGateStages, GATE_LAB, GATE_WORKFLOW, type GateStage } from './gate';

let cached: Promise<{ stages: GateStage[]; href: string; repo: string }> | undefined;
/** The golden path's quality gate stages, read from the workflow at the pinned lab commit. Once per build. */
export function loadGate(): Promise<{ stages: GateStage[]; href: string; repo: string }> {
  cached ??= (async () => {
    const entry = await getEntry('labs', GATE_LAB);
    if (!entry) throw new Error(`lab "${GATE_LAB}" is missing from data/labs.yaml`);
    const stages = parseGateStages(await loadLabFile(entry.data, GATE_WORKFLOW));
    return { stages, href: blobUrl(entry.data, GATE_WORKFLOW), repo: entry.data.repo };
  })();
  return cached;
}
