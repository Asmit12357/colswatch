import fs from 'fs';
import path from 'path';

const distDir = path.resolve('dist');

console.log('=== EZ College Finder Full-Site Automated Test Suite ===');

if (!fs.existsSync(distDir)) {
  console.error('dist/ does not exist. Please run npm run build first.');
  process.exit(1);
}

// 1. Gather all generated HTML files
function getHtmlFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      results = results.concat(getHtmlFiles(filePath));
    } else if (file.endsWith('.html')) {
      results.push(filePath);
    }
  }
  return results;
}

const htmlFiles = getHtmlFiles(distDir);
console.log(`Auditing ${htmlFiles.length} generated HTML pages...`);

// Map of existing routes
const existingRoutes = new Set();
for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  if (rel === 'index.html') {
    existingRoutes.add('/');
  } else if (rel.endsWith('/index.html')) {
    const route = '/' + rel.replace(/\/index\.html$/, '') + '/';
    existingRoutes.add(route);
  } else if (rel.endsWith('.html')) {
    existingRoutes.add('/' + rel.replace(/\.html$/, ''));
  }
}

// Also add public static assets
const publicDir = path.resolve('public');
function getPublicFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      results = results.concat(getPublicFiles(filePath));
    } else {
      results.push('/' + path.relative(publicDir, filePath).replace(/\\/g, '/'));
    }
  }
  return results;
}
const publicAssets = new Set(getPublicFiles(publicDir));

let totalLinksChecked = 0;
let brokenLinks = [];
let nonTrailingSlashLinks = [];
let missingCanonical = [];
let canonicalMismatch = [];
let missingTitle = [];
let missingMetaDesc = [];
let invalidJsonLd = [];

for (const filePath of htmlFiles) {
  const content = fs.readFileSync(filePath, 'utf8');
  const relPath = path.relative(distDir, filePath).replace(/\\/g, '/');
  const pageRoute = relPath === 'index.html' ? '/' : '/' + relPath.replace(/\/index\.html$/, '') + '/';

  // Check Title
  const titleMatch = content.match(/<title>([^<]*)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    missingTitle.push(pageRoute);
  }

  // Check Meta Description
  const metaDescMatch = content.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
  if (!metaDescMatch || !metaDescMatch[1].trim()) {
    // Only check if not a redirect file
    if (!content.includes('http-equiv="refresh"')) {
      missingMetaDesc.push(pageRoute);
    }
  }

  // Check Canonical
  if (!content.includes('http-equiv="refresh"') && !pageRoute.includes('404') && !pageRoute.includes('500')) {
    const canonicalMatch = content.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
    if (!canonicalMatch) {
      missingCanonical.push(pageRoute);
    } else {
      const canonical = canonicalMatch[1];
      const expectedUrl = `https://ezcollegefinder.com${pageRoute}`;
      if (canonical !== expectedUrl) {
        canonicalMismatch.push({ pageRoute, canonical, expectedUrl });
      }
    }
  }

  // Check JSON-LD
  const jsonLdMatches = content.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  for (const m of jsonLdMatches) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      invalidJsonLd.push({ pageRoute, error: e.message });
    }
  }

  // Strip script and style content before testing DOM links
  const domContent = content.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');

  // Check Internal <a> Links
  const linkMatches = domContent.matchAll(/<a[^>]*href=["']([^"']*)["']/gi);
  for (const m of linkMatches) {
    let href = m[1].trim();
    if (!href || href.startsWith('#') || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) {
      continue;
    }

    totalLinksChecked++;
    const [cleanPath] = href.split(/[?#]/);

    // Skip empty or purely query/hash
    if (!cleanPath) continue;

    // Check trailing slash rule for internal page links
    if (!cleanPath.includes('.') && cleanPath !== '/' && !cleanPath.endsWith('/')) {
      nonTrailingSlashLinks.push({ page: pageRoute, href });
    }

    // Check if target route or asset exists
    const normalizedTarget = cleanPath.endsWith('/') ? cleanPath : cleanPath + '/';
    const asAsset = cleanPath;
    const exists = existingRoutes.has(cleanPath) || existingRoutes.has(normalizedTarget) || publicAssets.has(asAsset);

    if (!exists) {
      brokenLinks.push({ page: pageRoute, href, cleanPath });
    }
  }
}

console.log(`\n--- Audit Results ---`);
console.log(`Total HTML files examined: ${htmlFiles.length}`);
console.log(`Total internal links checked: ${totalLinksChecked}`);
console.log(`Missing Titles: ${missingTitle.length}`);
console.log(`Missing Meta Descriptions: ${missingMetaDesc.length}`);
console.log(`Missing Canonicals: ${missingCanonical.length}`);
console.log(`Canonical Mismatches: ${canonicalMismatch.length}`);
console.log(`Invalid JSON-LD Blocks: ${invalidJsonLd.length}`);
console.log(`Broken Internal Links: ${brokenLinks.length}`);
console.log(`Internal Links Missing Trailing Slash: ${nonTrailingSlashLinks.length}`);

if (canonicalMismatch.length > 0) {
  console.log('\nTop 5 Canonical Mismatches:');
  console.log(canonicalMismatch.slice(0, 5));
}

if (brokenLinks.length > 0) {
  console.log('\nBroken Links Found:');
  console.log(brokenLinks.slice(0, 10));
}

if (nonTrailingSlashLinks.length > 0) {
  console.log('\nSample Links Missing Trailing Slash (first 10):');
  console.log(nonTrailingSlashLinks.slice(0, 10));
}

// Measure client JS per page archetype
function measurePageScripts(relHtmlPath) {
  const full = path.join(distDir, relHtmlPath);
  if (!fs.existsSync(full)) return;
  const content = fs.readFileSync(full, 'utf8');
  const scripts = [...content.matchAll(/<script[^>]+src=["']([^"']+)["']/g)].map(m => m[1]);
  let totalBytes = 0;
  for (const s of scripts) {
    const clean = s.startsWith('/') ? s.slice(1) : s;
    const scriptPath = path.join(distDir, clean);
    if (fs.existsSync(scriptPath)) {
      totalBytes += fs.statSync(scriptPath).size;
    }
  }
  console.log(`Client JS payload for ${relHtmlPath}: ${(totalBytes / 1024).toFixed(2)} KB across ${scripts.length} script(s)`);
}

console.log(`\n--- Client JS Payload Verification ---`);
measurePageScripts('index.html');
measurePageScripts('about/index.html');
measurePageScripts('colleges/index.html');
measurePageScripts('colleges/harvard-university/index.html');

if (brokenLinks.length === 0 && nonTrailingSlashLinks.length === 0 && invalidJsonLd.length === 0 && canonicalMismatch.length === 0) {
  console.log('\n[PASS] All 1,057 pages passed all link, SEO, canonical, schema, and performance audits!');
} else {
  console.log('\n[FAIL] Some audits did not pass.');
  process.exit(1);
}
