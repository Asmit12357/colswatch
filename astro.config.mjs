// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Pages that only redirect, error pages, and noindex pages must stay out of the sitemap.
const EXCLUDED_PATHS = new Set([
  '/404/',
  '/500/',
  '/photo-credits/',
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

// Languages: English lives at the root, the others under /<code>/ (see src/i18n/config.ts).
// The sitemap lists each translated page with its alternates, matching the hreflang tags in the pages.
const SITEMAP_LOCALES = { en: 'en', es: 'es', ja: 'ja', fr: 'fr', de: 'de', pt: 'pt', ko: 'ko', it: 'it' };

// https://astro.build/config
export default defineConfig({
  site: 'https://ezcollegefinder.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !EXCLUDED_PATHS.has(new URL(page).pathname),
      i18n: { defaultLocale: 'en', locales: SITEMAP_LOCALES },
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
