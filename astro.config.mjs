import { defineConfig } from 'astro/config';

// GitHub Pages: https://leandro8787.github.io/cienciometria-fcne
export default defineConfig({
  site: 'https://leandro8787.github.io',
  base: '/cienciometria-fcne',
  server: { port: 4321, host: true },
});
