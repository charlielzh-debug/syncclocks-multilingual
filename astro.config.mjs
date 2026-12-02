// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || 'https://syncclocks.com',
  integrations: [],
  output: 'static',
  build: {
    format: 'directory'
  },
  vite: {
    ssr: {
      external: ['svgo']
    }
  }
});
