import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://drshardpm.com',
  trailingSlash: 'ignore',
  // GitHub Pages runs Jekyll, which hides folders that start with "_".
  build: { assets: 'assets' },
});
