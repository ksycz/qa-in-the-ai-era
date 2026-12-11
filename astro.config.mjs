import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import expressiveCode from 'astro-expressive-code';

export default defineConfig({
  site: 'https://qa-in-the-ai-era.pages.dev',
  integrations: [expressiveCode(), mdx()],
});
