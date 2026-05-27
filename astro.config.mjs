import { defineConfig } from 'astro/config';

// TODO: replace with your actual GitHub username and repo name
const SITE = 'https://sangyeop377.github.io';
const BASE = '/Rethinking_VT2A_through_Multimodal_Coverage';

export default defineConfig({
  site: SITE,
  base: BASE,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  vite: {
    resolve: {
      alias: {
        '@': new URL('./src', import.meta.url).pathname
      }
    }
  }
});
