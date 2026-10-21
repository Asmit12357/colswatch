// consent.ts - Who gets asked before Google Analytics may set cookies. Shared by the Consent Mode defaults in
// Layout.astro, ConsentBanner.astro and scripts/test_consent.mjs, so all three always agree.

/** Countries whose visitors must opt in first: the EEA (the 27 EU members plus Iceland, Liechtenstein and Norway), the
 *  UK and Switzerland, plus EU regions that have their own ISO code (Åland and France's overseas regions). Google's
 *  Consent Mode `region` setting and Cloudflare's `request.cf.country` both use ISO 3166-1 alpha-2 codes. */
export const CONSENT_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT',
  'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  'IS', 'LI', 'NO',
  'GB', 'CH',
  'AX', 'GF', 'GP', 'MQ', 'RE', 'YT', 'MF',
];

/** Time zones in Europe, and in EU regions outside it. A second signal that does not depend on the IP address: a
 *  visitor whose device clock is set to Europe is asked even when a VPN or travel puts their IP address elsewhere.
 *  It over-includes (Europe/Moscow, Europe/Istanbul), which only means asking a few visitors who need not be asked. */
export const EUROPE_TIME_ZONE = /^Europe\/|^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)$|^Indian\/(Reunion|Mayotte)$|^America\/(Guadeloupe|Martinique|Cayenne|Marigot)$/;

/** Whether to show the cookie banner, from the IP country (null when the lookup failed) and the device time zone.
 *  An unknown country (no answer, Cloudflare's "XX", or "T1" for Tor) asks too, so a failed lookup never hides the
 *  banner. Location only decides whether to ask; it never stands in for the visitor's answer. */
export function shouldAskConsent(country: string | null | undefined, timeZone: string): boolean {
  if (EUROPE_TIME_ZONE.test(timeZone)) return true;
  if (!country || !/^[A-Z]{2}$/.test(country) || country === 'XX') return true;
  return CONSENT_REGIONS.includes(country);
}
