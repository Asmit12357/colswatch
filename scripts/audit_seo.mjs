import fs from 'fs';

function auditFile(filePath, route) {
  console.log(`\n========================================`);
  console.log(`AUDITING: ${route} (${filePath})`);
  console.log(`========================================`);
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    return;
  }
  const html = fs.readFileSync(filePath, 'utf8');

  // Title
  const titleMatch = html.match(/<title>(.*?)<\/title>/i);
  console.log('Title:', titleMatch ? `"${titleMatch[1]}" (${titleMatch[1].length} chars)` : 'MISSING');

  // Meta Description
  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["'](.*?)["']/i);
  console.log('Meta Description:', descMatch ? `"${descMatch[1]}" (${descMatch[1].length} chars)` : 'MISSING');

  // Canonical
  const canonicalMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["'](.*?)["']/i);
  console.log('Canonical Link:', canonicalMatch ? canonicalMatch[1] : 'MISSING');

  // Robots
  const robotsMatch = html.match(/<meta\s+name=["']robots["']\s+content=["'](.*?)["']/i);
  console.log('Robots Meta:', robotsMatch ? robotsMatch[1] : 'MISSING');

  // Open Graph
  const ogTitle = html.match(/<meta\s+property=["']og:title["']\s+content=["'](.*?)["']/i);
  const ogDesc = html.match(/<meta\s+property=["']og:description["']\s+content=["'](.*?)["']/i);
  const ogImage = html.match(/<meta\s+property=["']og:image["']\s+content=["'](.*?)["']/i);
  console.log('OG Title:', ogTitle ? 'Present' : 'MISSING');
  console.log('OG Description:', ogDesc ? 'Present' : 'MISSING');
  console.log('OG Image:', ogImage ? ogImage[1] : 'MISSING');

  // Headings
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  console.log(`H1 count (${h1s.length}):`, h1s);
  const h2s = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  console.log(`H2 count (${h2s.length}):`);
  h2s.forEach((h, i) => console.log(`  ${i+1}. ${h}`));

  // Images
  const imgMatches = [...html.matchAll(/<img\s+([^>]+)>/gi)];
  console.log(`Image count (${imgMatches.length}):`);
  imgMatches.forEach((m, i) => {
    const raw = m[1];
    const srcMatch = raw.match(/src=["']([^"']+)["']/i);
    const altMatch = raw.match(/alt=["']([^"']+)["']/i);
    const loadingMatch = raw.match(/loading=["']([^"']+)["']/i);
    const widthMatch = raw.match(/width=["']([^"']+)["']/i);
    const heightMatch = raw.match(/height=["']([^"']+)["']/i);
    console.log(`  Img ${i+1}:`);
    console.log(`    src: ${srcMatch ? srcMatch[1] : 'MISSING'}`);
    console.log(`    alt: ${altMatch ? `"${altMatch[1]}"` : 'MISSING ALT!'}`);
    console.log(`    loading: ${loadingMatch ? loadingMatch[1] : 'default'}`);
    console.log(`    width: ${widthMatch ? widthMatch[1] : 'MISSING'}`);
    console.log(`    height: ${heightMatch ? heightMatch[1] : 'MISSING'}`);
  });

  // Schema.org
  const scriptMatches = [...html.matchAll(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi)];
  console.log(`Schema.org script count: ${scriptMatches.length}`);
  scriptMatches.forEach((m, idx) => {
    try {
      const json = JSON.parse(m[1]);
      if (Array.isArray(json)) {
        console.log(`  Schema block ${idx+1}: Array of ${json.length} items (${json.map(x => x['@type']).join(', ')})`);
      } else {
        console.log(`  Schema block ${idx+1}: Single item type="${json['@type']}"`);
      }
    } catch(err) {
      console.error(`  Schema block ${idx+1} JSON PARSE ERROR:`, err.message);
    }
  });
}

auditFile('dist/index.html', '/');
auditFile('dist/about/index.html', '/about');
auditFile('dist/how-it-works/index.html', '/how-it-works');
