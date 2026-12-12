import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { parseGateStages, pyramidPlacement, findStages, GateParseError } from './gate';

// A copy of quality-golden-path's .github/workflows/quality.yml at the pinned lab commit.
const workflow = readFileSync('src/lib/gate.fixture.yml', 'utf8');

describe('parseGateStages', () => {
  const stages = parseGateStages(workflow);

  it('reads the stages in workflow order, without the job that only routes', () => {
    expect(stages.map((s) => s.job)).toEqual(['cheap', 'fast', 'evidence', 'smoke', 'e2e', 'gate']);
  });

  it('splits the job name into a title and what the stage checks', () => {
    expect(stages[0]).toMatchObject({ title: 'Stage 0 · PR checks', checks: ['PR title and description', 'names', 'payment data', 'size', 'tests kept', 'new packages', 'secrets'] });
    expect(stages[1]).toMatchObject({ title: 'Stage 1 · Fast', checks: ['lint', 'types', 'tests', 'risks'] });
    expect(stages[2]).toMatchObject({ title: 'Stage 2 · Evidence', checks: ['mutation score ≥ 80% on changed code'] });
    expect(stages[5]).toMatchObject({ title: 'gate', checks: ['can this PR merge?'] });
  });

  it('gives an empty list when a job name says nothing about what it checks', () => {
    const [only] = parseGateStages('jobs:\n  build:\n    name: Build\n    runs-on: ubuntu-latest\n');
    expect(only.checks).toEqual([]);
  });

  it('knows which stages wait for stage 1', () => {
    expect(stages.find((s) => s.job === 'smoke')?.after).toEqual(['fast']);
    expect(stages.find((s) => s.job === 'fast')?.after).toEqual([]);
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
    expect(findStages(stages, ['e2e', 'fast'], 'regression').map((s) => s.title)).toEqual(['Stage 1 · Fast', 'Stage 4 · End to end']);
  });
  it('returns none when the type names none', () => expect(findStages(stages, [], 'perf')).toEqual([]));
  it('fails the build when the type names a stage the workflow does not have', () => {
    expect(() => findStages(stages, ['fast', 'nightly'], 'perf')).toThrow(/perf.*"nightly".*cheap, fast, evidence, smoke, e2e, gate/);
  });
});
