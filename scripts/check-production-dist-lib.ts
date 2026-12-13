/** Test-only pages that must never be in a production build. */
const LEAK_PATHS = [/^guides\/(fixture-guide|draft-fixture|audit-fixture)\//, /^test-types\/fixture-type\//];

export function findLeaks(paths: string[], html: Map<string, string>): string[] {
  const leaks = paths.filter((p) => LEAK_PATHS.some((r) => r.test(p)));
  for (const [p, body] of html) if (/Fixture news item/.test(body)) leaks.push(`${p} (fixture news)`);
  return leaks;
}
