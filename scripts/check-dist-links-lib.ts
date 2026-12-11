/** Internal links (href="/…") in built HTML that point at no built page or file. */
export function findBrokenLinks(pages: Map<string, string>, files: Set<string>): string[] {
  const broken: string[] = [];
  for (const [from, html] of pages) {
    for (const [, href] of html.matchAll(/\shref="(\/[^"#?]*)[^"]*"/g)) {
      const path = href.replace(/^\//, '');
      const ok = files.has(path) || pages.has(path) || pages.has(`${path.replace(/\/$/, '')}/index.html`.replace(/^\//, '')) || (path === '' && pages.has('index.html'));
      if (!ok) broken.push(`${from} → ${href}`);
    }
  }
  return broken;
}
