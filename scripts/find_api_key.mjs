import fs from 'fs';

async function main() {
  const res = await fetch('https://collegescorecard.ed.gov/assets/js/bundle.js');
  console.log('Bundle status:', res.status);
  if (res.ok) {
    const text = await res.text();
    console.log('Bundle length:', text.length);
    const matches = text.match(/api_key[=:]["']([a-zA-Z0-9_-]+)["']/g);
    console.log('API key matches:', matches);
  }
}
main();
