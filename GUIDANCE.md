# EZ College Finder — `/colleges` Directory Developer & AI Guidance Brief

> **Target Audience:** Developers, Tech Leads, and AI Coding Assistants working on the EZ College Finder codebase (`ezcollegefinder.com`).  
> **Source of Truth:** [src/pages/colleges/index.astro](file:///C:/Users/Asmit/OneDrive/Desktop/ezcollegefinder.com/src/pages/colleges/index.astro), [src/data/colleges.ts](file:///C:/Users/Asmit/OneDrive/Desktop/ezcollegefinder.com/src/data/colleges.ts), [src/components/CollegeCard.astro](file:///C:/Users/Asmit/OneDrive/Desktop/ezcollegefinder.com/src/components/CollegeCard.astro).

---

## 1. Executive Summary & Codebase Status (AVOID REDOING)

A previous audit prompt identified data integrity bugs and missing filter controls. **All core items from that initial audit have already been completed and verified.** 

Before making any changes, review this status matrix to **avoid regressing or re-implementing solved features**:

| Audit Item | Status | Verified Implementation Details |
|---|---|---|
| **1A. 20 Duplicate College Entries** | ✅ **COMPLETED** | Verified against IPEDS/College Scorecard/CDS. Deduplicated in [src/data/colleges.ts](file:///C:/Users/Asmit/OneDrive/Desktop/ezcollegefinder.com/src/data/colleges.ts). Zero duplicate IDs, zero duplicate names across all 898 institutions. Run `npm run test:data` to verify. |
| **1B. 59+ Templated / Placeholder Entries** | ✅ **COMPLETED** | All schools with the legacy `35% acc / 1200-1340 SAT / "is an acclaimed institution..."` template have been replaced with real IPEDS metrics and unique descriptions. |
| **2A. Text Search Bar** | ✅ **COMPLETED** | Real-time search with clear button (`#dir-search`, `#dir-search-clear`) matching university name, shortName/acronyms (MIT, UCLA, NYU), city, state, and country. |
| **2B. SAT Range & Acceptance Selectivity** | ✅ **COMPLETED** | Min/Max SAT dropdowns, acceptance rate tiers, plus interactive **"Where Do I Stand?"** tool that marks colleges as `Reach`, `Target`, or `Safety` with active filter toggles. |
| **2C. Net Price / Cost Filter** | ✅ **COMPLETED** | Banded net price filter (`< $15k`, `$15k–$30k`, `$30k–$50k`, `$50k+`). |
| **2D. Major / Field of Study Filter** | ✅ **COMPLETED** | Broad category selector matching `MAJOR_CATEGORIES` in [src/data/colleges.ts](file:///C:/Users/Asmit/OneDrive/Desktop/ezcollegefinder.com/src/data/colleges.ts). |
| **2E. Multi-Select Dropdowns** | ✅ **COMPLETED** | Converted Region, Type, Setting, and Size into multi-select popover checkboxes with dynamic label badges and outside-click dismissal. |
| **2F. International / No US GPA Support** | ✅ **COMPLETED** | Expandable non-US transcript guidance in directory; "No US GPA / International transcript" toggle in [src/components/Questionnaire.astro](file:///C:/Users/Asmit/OneDrive/Desktop/ezcollegefinder.com/src/components/Questionnaire.astro) with CBSE/ICSE %, 10-point CGPA conversion and holistic matching in [src/data/matching.ts](file:///C:/Users/Asmit/OneDrive/Desktop/ezcollegefinder.com/src/data/matching.ts). |

> [!CAUTION]
> **DO NOT** re-run batch imports or overwrite [src/data/colleges.ts](file:///C:/Users/Asmit/OneDrive/Desktop/ezcollegefinder.com/src/data/colleges.ts) without running `npm run test:data`. The dataset is currently normalized to 898 clean, unique schools.

---

## 2. Advanced Guidance: The Next Frontier ("The Rest")

> [!NOTE]
> **Status (October 2026):** The directory was simplified to **search + sort only** (Best known / Name A–Z / Lowest price / Most selective). The filter bar, "Where do I stand?" SAT box, and mobile filter drawer were removed on purpose to keep it simple — do not re-add them. Still implemented: URL sync for `?q=` (or legacy `?search=`) and `?sort=`, progressive loading, debounced search with Ivy/UC/CSU/SUNY/CUNY aliases, and "Compare" buttons on every card, quiz result, and profile page. Priorities 1 and 3 below are historical. Priority 5 (international badges) and a persistent saved-colleges list remain open. The dataset now has 1,000+ colleges; site copy says "1,000+" rather than an exact count.

The initial fixes established data correctness and basic filter controls. The remaining engineering work focuses on **performance, mobile usability, link shareability, and international applicant experience**.

---

### Priority 1: URL Parameter State Synchronization (Deep Linking & Bookmarking)

**Problem:**  
When users filter by major, region, SAT range, or search query, the browser URL remains static (`/colleges`). If a student refreshes, shares the link with a parent or counselor, or presses the back button, all filter selections are lost.

**Action:**
1. **Sync State to URL:** In [src/pages/colleges/index.astro](file:///C:/Users/Asmit/OneDrive/Desktop/ezcollegefinder.com/src/pages/colleges/index.astro), whenever `filterAndSortColleges()` runs, serialize active non-default filters to `URLSearchParams` and update the URL using `window.history.replaceState({}, '', cleanUrl)`.
   - `q`: search query string
   - `region`: comma-separated region IDs (e.g. `northeast,west`)
   - `type`: comma-separated types (e.g. `public,private`)
   - `setting`: comma-separated settings (e.g. `urban,suburban`)
   - `size`: comma-separated sizes (e.g. `large,medium`)
   - `major`: selected major category ID
   - `price`: price band ID
   - `satMin`: min SAT score
   - `satMax`: max SAT score
   - `acceptance`: acceptance selectivity tier
   - `userSat`: user's SAT for "Where do I stand"
   - `standing`: `all`, `Reach`, `Target`, or `Safety`
   - `sort`: active sort option
2. **Restore State on Page Load:** On `DOMContentLoaded` or initial script run, parse `new URLSearchParams(window.location.search)`, restore the inputs and checkboxes, update dropdown labels, and trigger an initial filter cycle.

---

### Priority 2: DOM Virtualization & Pagination (CWV / Mobile Memory)

**Problem:**  
Currently, all 898 college cards are rendered in the HTML and kept in the DOM. While filtering uses `display: none`, keeping 898 complex card nodes with photos in the DOM creates high memory usage on mobile devices and triggers Vite chunk size warnings.

**Action:**
1. **Implement Client-Side Pagination or Progressive Chunking:**
   - Render the initial 24–36 visible cards.
   - Add a clean "Load More Colleges (Showing X of Y)" button or an `IntersectionObserver` trigger that appends the next chunk of 24 cards.
   - Alternatively, add page-number pagination controls (`Previous`, `1`, `2`, `3...`, `Next`) at the bottom of the grid.
2. **Preserve Instant Filter Response:** Ensure filtering operates in memory against the pre-loaded data array or card list, and only updates the visible DOM slice.

---

### Priority 3: Mobile Filter Sheet / Drawer UX

**Problem:**  
On mobile screens (< 768px), the 6 multi-select dropdowns, 2 SAT selectors, acceptance rate, major, and cost filters stack into a long column that pushes the actual college cards deep below the fold.

**Action:**
1. On desktop (`md:` breakpoint and above), keep the expanded multi-row filter bar.
2. On mobile (`< md:`), collapse the filter options into a sticky mobile bar:
   - Search input always visible.
   - A prominent button: `[Filters (N active) | Sort]`.
   - Tapping opens a smooth modal slide-over or bottom-sheet drawer containing all filter controls with an explicit "Apply Filters" / "Clear All" action bar.

---

### Priority 4: Search Usability Enhancements

**Action:**
1. **Debounce Input:** Wrap text search input handler with a 150ms debounce to prevent layout thrashing on rapid mobile typing.
2. **Synonym & Alias Expansion:**
   - Add aliases for popular terms:
     - `"Ivy"` / `"Ivy League"` &rarr; Harvard, Yale, Princeton, Columbia, Brown, Dartmouth, UPenn, Cornell.
     - `"CS"` &rarr; Computer Science.
     - `"Pre-med"` &rarr; Pre-med, Biology, Health Sciences.
     - `"UC"` &rarr; All University of California campuses.
     - `"CSU"` &rarr; California State University campuses.
     - `"SUNY"` &rarr; State University of New York campuses.

---

### Priority 5: International Applicant Direct Badges

**Action:**
1. While the guidance box explains non-US GPA evaluation, prospective international students specifically need quick visual cues on:
   - **Need-Blind for International Students:** Flag schools like MIT, Harvard, Princeton, Yale, Dartmouth, Amherst, Bowdoin with an `Int'l Need-Blind` badge.
   - **English Proficiency Waiver:** Flag schools that waive TOEFL/IELTS if the SAT Reading & Writing score meets threshold (e.g. SAT EBRW 650+).
2. Display these tags in the card highlights or badge row when the international drawer is open or toggled.

---

### Priority 6: Student Shortlist & Compare Drawer (Local Persistence)

**Action:**
1. Add a small bookmark / pin icon to each `CollegeCard.astro`.
2. Persist saved college IDs in `localStorage`.
3. Display a floating pill at the bottom right: `Saved Colleges (N)`.
4. Allow 1-click side-by-side comparison of up to 4 schools (Acceptance, SAT 25-75th, Avg Net Price, Size, Setting).

---

## 3. Engineering Protocols & Code Quality Standards

### Design System & Theme Rules
DESIGN.md describes the Geist foundation; the EZ-specific tokens live in `src/styles/global.css`:
- **Ink & canvas:** Oxford-navy ink `#0e1b3d` on cool paper `#f7f8fa` (dark: `#e9edf7` on `#0a0f1c`). Brand/link blue `#2d5bff`.
- **Tier colors (never reuse for anything else):** Reach `bg-reach` / `text-reach-ink`, Target `bg-target`, Safety `bg-safety`, plus `*-soft` tints and the `.tier-badge .tier-reach|tier-target|tier-safety` classes.
- **Signature device:** the middle-50% SAT range bar with a "you" marker — `rangeBarHtml()` in `src/lib/collegeCard.ts`. Use it wherever a college's SAT range appears.
- **Typography:** Geist Sans everywhere; `.display-xl`, `.display-lg`, `.heading-md` for headings; the `tnum` utility for numbers. Sentence case, no uppercase mono eyebrows.
- **Tailwind v4 cascade layers:** component classes (`.btn`, `.field`, `.option-card`, ...) live in `@layer components` so utilities such as `hidden` or `w-28` can override them. Never add unlayered component CSS. Shadows are `@utility` definitions so `hover:floating-shadow` works.

### Architecture Notes
- **One card renderer:** `renderCollegeCard()` (`src/lib/collegeCard.ts`) is used by `CollegeCard.astro` (server), the directory, and `CollegeBatchGrid` (load more). Change the card in one place only.
- **Languages (i18n):** English lives at the site root; Español, 日本語, Français, Deutsch, Português, 한국어 and Italiano live under `/es/`, `/ja/`, `/fr/`, `/de/`, `/pt/`, `/ko/`, `/it/`. Only the routes in `TRANSLATED_ROUTES` (`src/i18n/config.ts`: home, how-it-works, about, contact, the directory, and the SAT/GPA/majors/affordable/research/career hubs) exist in every language; college profiles, the SAT-bracket and major sub-pages, and legal pages stay English, and `localizeHref()` leaves links to them unprefixed. Page bodies live in `src/views/*View.astro` and render from the dictionary for the URL's language; `src/pages/<page>.astro` (English) and `src/pages/[lang]/...` just mount the view. All text is in `src/i18n/locales/<code>.ts` (same keys as `en.ts`: add a key to English first, then to every other file; `node` can run `.ts` directly if you want a parity script). Keys ending in `Html` are rendered with `set:html`; `{name}` placeholders are filled by `fmt()`. The quiz's result sentences are `MatchMessages` sets (`src/data/matchMessages.ts` for English, `src/i18n/match/<code>.ts` otherwise) passed into `rankColleges(prefs, colleges, 5, messages)`; the quiz script loads only the visitor's language. Client scripts receive their strings as JSON in a `data-i18n` attribute. College data text (descriptions, program names, highlights) is English-only, so non-English cards hide it (`card.showDataText: false`). `Layout.astro` emits hreflang alternates (all eight languages plus `x-default` → English) and `og:locale`; the sitemap lists the same alternates. The English homepage SEO copy must stay word for word: run the post-quiz text check after edits.
- **Directory** (`src/views/DirectoryView.astro`) is search + sort only. Search ranks name matches above city/state matches.
- **Directory data** is generated at build time by `src/pages/data/colleges.json.ts` from `src/data/colleges.ts` — do not hand-edit a static copy.
- **Admissions math** (`src/data/admissions.ts`) is shared by the quiz, directory, profile pages, and homepage chart. Under 25% admit is always Reach; under 50% is never Safety.
- **Art & design schools** (the last 23 records in `COLLEGES`, from `risd` to `uncsa`, added October 2026): admit rate, SAT/ACT, tuition, net price, and enrollment come from College Scorecard; "% get aid" is the IPEDS share of first-year students receiving any aid (2021, via the Urban Institute Education Data API — it returns 403 to Node's default client, so fetch it from PowerShell or a browser). `avgGpa` is the average GPA of enrolled freshmen each school reports on CollegeData.com (2024–25) for 17 of them; it stays 0 ("—", SAT-only comparison) for MassArt, MECA&D, CCAD, CalArts and ArtCenter (not reported) and Pratt (only a weighted 3.64 is reported). For colleges whose listed programs are at least 75% arts, `programCeiling()` in `matching.ts` caps arts claims by selectivity among art schools (top tier under 35% admit, otherwise one step below) instead of the research-university ceiling. "Similar colleges" on profiles compares program mixes by cosine similarity (`fieldMix` in `colleges/[id].astro`), so one arts program at a university doesn't match it to an art school. Program lists and highlights are hand-written from each school's own descriptions; there are no filler programs. California College of the Arts (closing after 2026–27), Montserrat (accreditation warning, no admission data), University of the Arts and PAFA (closed) were left out on purpose. No campus photos yet: they use the generic fallback.
- **Matching** (`src/data/matching.ts`): picks are chosen by **fit** (academics/major/cost/campus/priority at 35/25/20/10/10, `fitScore`) within each reach/target/safety slot, then shown by **match score** (28/21/17/8/6 plus a 20% admission outlook that is full from ~65% likelihood up, `preciseScore` → `overallScore`). The raw score is stretched ×1.4, then `setDisplayScores()` widens small gaps below the best pick (≤ 5 extra points, order preserved) and splits any rounding tie among the five headline picks. `test:matching` checks median top-5 spread ≥ 12 and no ties. GPA and SAT are weighted equally in `academicZ()`. Testing policy lives in `testPolicy()` in `src/data/admissions.ts` (`TEST_REQUIRED` set; California publics are test-blind) and is used by the quiz, profile pages, cards, SAT explore pages, and the compare window — update the set when colleges change policy. When the student doesn't share a home state, US publics are priced out-of-state. Weighted GPA averages above 4.0 are converted with `unweightedAvgGpa()` in `admissions.ts`. Students from outside the US are priced from published tuition + living costs unless a private college meets full need; prices abroad include a living-cost estimate. An unlisted major gets partial credit via `unlistedMajorScore()` because `popularMajors` only lists signature programs. Program-tier claims are capped by institutional selectivity; out-of-state and international prices are estimated; special-mission and non-English-taught colleges are flagged and kept out of the top five; US residents who leave location open only get common degree destinations abroad in their top five. Quiz-only refinements (the explore pages and profiles keep using `effectiveProgramTier()` and `priorityStrength()` unchanged, so their lists don't move): `quizMajors()` files architecture schools under arts instead of engineering; generic filler entries in `GENERIC_MAJOR_NAMES` ("Business & Management", "Health Sciences & Nursing"…) score 64 instead of a named program's 70; `isSpecialized()` treats a college as specialized only when its name says so (or it's in `SPECIALIZED_IDS`, or lists a single field), so comprehensive universities that list few programs still get credit for common fields; academic fit blends the combined z-score with each score's own fit (`academicFit()`), so far-above-on-SAT / below-on-GPA is not a "peer"; targets and safeties in the home state get +2 fit (+1 elsewhere in the home region when location is open), reaches never do. When assembling the five: an overqualified college never fills a target or reach slot; the campus setting is preferred before being relaxed (budget and size stay firm); if the first reach is a long shot (< 15%), the second goes to a more attainable reach; with location open, at most one pick is abroad (two for students outside the US), and students who chose International see English-taught programs first. These preferences give way before the student's budget and size do. Keep `/how-it-works/` in sync with any change.
- **SEO copy:** the homepage text after the quiz (article, benchmark table, quick-start steps, FAQ) is SEO copy written by the owner. Restyle it freely but do not reword it.
- **Brand mark:** the "EZ" square in `src/components/Logo.astro` (black with a white "EZ"; inverts to white with a black "EZ" in dark mode), mirrored in `public/favicon.svg`; regenerate `favicon.ico` and `apple-touch-icon.png` with `node scripts/generate-icons.mjs` and the share image with `node scripts/generate-og-image.mjs`.
- **Bundle size:** the 1.3 MB dataset is only loaded with a dynamic `import()`. Never import `COLLEGES` statically from a client `<script>`.

### Development Commands
- Start dev server: `astro dev --background`
- Run data integrity test: `npm run test:data`
- Run matching invariant tests: `npm run test:matching`
- Run production build: `npm run build` (on Windows inside OneDrive, if the build fails with "options.recursive is no longer supported", delete `dist/` and rebuild)
- Deploy to Cloudflare: `npm run deploy`

### Regression Checklist for Any New PR
- [ ] `npm run test:data` exits with code 0 (0 duplicate IDs, 0 duplicate names, 0 templated entries).
- [ ] `npm run test:matching` exits with code 0.
- [ ] `npm run build` succeeds and `node scripts/verify_internal_links.mjs` reports 0 broken links.
- [ ] Search works across university names, acronyms, aliases (Ivy, UC, CSU, SUNY, CUNY), and locations.
- [ ] Multi-select checkboxes function correctly without event propagation bugs.
- [ ] "Where Do I Stand?" uses `classifyTier()` from `src/data/admissions.ts`.
- [ ] Accessibility: all interactive elements have visible focus rings and valid `aria-label` / `title` attributes.
