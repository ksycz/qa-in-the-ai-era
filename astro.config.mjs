import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import expressiveCode from 'astro-expressive-code';

export default defineConfig({
  site: 'https://testingwithai.dev',
  integrations: [expressiveCode(), mdx()],
  // Never inline scripts: the Content-Security-Policy in public/_headers allows only script files.
  vite: { build: { assetsInlineLimit: 0 } },
});
