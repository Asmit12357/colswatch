// collegeCard.ts - The one college card used everywhere: server-rendered pages, the directory's
// client-side filtering, and the explore pages' progressive "load more" grids.
// Keep it dependency-free (no dataset imports) so client bundles stay small.

import { classifyTier, hasSatRange, testPolicy, type Tier } from '../data/admissions';

/** Slim, serializable view of a college: what a card, filter, or sort needs. */
export interface CollegeCardItem {
  id: string;
  name: string;
  shortName: string;
  city: string;
  state: string;
  country: string;
  region: string;
  setting: string;
  type: string;
  sizeTier: string;
  undergrad: number;
  sat25: number;
  sat75: number;
  avgGpa: number;
  acceptanceRate: number;
  /** Yearly price shown on the card: average net price in the US, international tuition abroad. */
  price: number;
  priceKind: 'net' | 'intl';
  /** Comparable yearly cost for sorting: the price above, plus living costs for universities abroad. */
  sortPrice: number;
  majors: string[];
  description: string;
  tuitionNote: string;
  website: string;
  imageUrl: string;
  special: string;
  popularity: number;
}

export const SAT_SCALE_MIN = 800;
export const SAT_SCALE_MAX = 1600;
export const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=960&q=80';

export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatPrice(price: number): string {
  if (price <= 0) return '$0';
  if (price < 1000) return `$${price}`;
  return `$${(price / 1000).toFixed(price < 10000 ? 1 : 0).replace(/\.0$/, '')}k`;
}

export function locationLabel(item: Pick<CollegeCardItem, 'city' | 'state' | 'country'>): string {
  return `${item.city}, ${item.country && item.country !== 'United States' ? item.country : item.state}`;
}

const SETTING_LABELS: Record<string, string> = {
  urban: 'Urban',
  suburban: 'Suburban',
  'college-town': 'College town',
  rural: 'Rural',
};

export function settingLabel(setting: string): string {
  return SETTING_LABELS[setting] || setting;
}

function pct(value: number): number {
  return Math.min(100, Math.max(0, ((value - SAT_SCALE_MIN) / (SAT_SCALE_MAX - SAT_SCALE_MIN)) * 100));
}

/** The signature middle-50% bar. `you` adds the student's marker; `tier` colors the band. */
export function rangeBarHtml(sat25: number, sat75: number, options: { you?: number | null; tier?: Tier | null; label?: string } = {}): string {
  if (!hasSatRange({ sat25, sat75 })) {
    return `<p class="text-[13px] text-mute">No SAT range published — admissions are holistic.</p>`;
  }
  const left = pct(sat25);
  const width = Math.max(2, pct(sat75) - left);
  const you = options.you && options.you >= SAT_SCALE_MIN ? options.you : null;
  const label = options.label ?? `SAT middle 50%: ${sat25} to ${sat75}${you ? `; your score ${you}` : ''}`;
  return `
    <div class="range-bar" role="img" aria-label="${escapeHtml(label)}"${options.tier ? ` data-tier="${options.tier}"` : ''}>
      <span class="range-bar__band" style="left:${left.toFixed(2)}%;width:${width.toFixed(2)}%"></span>
      ${you ? `<span class="range-bar__you" style="left:${pct(you).toFixed(2)}%"></span>` : ''}
    </div>`;
}

export function tierBadgeHtml(tier: Tier | null | undefined): string {
  if (!tier) return '';
  return `<span class="tier-badge tier-${tier.toLowerCase()}">${tier}</span>`;
}

/**
 * Render a directory card. Pass `userSat` to show where the student lands
 * (marker on the range bar plus a Reach/Target/Safety badge).
 */
export function renderCollegeCard(item: CollegeCardItem, options: { userSat?: number | null; eager?: boolean } = {}): string {
  const userSat = options.userSat && options.userSat >= 400 && options.userSat <= 1600 ? options.userSat : null;
  // Test-blind colleges (UC, Cal State) ignore the SAT, so their old published ranges aren't shown or used.
  const testBlind = testPolicy(item) === 'blind';
  const tier = userSat && !testBlind ? classifyTier(item, userSat, null) : null;
  const hasSat = !testBlind && hasSatRange(item);
  const profileUrl = `/colleges/${encodeURIComponent(item.id)}/`;
  const priceCaption = item.priceKind === 'intl' ? 'Intl. tuition' : 'Avg. net price';

  return `
<article class="college-card group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-canvas-elevated whisper-shadow transition-shadow duration-200 hover:floating-shadow" data-college-card data-id="${escapeHtml(item.id)}">
  <div class="relative h-40 overflow-hidden bg-sunken">
    <img src="${escapeHtml(item.imageUrl)}" alt="" class="h-full w-full object-cover photo-soft transition-transform duration-500 ease-out group-hover:scale-[1.03]" loading="${options.eager ? 'eager' : 'lazy'}" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'" />
    <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
    <div class="absolute left-3 right-3 top-3 flex items-start justify-between gap-2">
      <div class="flex flex-wrap gap-1.5">
        <span class="rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-medium capitalize text-white backdrop-blur-md">${escapeHtml(item.type)}</span>
        <span class="rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-md">${escapeHtml(settingLabel(item.setting))}</span>
      </div>
      ${tierBadgeHtml(tier)}
    </div>
    <p class="absolute bottom-2.5 left-3 right-3 truncate text-[13px] font-medium text-white/95">${escapeHtml(locationLabel(item))}</p>
  </div>

  <div class="flex flex-1 flex-col p-5">
    <h3 class="text-[17px] font-semibold leading-snug tracking-tight text-ink">
      <a href="${profileUrl}" class="after:absolute after:inset-0 after:content-[''] focus:outline-none">${escapeHtml(item.name)}</a>
    </h3>
    ${item.special ? `<p class="mt-1.5"><span class="inline-flex rounded-full bg-warning-soft px-2 py-0.5 text-[11px] font-medium text-warning-deep">${escapeHtml(item.special)}</span></p>` : ''}
    <p class="mt-2 line-clamp-2 text-[13px] leading-relaxed text-mute">${escapeHtml(item.description)}</p>

    <div class="mt-4">
      <div class="mb-2 flex items-baseline justify-between text-[13px]">
        <span class="text-mute">SAT middle 50%</span>
        <span class="font-medium tnum text-ink">${hasSat ? `${item.sat25}–${item.sat75}` : testBlind ? 'Not considered' : '—'}</span>
      </div>
      ${testBlind
        ? '<p class="text-[13px] text-mute">Test-blind: admission rests on grades and coursework, not SAT or ACT scores.</p>'
        : rangeBarHtml(item.sat25, item.sat75, { you: userSat, tier })}
    </div>

    <dl class="mt-4 grid grid-cols-2 gap-3 border-t border-hairline pt-4 text-[13px]">
      <div>
        <dt class="text-mute">Admit rate</dt>
        <dd class="mt-0.5 text-base font-semibold tnum text-ink">${item.acceptanceRate}%</dd>
      </div>
      <div>
        <dt class="text-mute">${priceCaption}</dt>
        <dd class="mt-0.5 text-base font-semibold tnum text-ink">${formatPrice(item.price)}<span class="text-[13px] font-normal text-mute">/yr</span></dd>
      </div>
    </dl>
    ${item.tuitionNote ? `<p class="mt-3 line-clamp-2 rounded-lg bg-sunken px-3 py-2 text-[12px] leading-snug text-body">${escapeHtml(item.tuitionNote)}</p>` : ''}

    <div class="relative z-10 mt-auto flex items-center justify-between gap-2 pt-4">
      <button type="button" data-compare-add="${escapeHtml(item.id)}" class="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3 py-1.5 text-[13px] font-medium text-body transition-colors hover:border-link hover:text-link">
        <svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v14m-7-7h14"/></svg>
        Compare
      </button>
      <a href="${escapeHtml(item.website)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[13px] font-medium text-mute transition-colors hover:text-ink">
        Official site
        <svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
        <span class="sr-only">for ${escapeHtml(item.name)} (opens in a new tab)</span>
      </a>
    </div>
  </div>
</article>`;
}
