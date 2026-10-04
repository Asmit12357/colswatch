// i18n/index.ts - Dictionary lookup and string helpers for pages and components (server side).
import { en, type Dict } from './locales/en';
import { es } from './locales/es';
import { ja } from './locales/ja';
import { fr } from './locales/fr';
import { de } from './locales/de';
import { pt } from './locales/pt';
import { ko } from './locales/ko';
import { it } from './locales/it';
import { DEFAULT_LOCALE, LOCALE_META, splitPath, type Locale } from './config';

export type { Dict };
export * from './config';

const DICTS: Record<Locale, Dict> = { en, es, ja, fr, de, pt, ko, it };

export function getDict(lang: Locale): Dict {
  return DICTS[lang] || DICTS[DEFAULT_LOCALE];
}

/** The language of the page being rendered, from its URL. */
export function langFromUrl(url: URL): Locale {
  return splitPath(url.pathname).lang;
}

/** Fill "{name}" placeholders. Missing values are left as-is so mistakes are visible. */
export function fmt(template: string, values: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key]) : match));
}

export function htmlLang(lang: Locale): string {
  return LOCALE_META[lang].tag;
}

/** The labels a college card needs, in `lang` (serializable, so client scripts can reuse them). */
export function cardLabels(lang: Locale): import('../lib/collegeCard').CardLabels {
  const t = getDict(lang);
  return {
    tag: LOCALE_META[lang].tag,
    satMiddle: t.card.satMiddle,
    notConsidered: t.card.notConsidered,
    testBlindNote: t.card.testBlindNote,
    admitRate: t.card.admitRate,
    intlTuition: t.card.intlTuition,
    avgNetPrice: t.card.avgNetPrice,
    perYear: t.card.perYear,
    compare: t.card.compare,
    officialSite: t.card.officialSite,
    officialSiteFor: t.card.officialSiteFor,
    noSatRange: t.card.noSatRange,
    rangeAria: t.card.rangeAria,
    rangeAriaYou: t.card.rangeAriaYou,
    showDataText: t.card.showDataText,
    tiers: t.names.tiers,
    settings: t.names.settings,
    types: t.names.types,
    special: t.names.special,
  };
}
