// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mitchellwinter.ca',
  // For GitHub Pages under a sub-path, set e.g. base: '/portfolio'
  build: { format: 'directory' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
