import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.nfitton.com',
  redirects: { '/projects/loom-agents': '/projects/loom/' },
  // Preserve spacing between inline elements across the Astro 7 migration.
  compressHTML: true,
  markdown: {
    shikiConfig: {
      theme: 'dracula',
      // experimentalThemes: {
      //   light: 'github-light',
      //   dark: 'github-dark',
      // },
      langs: ['go'],
      wrap: true,
      transformers: [],
    },
  },
  integrations: [
    mdx(),
    sitemap({
      filter(page) {
        return !new URL(page).pathname.startsWith('/cards/');
      },
    }),
  ],
});
