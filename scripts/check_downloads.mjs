async function main() {
  const res = await fetch('https://collegescorecard.ed.gov/data/');
  const text = await res.text();
  console.log('Data page length:', text.length);
  const links = [...text.matchAll(/href=["']([^"']+\.zip|[^"']+\.csv)["']/gi)].map(m => m[1]);
  console.log('Download links:', links);
}
main();
