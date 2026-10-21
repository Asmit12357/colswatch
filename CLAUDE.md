# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

EZ College Finder: a fully static Astro 7 + Tailwind v4 site with a college-matching quiz, a searchable directory of 1,000+ colleges, a profile page per college, and "explore" hub pages, in 8 languages. All data is TypeScript compiled into the build. The only server code is one Cloudflare Pages Function, `functions/api/geo.js`, which the cookie banner uses (see "Consent and analytics").

**Read GUIDANCE.md §3 ("Engineering Protocols") before non-trivial work.** It is the detailed source of truth for design tokens, matching-engine rules, i18n, and the regression checklist. Its §1–2 are mostly history: the directory was deliberately simplified to search + sort only, so do not re-add the filter bar or the "Where do I stand?" box. DESIGN.md describes the Geist design foundation; EZ-specific tokens live in `src/styles/global.css`.

## Commands

`astro` is not on PATH, so use `npx astro` or the npm scripts.

```
npx astro dev --background      # dev server (manage with: npx astro dev stop | status | logs)
npm run build                   # static build to dist/
npx astro preview --background  # serve dist/ on :4321
npm run test:matching           # matching-engine invariants (scripts/test_matching.mjs)
npm run test:data               # dataset integrity: duplicate ids/names, templated entries
npm run test:consent            # after a build: cookie banner, Consent Mode and GA4 in real Edge (scripts/test_consent.mjs)
node scripts/verify_internal_links.mjs   # after a build: broken links in dist/
```

There is no linter or unit-test framework. The "tests" are plain Node scripts that import `src/**/*.ts` directly, and you can run any of them with `node scripts/<name>.mjs`. Most other files in `scripts/` (and `scripts/generator/`) are one-off data import and repair tools, not part of the workflow. On Windows inside OneDrive, if a build fails with "options.recursive is no longer supported", delete `dist/` and rebuild.

## Deploying: needs the owner's explicit go-ahead

`npm run deploy` builds and pushes `dist/` to the Cloudflare Pages project `ezcollegefinder` with wrangler, together with the Pages Function in `functions/` (only `/api/geo` runs it; every page stays static). That project is **not** connected to GitHub, so `git push` never changes the live site. Only commit, push, or deploy when the owner asks for that specific action. `public/_redirects` (301 alias URLs) and `public/_headers` are Cloudflare Pages config.

## Architecture

**Data layer (`src/data/`)**
- `colleges.ts` exports `COLLEGES` (about 1.3 MB) and the `College` type. Everything else derives from it. Do not overwrite it with batch imports; run `npm run test:data` after any data edit.
- `admissions.ts` holds the shared admissions math: z-scores, admit likelihood, Reach/Target/Safety tiers, and `testPolicy()`. It is used by the quiz, directory, profiles, explore pages, and the homepage chart.
- `matching.ts` exports `rankColleges()`, the quiz engine. Some of its helpers (`effectiveProgramTier()`, `priorityStrength()`, `abroadPrice()`, `testPolicy()`) also feed the profile and explore pages.
- `collegeImages.ts` maps college ids to Wikimedia photos. Every photo also needs an entry in `collegeImageCredits.ts` (`PHOTO_CREDITS`), shown on the noindex `/photo-credits/` page.

**Two ways data reaches the browser**
- The quiz (`src/components/Questionnaire.astro`) runs the matcher **client-side**. It loads `colleges.ts`, `matching.ts`, and the visitor's language's `MatchMessages` with dynamic `import()` on demand. Never import `COLLEGES` statically from a client `<script>`.
- The directory and "load more" grids fetch `/data/colleges.json`. That file is generated at build time by `src/pages/data/colleges.json.ts`, using `toCardItem()` in `src/lib/collegeData.ts`. There is no static copy to hand-edit.
- `renderCollegeCard()` in `src/lib/collegeCard.ts` is the single card renderer, shared by server components and client scripts. `rangeBarHtml()` there draws the SAT middle-50% bar used wherever an SAT range appears.

**Pages, views, and i18n**
- English lives at the site root. es/ja/fr/de/pt/ko/it live under `/<code>/`, but only for the routes in `TRANSLATED_ROUTES` (`src/i18n/config.ts`). College profiles (`src/pages/colleges/[id].astro`), SAT-tier and major sub-pages, and legal pages are English-only. `localizeHref()` leaves links to them unprefixed.
- Each translated page's body lives in `src/views/*View.astro`. `src/pages/<page>.astro` (English) and `src/pages/[lang]/...` only mount the view. Edit the view, not the page wrapper.
- UI strings live in `src/i18n/locales/<code>.ts`, with the same keys as `en.ts`. Add new keys to `en.ts` first, then to every other locale. Keys ending in `Html` are rendered with `set:html`, and `{name}` placeholders are filled by `fmt()`. The quiz's result sentences live in `src/data/matchMessages.ts` (English) and `src/i18n/match/<code>.ts`. College data text is English-only.
- `src/layouts/Layout.astro` emits the canonical, hreflang, OG, and JSON-LD tags. The sitemap's i18n alternates and its `EXCLUDED_PATHS` (noindex, redirect, and error pages) are in `astro.config.mjs`. Keep them in sync when adding pages. The site uses `trailingSlash: 'always'`.

**Styling**
- Tailwind v4 through `@tailwindcss/vite`, with no tailwind config file. Tokens and component classes are in `src/styles/global.css`. Component classes must stay inside `@layer components` so utilities can override them.
- The tier colors (reach/target/safety) are reserved for tiers only.

## Consent and analytics

- GA4 (`G-FL3373EDJ7`) loads once, from one inline block at the top of `<head>` in `Layout.astro`. That block sets the Consent Mode v2 defaults before `gtag.js` loads. All four signals are denied when Google places the IP address in `CONSENT_REGIONS` or the device time zone is in Europe. Everywhere else analytics is granted, and the three ad signals stay denied. The block also defines `userAcceptedCookies()` (grants `analytics_storage` only) and `userDeclinedCookies()`.
- `src/lib/consent.ts` holds the region list, the time-zone rule, and `shouldAskConsent()`. `ConsentBanner.astro` shows the banner when no choice is saved in `ez_consent` and either the time zone is in Europe, or `/api/geo` puts the IP address in a consent region, or that lookup fails or takes longer than 2.5 s. `[data-consent-open]` on `/privacy/` reopens it. Locally (`astro dev`/`preview`) `/api/geo` returns 404, so the banner always shows there.
- Keep the privacy policy (`src/pages/privacy.astro`, section 5) in step with any change to these rules, cookies, or storage keys.
- **Before adding AdSense or any other ad code:** EEA/UK/CH traffic needs a Google-certified CMP that integrates IAB TCF v2.2 for personalized ads. Google's own Privacy & messaging "European regulations" message qualifies. The custom banner does not. When ads arrive, switch to that message (with its Consent Mode settings for advertising and analytics turned on). Remove or region-gate the custom banner so visitors never see two banners, keep the defaults in `Layout.astro` for visitors outside those regions, and update the privacy policy. Then extend `scripts/test_consent.mjs`, which currently fails if any ad host is requested.

## Rules that protect SEO

- The explore pages, profiles, and English homepage are tuned for search. The homepage text after the quiz (article, benchmark table, quick-start steps, FAQ) is the owner's SEO copy: restyle it freely, but keep the words exactly as they are.
- Quiz and matcher changes belong in quiz-only code paths in `matching.ts`, and must leave every other built page unchanged. To prove it, build the previous commit in a temporary `git worktree`, then diff all `dist/**/*.html` against the new build, ignoring `/_astro/` asset hashes. Zero differing pages is the bar. Also run `npm run test:matching`, and keep `/how-it-works/` in sync with any matching change.
- Check text and layout changes at phone widths 320 and 375 in all 8 languages, because German and Portuguese words run long.

## Astro documentation

Full documentation: https://docs.astro.build. Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
