import fs from 'fs';

async function main() {
  const res = await fetch('https://collegescorecard.ed.gov/');
  const html = await res.text();
  const scripts = [...html.matchAll(/src=["']([^"']+)["']/g)].map(m => m[1]);
  console.log('Scripts on collegescorecard.ed.gov:');
  console.log(scripts);
}
main();
