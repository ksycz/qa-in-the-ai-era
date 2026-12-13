import { readdirSync } from 'node:fs';

// Every guide and test type in src/content is checked, drafts included (the e2e build shows them),
// so a new page is covered without editing this file.
const slugs = (dir: string) => readdirSync(new URL(`../src/content/${dir}/`, import.meta.url)).filter((f) => f.endsWith('.mdx')).map((f) => f.replace(/\.mdx$/, '')).sort();

export const A11Y_PAGES = [
  '/', '/guides', '/test-types', '/guides/fixture-guide', '/guides/audit-fixture', '/test-types/fixture-type', '/test-types/fixture-perf', '/test-types/fixture-regression', '/test-types/fixture-fit',
  ...slugs('guides').map((s) => `/guides/${s}`),
  ...slugs('test-types').map((s) => `/test-types/${s}`),
  '/news', '/news/agents', '/roadmap', '/radar', '/sre', '/audits', '/quality-gates', '/about', '/404.html',
];
