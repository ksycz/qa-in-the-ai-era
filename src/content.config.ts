import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { guideSchema, testTypeSchema, newsSchema, labSchema, radarSchema } from './content/schemas';

// FIXTURES=1 adds test-only entries from src/fixtures (see ledger pre-flight ruling).
const fixtures = process.env.FIXTURES === '1';
const pattern = (base: string, ext: string) => (fixtures ? [`content/${base}/**/*.${ext}`, `fixtures/${base}/**/*.${ext}`] : [`content/${base}/**/*.${ext}`]);

const guides = defineCollection({
  loader: glob({ pattern: pattern('guides', 'mdx'), base: './src' }),
  schema: guideSchema,
});
const testTypes = defineCollection({
  loader: glob({ pattern: pattern('test-types', 'mdx'), base: './src' }),
  schema: testTypeSchema,
});
const news = defineCollection({
  loader: glob({ pattern: pattern('news', 'md'), base: './src' }),
  schema: newsSchema,
});
const labs = defineCollection({ loader: file('data/labs.yaml'), schema: labSchema });
const radar = defineCollection({ loader: file('data/radar.yaml'), schema: radarSchema });

export const collections = { guides, testTypes, news, labs, radar };
