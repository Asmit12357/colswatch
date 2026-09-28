import fs from 'fs';

async function main() {
  const res = await fetch('https://collegescorecard.ed.gov/_nuxt/BT-pvIrW.js');
  const text = await res.text();
  console.log('Nuxt bundle length:', text.length);
  const apiMatches = text.match(/api[._a-zA-Z0-9]*key["':\s=]+["']([^"']+)["']/gi);
  console.log('Matches:', apiMatches);
  const urls = text.match(/https?:\/\/[^\s"']+/g);
  console.log('URLs:', urls?.filter(u => u.includes('api.data.gov') || u.includes('collegescorecard')));
}
main();
