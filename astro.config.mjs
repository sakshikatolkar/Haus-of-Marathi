// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // The public address of the website (used for Google, sharing previews and the sitemap).
  site: 'https://hausofmarathi.pages.dev',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    react(),
    sitemap({
      // Keep private pages and sample (placeholder) listings out of Google.
      filter: (page) => !/\/(bag|404)$/.test(page) && !/\/(rent|buy)\/sample-/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
