// Minimal Stryker setup for a TypeScript + Vitest project.
// npm i -D @stryker-mutator/core @stryker-mutator/vitest-runner
/** @type {import('@stryker-mutator/api/core').PartialStrykerOptions} */
export default {
  testRunner: 'vitest',
  mutate: ['src/**/*.ts'],
  reporters: ['clear-text', 'progress', 'html'],
  // Fail the run below 80%: the bar for code where money moves.
  thresholds: { high: 90, low: 80, break: 80 },
  // On pull requests, mutate only what changed: npx stryker run --incremental
  incremental: true,
};
