import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import expressiveCode from 'astro-expressive-code';
import { satteriTableScroll } from './src/lib/rehype-table-scroll';

// Adds the table plugin to Astro's Sätteri Markdown processor, which MDX inherits.
// Expressive Code hooks in the same way. See src/lib/rehype-table-scroll.ts.
function tableScroll() {
  return {
    name: 'table-scroll',
    hooks: {
      'astro:config:setup': ({ config }) => {
        const plugins = config.markdown?.processor?.options?.hastPlugins;
        if (!Array.isArray(plugins)) throw new Error('table-scroll: expected the Sätteri Markdown processor');
        plugins.push(satteriTableScroll);
      },
    },
  };
}

export default defineConfig({
  site: 'https://testingwithai.dev',
  integrations: [expressiveCode(), mdx(), tableScroll()],
  // Never inline scripts: the Content-Security-Policy in public/_headers allows only script files.
  vite: { build: { assetsInlineLimit: 0 } },
});
