import sharp from 'sharp';
import fs from 'node:fs';

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#09090b"/>
      <stop offset="50%" stop-color="#121216"/>
      <stop offset="100%" stop-color="#18181b"/>
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#007cf0"/>
      <stop offset="50%" stop-color="#7928ca"/>
      <stop offset="100%" stop-color="#eb367f"/>
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="60" result="blur" />
    </filter>
  </defs>

  <rect width="1200" height="630" fill="url(#grad)"/>

  <!-- Subtle glow orbs in background -->
  <circle cx="620" cy="190" r="240" fill="#7928ca" opacity="0.18" filter="url(#glow)"/>
  <circle cx="950" cy="380" r="200" fill="#007cf0" opacity="0.15" filter="url(#glow)"/>

  <!-- Grid overlay subtle pattern -->
  <path d="M0 105 H1200 M0 210 H1200 M0 315 H1200 M0 420 H1200 M0 525 H1200" stroke="#ffffff" stroke-opacity="0.035" stroke-width="1"/>
  <path d="M200 0 V630 M400 0 V630 M600 0 V630 M800 0 V630 M1000 0 V630" stroke="#ffffff" stroke-opacity="0.035" stroke-width="1"/>

  <!-- Main Card Container with Hairline Border -->
  <rect x="70" y="55" width="1060" height="520" rx="20" fill="#111114" fill-opacity="0.8" stroke="#27272a" stroke-width="1.5"/>

  <!-- Eyebrow Badge -->
  <rect x="120" y="105" width="340" height="34" rx="17" fill="#18181b" stroke="#3f3f46" stroke-width="1"/>
  <circle cx="138" cy="122" r="4.5" fill="#007cf0"/>
  <text x="154" y="127" fill="#a1a1aa" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" letter-spacing="1.5">EZ COLLEGE FINDER &#8226; 2026</text>
  <!-- Main Headline -->
  <text x="120" y="200" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="52" font-weight="800" letter-spacing="-1.5">
    Find the college that
  </text>
  <text x="120" y="262" fill="url(#accent)" font-family="system-ui, -apple-system, sans-serif" font-size="52" font-weight="800" letter-spacing="-1.5">
    actually fits you.
  </text>

  <!-- Subtitle -->
  <text x="120" y="322" fill="#a1a1aa" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="400">
    Match colleges by GPA, SAT score, intended major, budget &amp; true net price.
  </text>
  <text x="120" y="354" fill="#71717a" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="400">
    Transparent Admissions Compatibility &#8226; 100% Free Quiz &#8226; No Sign-up Required
  </text>

  <!-- Feature Metric Badges -->
  <g transform="translate(120, 420)">
    <!-- Badge 1 -->
    <rect x="0" y="0" width="280" height="76" rx="12" fill="#18181b" stroke="#27272a" stroke-width="1"/>
    <text x="20" y="32" fill="#71717a" font-family="system-ui, sans-serif" font-size="11" font-weight="600" letter-spacing="1">ACADEMIC FIT</text>
    <text x="20" y="56" fill="#ffffff" font-family="system-ui, sans-serif" font-size="16" font-weight="700">GPA &amp; SAT Calibrated</text>

    <!-- Badge 2 -->
    <rect x="300" y="0" width="280" height="76" rx="12" fill="#18181b" stroke="#27272a" stroke-width="1"/>
    <text x="320" y="32" fill="#71717a" font-family="system-ui, sans-serif" font-size="11" font-weight="600" letter-spacing="1">FINANCIAL REALISM</text>
    <text x="320" y="56" fill="#10b981" font-family="system-ui, sans-serif" font-size="16" font-weight="700">Net Price &amp; Need Aid</text>

    <!-- Badge 3 -->
    <rect x="600" y="0" width="340" height="76" rx="12" fill="#18181b" stroke="#27272a" stroke-width="1"/>
    <text x="620" y="32" fill="#71717a" font-family="system-ui, sans-serif" font-size="11" font-weight="600" letter-spacing="1">CURATED DATABASE</text>
    <text x="620" y="56" fill="#ffffff" font-family="system-ui, sans-serif" font-size="16" font-weight="700">150+ Top US &amp; Global Colleges</text>
  </g>
</svg>
`;

async function run() {
  await sharp(Buffer.from(svg))
    .png({ quality: 95 })
    .toFile('./public/og-image.png');
  console.log('Generated public/og-image.png successfully');
}

run().catch(console.error);
