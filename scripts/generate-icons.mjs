// scripts/generate-icons.mjs - Renders public/favicon.ico (32x32) and public/apple-touch-icon.png
// (180x180) from the "EZ" brand mark (black square, white letters). Run with: node scripts/generate-icons.mjs
// The mark matches src/components/Logo.astro and public/favicon.svg; keep the paths in sync.
import sharp from 'sharp';

const E = 'M6.75 9H14.75V12H9.95V14.5H13.95V17.5H9.95V20H14.75V23H6.75Z';
const Z = 'M16.75 9H25.25V12L20.75 20H25.25V23H16.75V20L21.25 12H16.75Z';
const mark = (radius) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="${radius}" fill="#111111"/>
  <path d="${E}" fill="#ffffff"/>
  <path d="${Z}" fill="#ffffff"/>
</svg>`;

// Browsers accept a PNG saved as favicon.ico. The Apple icon is full-bleed: iOS rounds the corners itself.
await sharp(Buffer.from(mark(5)), { density: 384 }).resize(32, 32).png().toFile('public/favicon.ico');
await sharp(Buffer.from(mark(0)), { density: 1536 }).resize(180, 180).flatten({ background: '#111111' }).png().toFile('public/apple-touch-icon.png');
console.log('Wrote public/favicon.ico and public/apple-touch-icon.png');
