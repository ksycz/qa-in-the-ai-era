import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { parseGateStages, pyramidPlacement, findStages, typeStages, layoutPipeline, GateParseError } from './gate';

// A copy of quality-golden-path's .github/workflows/quality.yml at the pinned lab commit.
const workflow = readFileSync('src/lib/gate.fixture.yml', 'utf8');

describe('parseGateStages', () => {
  const stages = parseGateStages(workflow);

  it('reads the stages in workflow order, without the job that only routes', () => {
    expect(stages.map((s) => s.job)).toEqual(['cheap', 'packages', 'fast', 'evidence', 'smoke', 'e2e', 'gate']);
  });

  it('splits the job name into a title and what the stage checks', () => {
    expect(stages[0]).toMatchObject({ title: 'Stage 0 · PR checks', checks: ['PR title and description', 'names', 'payment data', 'size', 'tests kept', 'no checks switched off', 'secrets'] });
    expect(stages[1]).toMatchObject({ title: 'Stage 0 · New packages', checks: ['exist on npm', 'named in the PR', 'checked before install'] });
    expect(stages[2]).toMatchObject({ title: 'Stage 1 · Fast', checks: ['lint', 'types', 'tests', 'risks'] });
    expect(stages[3]).toMatchObject({ title: 'Evidence', checks: ['mutation score ≥ 80% on changed code'] });
    expect(stages[4]).toMatchObject({ title: 'Stage 2 · Smoke', checks: ['the real service starts and answers'] });
    expect(stages[5]).toMatchObject({ title: 'Stage 3 · End to end', checks: ["a customer's day on the transfer page"] });
    expect(stages[6]).toMatchObject({ title: 'gate', checks: ['can this PR merge?'] });
  });

  it('gives an empty list when a job name says nothing about what it checks', () => {
    const [only] = parseGateStages('jobs:\n  build:\n    name: Build\n    runs-on: ubuntu-latest\n');
    expect(only.checks).toEqual([]);
  });

  it('knows which stages wait for which', () => {
    expect(stages.find((s) => s.job === 'smoke')?.after).toEqual(['packages', 'fast']);
    expect(stages.find((s) => s.job === 'e2e')?.after).toEqual(['packages', 'fast', 'smoke']);
    expect(stages.find((s) => s.job === 'fast')?.after).toEqual(['packages']);
    expect(stages.find((s) => s.job === 'cheap')?.after).toEqual([]);
  });

  it('fails loudly when the workflow has no jobs', () => {
    expect(() => parseGateStages('name: x\non: push\n')).toThrow(GateParseError);
  });
});

describe('pyramidPlacement', () => {
  it('marks one tier for unit, service and system tests', () => {
    expect(pyramidPlacement('unit', 'functional')).toEqual({ tiers: ['unit'], note: undefined });
    expect(pyramidPlacement('system', 'functional').tiers).toEqual(['system']);
  });
  it('marks every tier for tests that check the tests', () => {
    expect(pyramidPlacement('meta', 'functional')).toEqual({ tiers: ['unit', 'service', 'system'], note: 'checks the tests on any layer' });
  });
  it('marks every tier for tests rerun across layers', () => {
    expect(pyramidPlacement('across', 'functional')).toEqual({ tiers: ['unit', 'service', 'system'], note: 'reruns the tests on every layer' });
  });
  it('marks no tier for production and non-functional tests', () => {
    expect(pyramidPlacement('production', 'functional')).toEqual({ tiers: [], note: 'after release, in production' });
    expect(pyramidPlacement('system', 'non-functional')).toEqual({ tiers: [], note: 'across layers' });
  });
});

describe('findStages', () => {
  const stages = parseGateStages(workflow);
  it('finds the stages a test type names, in gate order', () => {
    expect(findStages(stages, ['e2e', 'fast'], 'regression').map((s) => s.title)).toEqual(['Stage 1 · Fast', 'Stage 3 · End to end']);
  });
  it('returns none when the type names none', () => expect(findStages(stages, [], 'perf')).toEqual([]));
  it('fails the build when the type names a stage the workflow does not have', () => {
    expect(() => findStages(stages, ['fast', 'nightly'], 'perf')).toThrow(/perf.*"nightly".*cheap, packages, fast, evidence, smoke, e2e, gate/);
  });
});

describe('typeStages', () => {
  const stages = parseGateStages(workflow);
  it('splits the stages a type runs in from the stages it fits in but the lab does not run it', () => {
    const { runs, fits } = typeStages(stages, { gateJobs: [], gateFit: ['smoke'] }, 'integration');
    expect(runs).toEqual([]);
    expect(fits.map((s) => s.title)).toEqual(['Stage 2 · Smoke']);
  });
  it('fails the build when gateFit names a stage the workflow does not have', () => {
    expect(() => typeStages(stages, { gateJobs: [], gateFit: ['nightly'] }, 'contract')).toThrow(/contract.*gateFit.*"nightly"/);
  });
});

describe('parseGateStages and needs', () => {
  it('fails the build when a job needs a job the workflow does not have', () => {
    const yml = 'jobs:\n  a:\n    name: "Stage 1 · A · x"\n  b:\n    name: "Stage 2 · B · y"\n    needs: [a, nightly]\n';
    expect(() => parseGateStages(yml)).toThrow(/"b" needs "nightly".*a, b/);
  });
});

describe('layoutPipeline', () => {
  const cards = layoutPipeline(parseGateStages(workflow));
  const card = (job: string) => cards.find((c) => c.job === job)!;

  it('lists the cards in running order, the side job right after the card it starts after', () => {
    expect(cards.map((c) => c.job)).toEqual(['cheap', 'packages', 'fast', 'evidence', 'smoke', 'e2e', 'gate']);
  });

  it('puts each job in the column of its longest needs chain, the gate last', () => {
    expect(Object.fromEntries(cards.map((c) => [c.job, c.column]))).toEqual({ cheap: 0, packages: 0, fast: 1, evidence: 2, smoke: 2, e2e: 3, gate: 4 });
  });

  it('puts the main chain on one row and every off-chain card on a second row when their columns do not overlap', () => {
    expect(Object.fromEntries(cards.map((c) => [c.job, c.row]))).toEqual({ packages: 0, fast: 0, smoke: 0, e2e: 0, gate: 0, cheap: 1, evidence: 1 });
  });

  it('opens a further row only when two off-chain cards would overlap', () => {
    const yml = [
      'jobs:',
      '  x:\n    name: "Stage 0 · X · x"',
      '  a:\n    name: "Stage 0 · A · a"',
      '  b:\n    name: "Stage 1 · B · b"\n    needs: [a]',
      '  s1:\n    name: "S1 · s"\n    needs: [a]',
      '  c:\n    name: "Stage 2 · C · c"\n    needs: [b]',
      '  s2:\n    name: "S2 · s"\n    needs: [b]',
      '  d:\n    name: "Stage 3 · D · d"\n    needs: [c]',
      '  gate:\n    name: "gate · ok?"\n    needs: [x, s1, s2, d]',
    ].join('\n');
    const small = layoutPipeline(parseGateStages(yml));
    // s1 spans columns 1–3 and s2 columns 2–3, so they can't share a row; x (column 0) fits beside s1.
    expect(Object.fromEntries(small.map((c) => [c.job, [c.row, c.column, c.span]]))).toEqual({
      a: [0, 0, 1], b: [0, 1, 1], c: [0, 2, 1], d: [0, 3, 1], gate: [0, 4, 1],
      x: [1, 0, 1], s1: [1, 1, 3], s2: [2, 2, 2],
    });
  });

  it('draws an arrow only where a job in the next column needs the card', () => {
    expect(cards.filter((c) => c.arrow).map((c) => c.job)).toEqual(['packages', 'fast', 'evidence', 'smoke', 'e2e']);
  });

  it('stacks jobs of one column in rows and puts the side job in a row under the main line, spanning the jobs it runs beside', () => {
    expect(card('cheap').row).not.toBe(card('packages').row);
    expect(card('evidence')).toMatchObject({ side: true, row: 1, span: 2 });
    expect(cards.filter((c) => c.side).map((c) => c.job)).toEqual(['evidence']);
    expect(card('gate')).toMatchObject({ side: false, final: true, span: 1 });
  });

  it('says when each job starts, from its needs', () => {
    expect(cards.map((c) => c.note)).toEqual([
      'starts at once · only the gate waits for it',
      'starts at once',
      'after New packages',
      'after Stage 1, at the same time as Stages 2 and 3',
      'after Stage 1',
      'after Stage 2',
      'after every stage',
    ]);
  });

  it('shows the side job without its "Beside …" prefix and keeps the other titles', () => {
    expect(card('evidence').title).toBe('Evidence');
    expect(card('fast').title).toBe('Stage 1 · Fast');
    expect(card('gate').title).toBe('gate');
  });

  it('builds the side note from the stage numbers of the jobs it runs beside', () => {
    const yml = [
      'jobs:',
      '  a:\n    name: "Stage 1 · A · x"',
      '  side:\n    name: "Beside Stage 5 · Side · s"\n    needs: [a]',
      '  b:\n    name: "Stage 5 · B · y"\n    needs: [a]',
      '  c:\n    name: "Stage 6 · C · z"\n    needs: [b]',
      '  gate:\n    name: "gate · ok?"\n    needs: [a, side, b, c]',
    ].join('\n');
    const small = layoutPipeline(parseGateStages(yml));
    expect(small.find((c) => c.job === 'side')).toMatchObject({ title: 'Side', side: true, note: 'after Stage 1, at the same time as Stages 5 and 6', span: 2 });
  });

  it('finds the side job by its needs, not by a "Beside" prefix', () => {
    const yml = 'jobs:\n  a:\n    name: "Stage 1 · A · x"\n  side:\n    name: "S · s"\n    needs: [a]\n  b:\n    name: "Stage 2 · B · y"\n    needs: [a]\n  c:\n    name: "Stage 3 · C · z"\n    needs: [b]\n  gate:\n    name: "gate · ok?"\n    needs: [side, c]\n';
    // side (column 1) runs beside b (column 1) and c (column 2).
    expect(layoutPipeline(parseGateStages(yml)).find((c) => c.job === 'side')?.note).toBe('after Stage 1, at the same time as Stages 2 and 3');
  });

  it('finds the renamed Evidence job, with no "Beside" prefix, as the side job (quality-golden-path#55)', () => {
    expect(workflow).toContain('name: "Evidence · mutation score ≥ 80% on changed code"');
    expect(workflow).not.toContain('Beside Stages 2–3');
    expect(layoutPipeline(parseGateStages(workflow)).find((c) => c.job === 'evidence')).toMatchObject({ title: 'Evidence', side: true, note: 'after Stage 1, at the same time as Stages 2 and 3' });
  });

  it('fails the build on a needs cycle', () => {
    const yml = 'jobs:\n  a:\n    name: "Stage 1 · A · x"\n    needs: [b]\n  b:\n    name: "Stage 2 · B · y"\n    needs: [a]\n';
    expect(() => layoutPipeline(parseGateStages(yml))).toThrow(/cycle.*a.*b/);
  });
});
