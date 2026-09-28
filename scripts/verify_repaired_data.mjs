// scripts/verify_repaired_data.mjs
import { COLLEGES } from '../src/data/colleges.ts';

console.log('Auditing repaired data: ' + COLLEGES.length + ' colleges.');

// 1. Check duplicate IDs
const idSet = new Set();
const duplicateIds = [];
COLLEGES.forEach(c => {
  if (idSet.has(c.id)) duplicateIds.push(c.id);
  idSet.add(c.id);
});
console.log('Duplicate IDs:', duplicateIds.length);

// 2. Check duplicate names
const nameMap = new Map();
COLLEGES.forEach(c => {
  const norm = c.name.toLowerCase().trim().replace(/^(the\s+)/, '').replace(/[^a-z0-9]/g, '');
  if (!nameMap.has(norm)) nameMap.set(norm, []);
  nameMap.get(norm).push(c.id);
});
const duplicateNames = [];
for (const [norm, list] of nameMap.entries()) {
  if (list.length > 1) duplicateNames.push(list);
}
console.log('Duplicate names remaining:', duplicateNames.length, duplicateNames);

// 3. Check templated entries
const templated = COLLEGES.filter(c =>
  (c.academics.acceptanceRate === 35 && c.academics.sat25 === 1200 && c.academics.sat75 === 1340) ||
  c.description?.includes('is an acclaimed')
);
console.log('Templated entries remaining:', templated.length, templated.map(c => c.id));

// 4. Verify the 20 target colleges
const targets = [
  'univ-miami', 'mines', 'stevens', 'cmc', 'rutgers',
  'univ-georgia', 'fsu', 'ucsd', 'ucsb', 'univ-utah',
  'howard-university', 'univ-alabama', 'univ-tennessee', 'univ-kentucky', 'univ-south-carolina',
  'univ-arkansas', 'richmond', 'ucsc', 'ucr', 'univ-denver'
];
console.log('\n--- 20 Target Colleges Verification:');
targets.forEach(id => {
  const c = COLLEGES.find(x => x.id === id);
  if (!c) {
    console.error('MISSING TARGET:', id);
  } else {
    console.log(`PASS: ${c.name} (${c.id}) | Acc: ${c.academics.acceptanceRate}% | SAT: ${c.academics.sat25}-${c.academics.sat75} | Net: $${c.tuition.avgNetPrice}`);
  }
});
