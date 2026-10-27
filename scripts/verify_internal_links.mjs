import fs from 'fs';
import path from 'path';
import { COLLEGES } from '../src/data/colleges.ts';
import { LOCALES } from '../src/i18n/config.ts';

const DIST = path.resolve('dist');

function getAllHtmlFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getAllHtmlFiles(fullPath));
    } else if (file.endsWith('.html')) {
      results.push(fullPath);
    }
  });
  return results;
}

const htmlFiles = getAllHtmlFiles(DIST);
console.log(`Checking internal links across ${htmlFiles.length} HTML pages...`);

const checkedLinks = new Set();
let brokenLinks = [];

htmlFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  // Strip script tags so JS template strings aren't falsely parsed as literal HTML links
  content = content.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  const hrefMatches = content.matchAll(/href="(\/[^"#?]*)(?:[#?][^"]*)?"/g);

  for (const match of hrefMatches) {
    const url = match[1];
    if (checkedLinks.has(url)) continue;
    checkedLinks.add(url);

    // Skip assets like favicon.svg or images
    if (url.match(/\.(png|jpg|svg|ico|xml|txt|json)$/)) {
      const assetPath = path.join(DIST, url);
      if (!fs.existsSync(assetPath)) {
        brokenLinks.push({ file: path.relative(DIST, file), url, reason: 'Asset missing' });
      }
      continue;
    }

    // Check directory with index.html or exact file
    let target = path.join(DIST, url);
    if (url.endsWith('/')) {
      target = path.join(target, 'index.html');
    } else {
      if (!fs.existsSync(target) && fs.existsSync(target + '.html')) {
        target = target + '.html';
      } else if (!fs.existsSync(target) && fs.existsSync(path.join(target, 'index.html'))) {
        target = path.join(target, 'index.html');
      }
    }

    if (!fs.existsSync(target)) {
      brokenLinks.push({ file: path.relative(DIST, file), url, reason: 'Page not found' });
    }
  }
});

// Every directory page must link every college profile in its static HTML (the A–Z list), so search engines
// reach each profile in two clicks; the card grid alone only server-renders the first batch.
for (const lang of LOCALES) {
  const page = path.join(DIST, lang === 'en' ? '' : lang, 'colleges', 'index.html');
  const html = fs.readFileSync(page, 'utf8').replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  for (const c of COLLEGES) {
    if (!html.includes(`href="/colleges/${c.id}/"`)) {
      brokenLinks.push({ file: path.relative(DIST, page), url: `/colleges/${c.id}/`, reason: 'Profile not linked from directory' });
    }
  }
}

console.log(`Total unique internal links checked: ${checkedLinks.size}`);
console.log(`Broken links found: ${brokenLinks.length}`);
if (brokenLinks.length > 0) {
  console.error('Broken links:', brokenLinks.slice(0, 20));
  process.exit(1);
} else {
  console.log('ALL INTERNAL LINKS VALID!');
}
