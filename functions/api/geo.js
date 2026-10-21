// functions/api/geo.js - Cloudflare Pages Function: GET /api/geo returns {"country":"NL"}, the country Cloudflare
// matches to the visitor's IP address (null when it has none). ConsentBanner.astro uses it only to decide whether to
// show the cookie banner. Nothing is logged or stored here, and the answer must never be cached for other visitors.
// `wrangler pages deploy` (npm run deploy) picks this folder up from the project root; it is the site's only server code.

export function onRequestGet({ request }) {
  const country = request.cf && typeof request.cf.country === 'string' ? request.cf.country : null;
  return new Response(JSON.stringify({ country }), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex',
    },
  });
}
