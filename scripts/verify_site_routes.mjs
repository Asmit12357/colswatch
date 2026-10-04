const routes = [
  '/',
  '/colleges/',
  '/colleges/mit/',
  '/colleges/stanford/',
  '/colleges/georgia-tech/',
  '/explore/majors/',
  '/explore/majors/cs/',
  '/explore/majors/engineering/',
  '/explore/majors/business/',
  '/explore/majors/pre-med/',
  '/explore/sat/',
  '/explore/sat/1500-plus/',
  '/explore/sat/1400-1490/',
  '/explore/sat/1000-1240/',
  '/explore/sat/test-optional/',
  '/explore/gpa/',
  '/explore/research/',
  '/explore/career/',
  '/404/',
  '/explore/affordable/',
  '/how-it-works/',
  '/about/',
  '/contact/',
  '/privacy/',
  '/terms/',
  '/data/colleges.json',
  '/sitemap-index.xml',
  '/robots.txt'
];

let failed = 0;
for (const route of routes) {
  try {
    const res = await fetch(`http://127.0.0.1:4321${route}`);
    if (res.status !== 200) {
      console.error(`FAIL: ${route} returned status ${res.status}`);
      failed++;
    } else {
      const text = await res.text();
      console.log(`PASS: ${route} (Status: 200, Size: ${text.length} bytes)`);
    }
  } catch (e) {
    console.error(`FAIL: ${route} fetch threw error:`, e.message);
    failed++;
  }
}

if (failed === 0) {
  console.log(`\nALL ${routes.length} ROUTES VERIFIED SUCCESSFULLY!`);
} else {
  console.error(`\n${failed} ROUTES FAILED!`);
  process.exit(1);
}
