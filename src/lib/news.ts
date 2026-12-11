import { getCollection, type CollectionEntry } from 'astro:content';
import { NEWS_CATEGORIES } from '../content/schemas';

export type NewsCategory = (typeof NEWS_CATEGORIES)[number];
export const CATEGORY_LABEL: Record<NewsCategory, string> = {
  tools: 'Tools & releases',
  agents: 'Agents',
  research: 'Research',
  practices: 'Practices & case studies',
  'testing-ai': 'Testing AI systems',
};

export async function getNews(category?: NewsCategory): Promise<CollectionEntry<'news'>[]> {
  const all = await getCollection('news', (n) => !category || n.data.category === category);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
