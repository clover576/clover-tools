import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://clovertools.ivy1314.top',
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },
});
