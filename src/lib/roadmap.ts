export interface RoadmapItem { text: string; }
export interface Roadmap {
  done: RoadmapItem[];
  next: RoadmapItem[];
  later: RoadmapItem[];
  leftOut: RoadmapItem[];
  warnings: string[];
}

const SECTIONS: Record<string, keyof Omit<Roadmap, 'warnings'>> = {
  done: 'done',
  next: 'next',
  later: 'later',
  'left out on purpose': 'leftOut',
};

/** Parses ROADMAP.md: top-level bullets under the four `##` sections. Nested bullets fold into their parent. */
export function parseRoadmap(md: string): Roadmap {
  const r: Roadmap = { done: [], next: [], later: [], leftOut: [], warnings: [] };
  let current: keyof Omit<Roadmap, 'warnings'> | null = null;
  for (const line of md.split('\n')) {
    const h = /^##\s+(.+?)\s*$/.exec(line);
    if (h) {
      current = SECTIONS[h[1].toLowerCase()] ?? null;
      if (!current) r.warnings.push(`ROADMAP.md: unknown section "${h[1]}" ignored`);
      continue;
    }
    if (!current) continue;
    const top = /^[-*]\s+(.+)$/.exec(line);
    const nested = /^\s{2,}[-*]\s+(.+)$/.exec(line);
    if (top) r[current].push({ text: top[1].trim() });
    else if (nested && r[current].length) r[current].at(-1)!.text += ` — ${nested[1].trim()}`;
  }
  return r;
}
