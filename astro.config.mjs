// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Pages that only redirect (or are error pages) must stay out of the sitemap.
const EXCLUDED_PATHS = new Set([
  '/404/',
  '/500/',
  '/about-us/',
  '/contact-us/',
  '/privacy-policy/',
  '/terms-and-conditions/',
  '/explore/aid/',
  '/explore/business/',
  '/explore/cs/',
  '/explore/engineering/',
  '/explore/pre-med/',
]);

// https://astro.build/config
export default defineConfig({
  site: 'https://ezcollegefinder.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !EXCLUDED_PATHS.has(new URL(page).pathname),
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
