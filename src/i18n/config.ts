// i18n/config.ts - Languages, translated routes, and URL helpers.
// English lives at the site root (no prefix); every other language lives under /<code>/.
// Only the routes in TRANSLATED_ROUTES exist in other languages: everything else (college profiles,
// explore sub-pages, legal pages) is English-only, and links to it stay unprefixed.

export const DEFAULT_LOCALE = 'en';
export const LOCALES = ['en', 'es', 'ja', 'fr', 'de', 'pt', 'ko', 'it'] as const;
export type Locale = (typeof LOCALES)[number];
export const OTHER_LOCALES = LOCALES.filter(l => l !== DEFAULT_LOCALE) as Exclude<Locale, 'en'>[];

export interface LocaleMeta {
  /** Name of the language in that language, for the language menu. */
  name: string;
  /** BCP 47 tag for <html lang>, hreflang, and number formatting. */
  tag: string;
  /** Open Graph locale. */
  og: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { name: 'English', tag: 'en', og: 'en_US' },
  es: { name: 'Español', tag: 'es', og: 'es_ES' },
  ja: { name: '日本語', tag: 'ja', og: 'ja_JP' },
  fr: { name: 'Français', tag: 'fr', og: 'fr_FR' },
  de: { name: 'Deutsch', tag: 'de', og: 'de_DE' },
  pt: { name: 'Português', tag: 'pt', og: 'pt_BR' },
  ko: { name: '한국어', tag: 'ko', og: 'ko_KR' },
  it: { name: 'Italiano', tag: 'it', og: 'it_IT' },
};

/** Routes that exist in every language (with trailing slashes, as the site uses). */
export const TRANSLATED_ROUTES = [
  '/',
  '/how-it-works/',
  '/about/',
  '/contact/',
  '/colleges/',
  '/explore/sat/',
  '/explore/gpa/',
  '/explore/majors/',
  '/explore/affordable/',
  '/explore/research/',
  '/explore/career/',
] as const;

const TRANSLATED = new Set<string>(TRANSLATED_ROUTES);

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

/** Split a pathname into its language and the language-neutral route ("/es/about/" → es, "/about/"). */
export function splitPath(pathname: string): { lang: Locale; route: string } {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const first = path.split('/')[1];
  if (isLocale(first) && first !== DEFAULT_LOCALE) {
    return { lang: first, route: path.slice(first.length + 1) || '/' };
  }
  return { lang: DEFAULT_LOCALE, route: path };
}

export function isTranslatedRoute(route: string): boolean {
  return TRANSLATED.has(route);
}

/**
 * The URL of `href` in `lang`. Only translated routes get a language prefix; anchors and
 * query strings are kept ("/#matcher" → "/es/#matcher"). External and English-only links pass through.
 */
export function localizeHref(href: string, lang: Locale): string {
  if (lang === DEFAULT_LOCALE || !href.startsWith('/') || href.startsWith('//')) return href;
  const match = href.match(/^([^?#]*)(.*)$/);
  const path = match?.[1] || '/';
  const rest = match?.[2] || '';
  const route = path.endsWith('/') ? path : `${path}/`;
  return isTranslatedRoute(route) ? `/${lang}${route}${rest}` : href;
}

/** The address of a translated route in each language, for hreflang and the language menu. */
export function routeUrl(route: string, lang: Locale): string {
  return lang === DEFAULT_LOCALE ? route : `/${lang}${route}`;
}

/** Locale-aware integer formatting ("1,019" in English, "1.019" in German). */
export function formatNumber(n: number, lang: Locale): string {
  return new Intl.NumberFormat(LOCALE_META[lang].tag).format(n);
}
