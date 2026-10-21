// scripts/test_consent.mjs - Cookie banner, Consent Mode v2 and GA4 checks. Run after `npm run build` with:
//   npm run test:consent
// 1. The rules in src/lib/consent.ts and the /api/geo Pages Function (functions/api/geo.js).
// 2. Every built page: one Google tag, consent defaults before gtag.js, one banner, no ad code.
// 3. Real Microsoft Edge (playwright-core; set CONSENT_TEST_BROWSER=chrome to use Chrome) against dist/ served
//    locally. The real gtag.js loads from Google; its Analytics hits are captured and answered here, so the tests add
//    nothing to the GA4 property. /api/geo is answered by the real function with the country each scenario sets, as
//    Cloudflare would. Google's own IP region lookup sees the tester's real address, so hit consent states are only
//    asserted where the device time zone (which the test controls) decides them.
import { createServer } from 'node:http';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { CONSENT_REGIONS, EUROPE_TIME_ZONE, shouldAskConsent } from '../src/lib/consent.ts';
import { onRequestGet } from '../functions/api/geo.js';

const DIST = resolve(process.env.CONSENT_TEST_DIST || 'dist');   // another build folder, e.g. an older commit's
const GA_ID = 'G-FL3373EDJ7';
const AD_HOSTS = /googlesyndication\.com|doubleclick\.net|googleadservices\.com|adservice\.google\.|adsbygoogle|fundingchoicesmessages\.google\.com|amazon-adsystem\.com|connect\.facebook\.net|ads-twitter\.com|taboola|outbrain/;
const LANGS = ['', 'es', 'ja', 'fr', 'de', 'pt', 'ko', 'it'];

let failures = 0;
let checks = 0;
function check(condition, message) {
  checks++;
  if (!condition) {
    failures++;
    console.error('FAIL:', message);
  }
}

// ── 1. Rules and the location function ──
const EEA_UK_CH = ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'];
for (const c of EEA_UK_CH) check(CONSENT_REGIONS.includes(c), `CONSENT_REGIONS is missing ${c}`);
check(new Set(CONSENT_REGIONS).size === CONSENT_REGIONS.length, 'CONSENT_REGIONS has duplicates');
check(CONSENT_REGIONS.every(c => /^[A-Z]{2}$/.test(c)), 'CONSENT_REGIONS holds a code that is not ISO alpha-2');
for (const tz of ['Europe/Amsterdam', 'Europe/London', 'Europe/Zurich', 'Atlantic/Canary', 'Atlantic/Reykjavik', 'Indian/Reunion']) check(EUROPE_TIME_ZONE.test(tz), `${tz} should count as Europe`);
for (const tz of ['Asia/Kolkata', 'Asia/Calcutta', 'America/New_York', 'Australia/Sydney', '']) check(!EUROPE_TIME_ZONE.test(tz), `${tz || '(empty)'} should not count as Europe`);
const askCases = [
  ['NL', 'Asia/Kolkata', true, 'Dutch IP address, Indian clock (a VPN)'],
  ['US', 'Europe/Paris', true, 'US IP address, European clock'],
  ['US', 'America/New_York', false, 'US visitor'],
  ['IN', 'Asia/Kolkata', false, 'Indian visitor'],
  [null, 'America/New_York', true, 'failed lookup'],
  [undefined, '', true, 'failed lookup, no time zone'],
  ['XX', 'America/New_York', true, 'Cloudflare unknown country'],
  ['T1', 'America/New_York', true, 'Tor'],
  ['nl', 'America/New_York', true, 'malformed country'],
  ['GB', 'America/New_York', true, 'UK'],
  ['CH', 'America/New_York', true, 'Switzerland'],
  ['RE', 'Indian/Mauritius', true, 'Réunion (EU)'],
];
for (const [country, tz, want, label] of askCases) check(shouldAskConsent(country, tz) === want, `shouldAskConsent: ${label} should be ${want}`);

async function geoBody(cf) {
  const res = onRequestGet({ request: cf ? { cf } : {} });
  return { status: res.status, cache: res.headers.get('cache-control'), type: res.headers.get('content-type'), body: await res.json() };
}
{
  const nl = await geoBody({ country: 'NL' });
  check(nl.status === 200 && nl.body.country === 'NL', '/api/geo returns the Cloudflare country');
  check(nl.cache === 'no-store', '/api/geo must not be cached');
  check(/^application\/json/.test(nl.type), '/api/geo answers JSON');
  check((await geoBody(null)).body.country === null, '/api/geo returns null without Cloudflare data');
  check((await geoBody({ country: 42 })).body.country === null, '/api/geo ignores a non-string country');
}
const functionFiles = existsSync('functions') ? readdirSync('functions', { recursive: true }).filter(f => /\.(js|ts|mjs)$/.test(String(f))) : [];
check(functionFiles.length === 1, `functions/ should hold only api/geo.js, found: ${functionFiles.join(', ')}`);

// ── 2. Every built page ──
if (!existsSync(join(DIST, 'index.html'))) {
  console.error('dist/ is missing: run `npm run build` first.');
  process.exit(1);
}
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.html') ? [join(d, e.name)] : []);
let tagged = 0;
for (const file of walk(DIST)) {
  const rel = relative(DIST, file);
  const html = readFileSync(file, 'utf8');
  if (/http-equiv="refresh"/.test(html)) {
    check(!html.includes('googletagmanager'), `${rel}: redirect page should not load the Google tag`);
    continue;
  }
  tagged++;
  const tags = html.match(/googletagmanager\.com\/gtag\/js\?id=[\w-]+/g) || [];
  check(tags.length === 1 && tags[0].endsWith(GA_ID), `${rel}: expected one gtag.js for ${GA_ID}, found ${tags.join(', ') || 'none'}`);
  const configs = html.match(/gtag\('config', '([\w-]+)'\)/g) || [];
  check(configs.length === 1 && configs[0].includes(GA_ID), `${rel}: expected one gtag config for ${GA_ID}, found ${configs.length}`);
  const firstDefault = html.indexOf("gtag('consent', 'default'");
  const tagAt = html.indexOf('googletagmanager.com/gtag/js');
  check(firstDefault > 0 && firstDefault < tagAt && firstDefault < html.indexOf("gtag('config'"), `${rel}: consent defaults must come before gtag.js and config`);
  check(html.indexOf("gtag('consent'") > html.indexOf('<meta charset') && tagAt < html.indexOf('</head>'), `${rel}: Google tag must sit in <head>`);
  const regions = html.match(/const consentRegions = (\[[^\]]*\]);/);
  check(regions && JSON.stringify(JSON.parse(regions[1])) === JSON.stringify(CONSENT_REGIONS), `${rel}: region list in the head differs from CONSENT_REGIONS`);
  check((html.match(/id="consent-banner"/g) || []).length === 1, `${rel}: expected exactly one consent banner`);
  check(!AD_HOSTS.test(html), `${rel}: contains advertising code`);
}
check(tagged > 1000, `expected 1,000+ pages with the Google tag, found ${tagged}`);
for (const f of readdirSync(join(DIST, '_astro')).filter(f => f.endsWith('.js'))) {
  check(!AD_HOSTS.test(readFileSync(join(DIST, '_astro', f), 'utf8')), `_astro/${f}: contains advertising code`);
}

// ── 3. Real browser ──
let geo = { country: 'NL' };       // what /api/geo answers: { country } | 'error' | 'hang'
const hanging = [];
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.xml': 'application/xml', '.txt': 'text/plain', '.woff2': 'font/woff2', '.woff': 'font/woff' };
const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path === '/api/geo') {
    if (geo === 'hang') { hanging.push(res); return; }
    if (geo === 'error') { res.writeHead(500).end('error'); return; }
    const r = onRequestGet({ request: { cf: geo } });
    res.writeHead(r.status, Object.fromEntries(r.headers)).end(await r.text());
    return;
  }
  let file = join(DIST, path);
  if (!file.startsWith(DIST)) { res.writeHead(403).end(); return; }
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith('/')) { res.writeHead(301, { location: path + '/' }).end(); return; }
    file = join(file, 'index.html');
  }
  if (!existsSync(file)) { res.writeHead(404, { 'content-type': TYPES['.html'] }).end(readFileSync(join(DIST, '404.html'))); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' }).end(readFileSync(file));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({ channel: process.env.CONSENT_TEST_BROWSER || 'msedge', headless: true });
const adRequests = [];
const pageErrors = [];

async function open({ timezoneId, viewport = { width: 1280, height: 800 } }) {
  const context = await browser.newContext({ timezoneId, viewport });
  const hits = [];
  const requests = [];
  await context.route(/^https:\/\/([\w-]+\.)*(google-analytics\.com|analytics\.google\.com)\/g\/collect/, route => {
    hits.push(new URL(route.request().url()));
    route.fulfill({ status: 204 });
  });
  context.on('request', r => {
    requests.push(r.url());
    if (AD_HOSTS.test(r.url())) adRequests.push(r.url());
  });
  const page = await context.newPage();
  page.on('pageerror', e => pageErrors.push(`${timezoneId}: ${e.message}`));
  const cdp = await context.newCDPSession(page);
  await cdp.send('Emulation.setScrollbarsHidden', { hidden: true });
  return { context, page, hits, requests };
}

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, timeout = 8000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) { if (await fn()) return true; await sleep(100); }
  return false;
}
const bannerShown = page => page.evaluate(() => !document.getElementById('consent-banner').hidden);
const waitBanner = page => waitFor(() => bannerShown(page), 4000);
const stored = page => page.evaluate(() => localStorage.getItem('ez_consent'));
const gaCookies = async ctx => (await ctx.cookies()).filter(c => /^_ga(_|$)/.test(c.name)).map(c => c.name);
const consentCommands = page => page.evaluate(() => dataLayer.filter(a => a && typeof a === 'object' && 'length' in a && a[0] === 'consent').map(a => ({ kind: a[1], ...a[2] })));
const gtagCommands = page => page.evaluate(() => dataLayer.filter(a => a && typeof a === 'object' && 'length' in a).map(a => a[0]));
/** Consent state of the next Analytics hit after `from` hits: "G100" = both denied, "G101" = analytics only. */
async function nextHitGcs(s, from) {
  await waitFor(() => s.hits.length > from, 10000);
  return s.hits[from] ? s.hits[from].searchParams.get('gcs') : 'no hit';
}
const ALL_DENIED = { ad_storage: 'denied', analytics_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
const same = (a, b) => Object.keys(b).every(k => a && a[k] === b[k]);

try {
  // 3a. VPN in the Netherlands, device clock in India: the case the old time-zone-only banner missed.
  {
    geo = { country: 'NL' };
    const s = await open({ timezoneId: 'Asia/Kolkata' });
    await s.page.goto(BASE + '/about/');
    check(await waitBanner(s.page), 'NL IP + India clock: banner should show');
    check(s.requests.filter(u => u.endsWith('/api/geo')).length === 1, 'NL IP + India clock: one location lookup');
    const cmds = await consentCommands(s.page);
    check(cmds[0]?.kind === 'default' && same(cmds[0], ALL_DENIED) && cmds[0].wait_for_update === 500 && JSON.stringify(cmds[0].region) === JSON.stringify(CONSENT_REGIONS), 'first default: all denied for CONSENT_REGIONS, wait_for_update 500');
    check(cmds[1]?.kind === 'default' && !cmds[1].region && cmds[1].analytics_storage === 'granted' && cmds[1].ad_storage === 'denied' && cmds[1].ad_user_data === 'denied' && cmds[1].ad_personalization === 'denied', 'non-European clock: global default grants analytics only');
    const order = await gtagCommands(s.page);
    check(order.indexOf('consent') === 0 && order.lastIndexOf('consent') < order.indexOf('js') && order.indexOf('js') < order.indexOf('config'), `consent defaults must precede js and config: ${order.join(',')}`);
    check(order.filter(c => c === 'config').length === 1, 'GA4 configured once');
    check(await waitFor(() => s.page.evaluate(id => !!(window.google_tag_manager && window.google_tag_manager[id]), GA_ID)), 'real gtag.js loaded and registered G-FL3373EDJ7');
    check(s.requests.filter(u => u.includes('googletagmanager.com/gtag/js')).length === 1, 'gtag.js requested once per page');
    check((await s.page.evaluate(() => Object.keys(window.google_tag_manager || {}).filter(k => /^(G|GT|AW|GTM)-/.test(k)))).join() === GA_ID, 'no other Google tag IDs on the page');
    await s.context.close();
  }

  // 3b. Netherlands with a European clock: accept, reload, navigate, change to decline, reload, navigate.
  {
    geo = { country: 'NL' };
    const s = await open({ timezoneId: 'Europe/Amsterdam' });
    await s.page.goto(BASE + '/about/');
    check(await waitBanner(s.page), 'European clock: banner should show');
    check(!s.requests.some(u => u.endsWith('/api/geo')), 'European clock: banner shows without a location lookup');
    check(same((await consentCommands(s.page))[1], ALL_DENIED), 'European clock: global default denies all four signals');
    check(await nextHitGcs(s, 0) === 'G100', 'before a choice: hits carry no consent (G100)');
    check((await gaCookies(s.context)).length === 0, 'before a choice: no _ga cookies');
    check(await stored(s.page) === null, 'before a choice: nothing stored');

    await s.page.focus('[data-consent="granted"]');
    await s.page.keyboard.press('Enter');
    check(!(await bannerShown(s.page)), 'accept (keyboard): banner hides');
    check(await stored(s.page) === 'granted', 'accept: "granted" stored');
    const afterAccept = (await consentCommands(s.page)).at(-1);
    check(afterAccept.kind === 'update' && afterAccept.analytics_storage === 'granted' && !afterAccept.ad_storage && !afterAccept.ad_user_data && !afterAccept.ad_personalization, 'accept: grants analytics_storage only');
    check(await waitFor(async () => (await gaCookies(s.context)).includes('_ga')), 'accept: _ga cookie set');

    let n = s.hits.length;
    await s.page.reload();
    await sleep(3000);
    check(!(await bannerShown(s.page)), 'after accept, reload: banner stays hidden');
    check((await consentCommands(s.page)).some(c => c.kind === 'update' && c.analytics_storage === 'granted'), 'after accept, reload: choice replayed');
    check(await nextHitGcs(s, n) === 'G101', 'after accept, reload: hit has analytics granted, ads denied (G101)');

    n = s.hits.length;
    await s.page.goto(BASE + '/colleges/');
    await sleep(1500);
    check(!(await bannerShown(s.page)), 'after accept, next page: banner hidden');
    check(await nextHitGcs(s, n) === 'G101', 'after accept, next page: G101');

    await s.page.goto(BASE + '/privacy/');
    await s.page.click('[data-consent-open]');
    check(await bannerShown(s.page), 'privacy page: "Change my cookie choice" reopens the banner');
    await s.page.click('[data-consent="denied"]');
    check(await stored(s.page) === 'denied', 'withdraw: "denied" stored');
    check(same((await consentCommands(s.page)).at(-1), ALL_DENIED), 'withdraw: all four signals denied');
    check((await gaCookies(s.context)).length === 0, 'withdraw: _ga cookies deleted');

    n = s.hits.length;
    await s.page.reload();
    await sleep(3000);
    check(!(await bannerShown(s.page)), 'after withdraw, reload: banner hidden');
    check(await nextHitGcs(s, n) === 'G100', 'after withdraw, reload: G100');
    check((await gaCookies(s.context)).length === 0, 'after withdraw, reload: still no _ga cookies');

    n = s.hits.length;
    await s.page.goto(BASE + '/es/');
    await sleep(1500);
    check(!(await bannerShown(s.page)), 'after withdraw, translated page: banner hidden');
    check(await nextHitGcs(s, n) === 'G100', 'after withdraw, translated page: G100');
    await s.context.close();
  }

  // 3c. Germany: reject on the first visit, using only the keyboard.
  {
    geo = { country: 'DE' };
    const s = await open({ timezoneId: 'Europe/Berlin' });
    await s.page.goto(BASE + '/');
    check(await waitBanner(s.page), 'Germany: banner should show');
    await s.page.keyboard.press('Shift+Tab');
    const last = await s.page.evaluate(() => document.activeElement?.getAttribute('data-consent'));
    await s.page.keyboard.press('Shift+Tab');
    const before = await s.page.evaluate(() => document.activeElement?.getAttribute('data-consent'));
    check(last === 'denied' && before === 'granted', `keyboard: both banner buttons are reachable (got ${before}, ${last})`);
    await s.page.keyboard.press('Tab');
    await s.page.keyboard.press('Enter');
    check(await stored(s.page) === 'denied', 'reject (keyboard): "denied" stored');
    check(!(await bannerShown(s.page)), 'reject: banner hides');
    check((await gaCookies(s.context)).length === 0, 'reject: no _ga cookies');
    const n = s.hits.length;
    await s.page.reload();
    await sleep(3000);
    check(!(await bannerShown(s.page)), 'after reject, reload: banner hidden');
    check(await nextHitGcs(s, n) === 'G100', 'after reject, reload: G100');
    await s.context.close();
  }

  // 3d. Location lookup fails or is inconclusive: the banner must still show.
  for (const [mode, label] of [['error', 'server error'], ['hang', 'no answer (timeout)'], ['abort', 'network failure'], [{}, 'no country'], [{ country: 'XX' }, 'unknown country'], [{ country: 'T1' }, 'Tor']]) {
    geo = mode === 'abort' ? { country: 'US' } : mode;
    const s = await open({ timezoneId: 'America/New_York' });
    if (mode === 'abort') await s.page.route('**/api/geo', route => route.abort());
    await s.page.goto(BASE + '/about/');
    check(await waitFor(() => bannerShown(s.page), 5000), `location lookup ${label}: banner should still show`);
    await s.context.close();
  }
  for (const res of hanging.splice(0)) res.end();

  // 3e. United States: no banner, but the choice can still be made on the privacy page.
  {
    geo = { country: 'US' };
    const s = await open({ timezoneId: 'America/New_York' });
    await s.page.goto(BASE + '/about/');
    await sleep(3000);
    check(!(await bannerShown(s.page)), 'US visitor: no banner');
    check((await consentCommands(s.page))[1]?.analytics_storage === 'granted', 'US visitor: analytics on by default');
    await s.page.goto(BASE + '/privacy/');
    await sleep(500);
    await s.page.click('[data-consent-open]');
    check(await bannerShown(s.page), 'US visitor: privacy page reopens the banner');
    await s.page.click('[data-consent="denied"]');
    check(await stored(s.page) === 'denied', 'US visitor: can turn analytics off');
    await s.context.close();
  }

  // 3f. Phone widths in all 8 languages: the banner fits, its buttons are readable and big enough to tap.
  for (const width of [320, 375]) {
    for (const lang of LANGS) {
      geo = { country: 'FR' };
      const s = await open({ timezoneId: 'Europe/Paris', viewport: { width, height: 640 } });
      await s.page.goto(`${BASE}/${lang ? lang + '/' : ''}`);
      const where = `${width}px /${lang}`;
      check(await waitBanner(s.page), `${where}: banner should show`);
      const m = await s.page.evaluate(() => {
        const b = document.getElementById('consent-banner');
        const r = b.getBoundingClientRect();
        const buttons = [...b.querySelectorAll('button')].map(el => {
          const q = el.getBoundingClientRect();
          return { text: el.textContent.trim(), h: q.height, left: q.left, right: q.right };
        });
        return { left: r.left, right: r.right, bottom: r.bottom, height: r.height, vw: innerWidth, vh: innerHeight, scroll: document.documentElement.scrollWidth, label: b.getAttribute('aria-label'), buttons, link: !!b.querySelector('a[href="/privacy/"]') };
      });
      check(m.left >= 0 && m.right <= m.vw && m.bottom <= m.vh, `${where}: banner inside the viewport`);
      check(m.scroll <= m.vw, `${where}: page scrolls sideways (${m.scroll}px)`);
      check(m.height <= m.vh / 2, `${where}: banner covers more than half the screen (${Math.round(m.height)}px)`);
      check(!!m.label, `${where}: banner has an accessible name`);
      check(m.link, `${where}: banner links to the privacy policy`);
      check(m.buttons.length === 2 && m.buttons.every(b => b.text && b.h >= 24 && b.left >= 0 && b.right <= m.vw), `${where}: both buttons labelled, at least 24px tall, on screen`);
      await s.context.close();
    }
  }

  check(adRequests.length === 0, `advertising requests made: ${[...new Set(adRequests)].slice(0, 3).join(', ')}`);
  check(pageErrors.length === 0, `JavaScript errors: ${pageErrors.slice(0, 3).join(' | ')}`);
} finally {
  await browser.close();
  for (const res of hanging) res.end();
  server.close();
}

console.log(`Consent tests: ${checks - failures}/${checks} checks passed (${tagged} pages with the Google tag, real browser: ${process.env.CONSENT_TEST_BROWSER || 'msedge'}).`);
process.exit(failures ? 1 : 0);
