import { defineConfig } from 'astro/config';

// Supports root hosting (local dev, Vercel, custom domain via SITE_URL) and
// subpath hosting (GitHub Pages via SITE_URL + BASE_PATH).
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (host ? `https://${host}` : undefined);
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
