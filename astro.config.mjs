// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Pages that only redirect, error pages, and noindex pages must stay out of the sitemap.
const TRANSLATED_UTILITY_RE = /^\/(?:es|ja|fr|de|pt|ko|it)\/(?:about|contact|how-it-works)\/$/;
const EXCLUDED_PATHS = new Set([
  '/404/',
  '/500/',
  '/photo-credits/',
  '/about-us/',
  '/contact-us/',
  '/privacy-policy/',
  '/privacy/',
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
      filter: (page) => {
        const { pathname } = new URL(page);
        return !EXCLUDED_PATHS.has(pathname) && !TRANSLATED_UTILITY_RE.test(pathname);
      },
      i18n: { defaultLocale: 'en', locales: SITEMAP_LOCALES },
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
