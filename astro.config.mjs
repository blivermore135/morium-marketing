// @ts-check
import { defineConfig } from 'astro/config';
import { existsSync, readdirSync } from 'node:fs';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import finishBuild from './scripts/finish-build.mjs';

// The blog index stays out of the sitemap until the first real post exists (src/content/blog/*.md).
const blogHasPosts = existsSync('./src/content/blog') && readdirSync('./src/content/blog').some((f) => f.endsWith('.md'));

// https://astro.build/config
export default defineConfig({
  // M-2: canonical <link> tags (and the eventual og:url) need a real
  // absolute origin to resolve against — without `site`, Astro.site is
  // undefined and Astro.url falls back to a placeholder at build time.
  site: 'https://www.morium.one',
  // Every address ends in a slash, the same as its canonical link. vercel.json sends the other form there in one permanent
  // redirect (and /waitlist, which is gone, to the home page).
  trailingSlash: 'always',
  // Sitemap is generated at build time (sitemap-index.xml + sitemap-0.xml)
  // so every new page is listed automatically — no hand-edited XML.
  integrations: [
    sitemap({
      filter: (page) => blogHasPosts || !new URL(page).pathname.startsWith('/blog'),
    }),
    finishBuild(),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
