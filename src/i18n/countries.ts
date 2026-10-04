// i18n/countries.ts - Country names in the visitor's language. The dataset stores English
// country names; this maps them to ISO codes so Intl.DisplayNames can translate them.
// Dependency-free so client scripts (cards, compare) can use it too.

const COUNTRY_CODES: Record<string, string> = {
  'United States': 'US', 'United Kingdom': 'GB', Canada: 'CA', Germany: 'DE', Australia: 'AU', France: 'FR',
  Italy: 'IT', India: 'IN', Japan: 'JP', Spain: 'ES', Netherlands: 'NL', Switzerland: 'CH', 'South Korea': 'KR',
  Ireland: 'IE', 'New Zealand': 'NZ', Austria: 'AT', Sweden: 'SE', Belgium: 'BE', 'Hong Kong': 'HK', Singapore: 'SG',
  Taiwan: 'TW', Qatar: 'QA', Denmark: 'DK', Norway: 'NO', 'United Arab Emirates': 'AE', Israel: 'IL', Finland: 'FI',
  Czechia: 'CZ', Hungary: 'HU', Mexico: 'MX', 'South Africa': 'ZA', Poland: 'PL', 'Saudi Arabia': 'SA',
  Colombia: 'CO', Chile: 'CL', Brazil: 'BR', Argentina: 'AR', Lebanon: 'LB', Egypt: 'EG', Ghana: 'GH',
  Rwanda: 'RW', Peru: 'PE', China: 'CN', Malaysia: 'MY', Turkey: 'TR',
};

const cache = new Map<string, Intl.DisplayNames | null>();

/** The country's name in `tag` (a BCP 47 language tag); English input passes through for "en". */
export function countryName(name: string, tag: string): string {
  if (!name || tag === 'en') return name;
  const code = COUNTRY_CODES[name];
  if (!code) return name;
  let names = cache.get(tag);
  if (names === undefined) {
    try {
      names = new Intl.DisplayNames([tag], { type: 'region' });
    } catch {
      names = null;
    }
    cache.set(tag, names);
  }
  return names?.of(code) || name;
}
