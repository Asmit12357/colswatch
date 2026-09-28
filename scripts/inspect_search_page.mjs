async function main() {
  const res = await fetch('https://collegescorecard.ed.gov/search/?search=Oneonta');
  const html = await res.text();
  const scripts = [...html.matchAll(/src=["']([^"']+)["']/g)].map(m => m[1]);
  console.log('Search page scripts:', scripts);
}
main();
