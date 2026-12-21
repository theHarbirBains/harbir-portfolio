// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // His own address (2026-12-20): the canonical link, the link preview and the sitemap use it.
  site: 'https://harbirbains.ca',
  build: { inlineStylesheets: 'auto' },
});
