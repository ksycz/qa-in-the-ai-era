// The "On this page" list: a page's level-2 headings, plus the lab box heading
// ("See it in the lab", rendered by LabLinks) where the guide places it.
export interface TocItem { id: string; text: string; }
export const LAB_TOC_ITEM: TocItem = { id: 'lab-h', text: 'See it in the lab' };

export function articleToc(headings: { depth: number; slug: string; text: string }[], body: string, hasLabs: boolean): TocItem[] {
  const items = headings.filter((h) => h.depth === 2).map((h) => ({ id: h.slug, text: h.text }));
  if (!hasLabs) return items;
  // Count the level-2 headings above <LabLinks, skipping fenced code.
  let before = -1;
  let fenced = false;
  let seen = 0;
  for (const line of body.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
    else if (!fenced && /^##\s/.test(line)) seen++;
    else if (!fenced && /<LabLinks\b/.test(line)) { before = seen; break; }
  }
  const at = before < 0 ? items.length : before;
  return [...items.slice(0, at), LAB_TOC_ITEM, ...items.slice(at)];
}
