import { z } from 'astro/zod';

export const SECTIONS = ['ai-assisted', 'agents', 'quality-gates', 'foundations', 'techniques', 'leading', 'audits', 'theory'] as const;
export const LAYERS = ['unit', 'service', 'system', 'across', 'production', 'meta'] as const;
export const KINDS = ['functional', 'non-functional'] as const;
export const NEWS_CATEGORIES = ['tools', 'agents', 'research', 'practices', 'testing-ai'] as const;
export const RINGS = ['adopt', 'trial', 'assess', 'hold'] as const;
export const AREAS = [
  'unit-integration', 'e2e', 'mutation', 'property', 'contract',
  'performance', 'accessibility', 'security', 'ai-agents', 'evals', 'static-analysis',
] as const;
export const STATUSES = ['published', 'draft'] as const;
/** A long topic is split in two: a concept article (the why) and a how-to (the steps), each naming the other as its pair. */
export const GUIDE_FORMATS = ['concept', 'how-to'] as const;

export const labRefSchema = z.object({
  lab: z.string(),
  label: z.string(),
  path: z.string().optional(),
  pr: z.number().int().positive().optional(),
});
export type LabRef = z.infer<typeof labRefSchema>;

export const toolRefSchema = z.object({ name: z.string(), radar: z.string().optional() });
export type ToolRef = z.infer<typeof toolRefSchema>;

const authored = {
  author: z.string().min(1),
  reviewed: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  labs: z.array(labRefSchema).default([]),
  status: z.enum(STATUSES),
};

export const guideSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  section: z.enum(SECTIONS),
  order: z.number(),
  tldr: z.string().min(1),
  /** Job ids of the golden path gate stages this guide explains (quality gate pages only). */
  gateJobs: z.array(z.string()).default([]),
  format: z.enum(GUIDE_FORMATS).optional(),
  /** The slug of the other half: a concept page names its how-to, and the how-to names its concept page. */
  pair: z.string().min(1).optional(),
  ...authored,
}).refine((g) => !g.pair || g.format, { message: 'a guide with a pair needs a format', path: ['format'] });

export const testTypeSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  layer: z.enum(LAYERS),
  what: z.string().min(1),
  question: z.string().min(1),
  whenYes: z.array(z.string()).min(1),
  whenNo: z.array(z.string()).min(1),
  tools: z.object({ primary: toolRefSchema, alternatives: z.array(toolRefSchema).default([]) }),
  /** "What changes with AI": 2 to 4 short points, shown near the top of the page. */
  ai: z.array(z.string().min(1)).min(2).max(4),
  kind: z.enum(KINDS),
  /** Job ids of the stages in the golden path's quality gate (.github/workflows/quality.yml) that run this type. */
  gateJobs: z.array(z.string()).default([]),
  /** Job ids of the stages where this type belongs but the lab doesn't run it yet. */
  gateFit: z.array(z.string()).default([]),
  ...authored,
});

export const newsSchema = z.object({
  title: z.string().min(1),
  url: z.url(),
  source: z.string().min(1),
  date: z.coerce.date(),
  category: z.enum(NEWS_CATEGORIES),
  score: z.number().int().min(1).max(5),
  summary: z.string().min(1),
  aiSummary: z.literal(true),
});

export const labSchema = z.object({
  id: z.string(),
  repo: z.url(),
  commit: z.string().regex(/^[0-9a-f]{40}$/, 'commit must be a full 40-character SHA'),
  description: z.string(),
  listed: z.boolean().default(true),
  /** false when pinned to a pull request on purpose; check:labs then never says it is behind. */
  followsBranch: z.boolean().default(true),
});
export type Lab = z.infer<typeof labSchema>;

export const radarSchema = z.object({
  id: z.string(),
  name: z.string(),
  ring: z.enum(RINGS),
  area: z.enum(AREAS),
  what: z.string(),
  why: z.string(),
  pages: z.array(z.string()).default([]),
});
export type RadarEntry = z.infer<typeof radarSchema>;
