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
Follow [DESIGN.md](file:///C:/Users/Asmit/OneDrive/Desktop/ezcollegefinder.com/DESIGN.md) strictly:
- **Canvas:** `bg-canvas` (`#09090b` dark or `#fafafa` light), `bg-canvas-elevated` (`#18181b` / `#ffffff`).
- **Borders:** `border-hairline` (`rgba(255,255,255,0.08)` / `rgba(0,0,0,0.08)`).
- **Typography:** `@fontsource/geist-sans` for interface, `@fontsource/geist-mono` for metrics, stats, and badges.
- **Tailwind:** Tailwind CSS v4 is used with `@theme`. Do not create obsolete Tailwind v3 configuration files.

### Development Commands
- Start dev server: `astro dev --background`
- Run data integrity test: `npm run test:data`
- Run production build: `npm run build`
- Deploy to Cloudflare: `npm run deploy`

### Regression Checklist for Any New PR
- [ ] `npm run test:data` exits with code 0 (0 duplicate IDs, 0 duplicate names, 0 templated entries).
- [ ] `npm run build` compiles 36+ static routes without type errors or broken links.
- [ ] Search works across university names, acronyms, and locations.
- [ ] Multi-select checkboxes function correctly without event propagation bugs.
- [ ] "Where Do I Stand?" correctly calculates Reach/Target/Safety bands.
- [ ] Accessibility: all interactive elements have visible focus rings and valid `aria-label` / `title` attributes.
