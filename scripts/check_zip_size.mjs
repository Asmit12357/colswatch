async function main() {
  const url = 'https://ed-public-download.scorecard.network/downloads/Most-Recent-Cohorts-Institution_06102026.zip';
  const res = await fetch(url, { method: 'HEAD' });
  console.log('Status:', res.status);
  console.log('Content-Length:', res.headers.get('content-length'), 'bytes (~' + Math.round(Number(res.headers.get('content-length'))/1024/1024) + ' MB)');
}
main();
