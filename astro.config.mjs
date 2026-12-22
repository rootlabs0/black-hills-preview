// @ts-check
import { defineConfig } from 'astro/config';

// The GitHub Pages workflow passes SITE_URL (https://<user>.github.io) and BASE_PATH
// (/<repo>). Without them the site builds for the root of a domain.
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  // CSS goes inline, so the first paint needs one request.
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  prefetch: false,
});
