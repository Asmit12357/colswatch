// scripts/generate-og-image.mjs - Renders public/og-image.png (1200x630) for social sharing.
// Run with: node scripts/generate-og-image.mjs
import sharp from 'sharp';

// The brand's range-chart motif: middle-50% bars cut by a "you" line at x = 870.
const bars = [
  { x: 905, w: 150, color: '#ff8a4c' },
  { x: 885, w: 190, color: '#ff8a4c' },
  { x: 800, w: 190, color: '#7392ff' },
  { x: 760, w: 220, color: '#7392ff' },
  { x: 705, w: 230, color: '#7392ff' },
  { x: 640, w: 200, color: '#3dd68c' },
  { x: 600, w: 180, color: '#3dd68c' },
];

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#0e1b3d"/>
  <rect x="560" y="0" width="640" height="630" fill="#111f47"/>

  <g transform="translate(80 80)">
    <rect width="44" height="44" rx="11" fill="#ffffff" fill-opacity="0.08"/>
    <rect x="25" y="10" width="12" height="5.5" rx="2.75" fill="#ff8a4c"/>
    <rect x="12" y="19.5" width="20" height="5.5" rx="2.75" fill="#7392ff"/>
    <rect x="7" y="29" width="12" height="5.5" rx="2.75" fill="#3dd68c"/>
    <rect x="20.5" y="6" width="3" height="32" rx="1.5" fill="#ffffff"/>
    <text x="60" y="30" fill="#ffffff" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="24" font-weight="600">EZ College Finder</text>
  </g>

  <text fill="#ffffff" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="62" font-weight="700" letter-spacing="-2">
    <tspan x="80" y="250">Find the college</tspan>
    <tspan x="80" y="325">that actually</tspan>
    <tspan x="80" y="400">fits you.</tspan>
  </text>
  <text x="80" y="470" fill="#b0b9cc" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="24">Free 7-question match quiz</text>
  <text x="80" y="506" fill="#b0b9cc" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="24">1,000+ colleges, real net prices</text>

  ${bars.map((b, i) => `<rect x="${b.x - 0}" y="${150 + i * 48}" width="${b.w}" height="18" rx="9" fill="${b.color}"/>`).join('\n  ')}
  <rect x="868" y="120" width="4" height="372" rx="2" fill="#ffffff"/>
  <rect x="838" y="88" width="64" height="26" rx="13" fill="#ffffff"/>
  <text x="870" y="106" text-anchor="middle" fill="#0e1b3d" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="15" font-weight="700">You</text>

  <g font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="18" font-weight="600">
    <rect x="610" y="530" width="104" height="34" rx="17" fill="#3a1d0f"/>
    <circle cx="632" cy="547" r="5" fill="#ff8a4c"/>
    <text x="645" y="553" fill="#ffa877">Reach</text>
    <rect x="726" y="530" width="112" height="34" rx="17" fill="#18234a"/>
    <circle cx="748" cy="547" r="5" fill="#7392ff"/>
    <text x="761" y="553" fill="#9aafff">Target</text>
    <rect x="850" y="530" width="112" height="34" rx="17" fill="#0f2e20"/>
    <circle cx="872" cy="547" r="5" fill="#3dd68c"/>
    <text x="885" y="553" fill="#6ae6a8">Safety</text>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile('public/og-image.png');
console.log('Wrote public/og-image.png');
