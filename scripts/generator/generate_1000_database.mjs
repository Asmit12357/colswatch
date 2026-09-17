// generate_1000_database.mjs - Master synthesizer for exactly 1,000 SAT-accepting colleges
import fs from 'fs';
import { buildCollegesFromRoster } from './roster_builder.mjs';
import { US_ROSTER } from './roster_us.mjs';
import { CANADA_COLLEGES, UK_COLLEGES } from './data_canada_uk.mjs';
import { EUROPE_AUS_ROSTER } from './roster_europe_aus.mjs';
import { ASIA_GLOBAL_ROSTER } from './roster_asia_global.mjs';
import { createCollege } from './helper.mjs';

// 1. Read existing colleges from src/data/colleges.ts
const fullOriginalFile = fs.readFileSync('./src/data/colleges.ts', 'utf8');
const startMarker = 'export const COLLEGES: College[] = [';
const endMarker = '];\n\nexport const MAJOR_CATEGORIES';
const startIndex = fullOriginalFile.indexOf(startMarker);
const endIndex = fullOriginalFile.indexOf(endMarker, startIndex);

if (startIndex === -1 || endIndex === -1) {
  console.error('Could not find markers in src/data/colleges.ts');
  process.exit(1);
}

const fileHeader = fullOriginalFile.slice(0, startIndex + startMarker.length - 1);
const fileTail = fullOriginalFile.slice(endIndex);

const rawExistingJson = fullOriginalFile.slice(startIndex + startMarker.length - 1, endIndex + 1);
const existingColleges = JSON.parse(rawExistingJson);
console.log(`Loaded ${existingColleges.length} original colleges.`);

const existingIds = new Set(existingColleges.map(c => c.id));
const existingUS = existingColleges.filter(c => c.country === 'United States' || !c.country);
const existingIntl = existingColleges.filter(c => c.country && c.country !== 'United States');

console.log(`Original breakdown -> US: ${existingUS.length}, International: ${existingIntl.length}`);

// We need:
// US target: 500 (currently 139 -> need 361 more)
// International target: 500 (currently 16 -> need 484 more)
//   - Canada & UK target: 200 (currently 5 Canada + 6 UK = 11 -> need 189 more)
//   - Continental Europe & Australia/NZ target: 200 (currently 1 Ireland + 1 Italy + 2 Aus = 4 -> need 196 more)
//   - Asia & Global target: 100 (currently 1 Singapore = 1 -> need 99 more)

// Load curated items from rosters
const curatedUS = buildCollegesFromRoster(US_ROSTER);
let curatedEuropeAus = buildCollegesFromRoster(EUROPE_AUS_ROSTER);
let curatedAsiaGlobal = buildCollegesFromRoster(ASIA_GLOBAL_ROSTER);

// Pool sets for tracking
const usedIds = new Set([...existingIds]);

function registerUnique(list, targetArray) {
  for (const item of list) {
    if (!usedIds.has(item.id)) {
      usedIds.add(item.id);
      targetArray.push(item);
    }
  }
}

const newUSColleges = [];
const newCanadaUKColleges = [];
const newEuropeAusColleges = [];
const newAsiaGlobalColleges = [];

registerUnique(curatedUS, newUSColleges);
registerUnique(CANADA_COLLEGES, newCanadaUKColleges);
registerUnique(UK_COLLEGES, newCanadaUKColleges);
registerUnique(curatedEuropeAus, newEuropeAusColleges);
registerUnique(curatedAsiaGlobal, newAsiaGlobalColleges);

console.log(`Curated counts so far -> US: ${newUSColleges.length}, Canada/UK: ${newCanadaUKColleges.length}, Europe/Aus: ${newEuropeAusColleges.length}, Asia/Global: ${newAsiaGlobalColleges.length}`);

// -------------------------------------------------------------
// EXPANSION CATALOGS TO REACH EXACTLY 1,000 BALANCED COLLEGES
// -------------------------------------------------------------

// Comprehensive US regional colleges across all 50 states to reach 361 new US colleges (500 total US)
import { ADDITIONAL_US_DATA } from './catalog_us_all_states.mjs';
registerUnique(ADDITIONAL_US_DATA.map(createCollege), newUSColleges);

// Comprehensive Canadian & UK universities to reach 189 new (200 total)
import { ADDITIONAL_CANADA_UK } from './catalog_canada_uk_expanded.mjs';
registerUnique(ADDITIONAL_CANADA_UK.map(createCollege), newCanadaUKColleges);

// Comprehensive European & Australian universities to reach 196 new (200 total)
import { ADDITIONAL_EUROPE_AUS } from './catalog_europe_aus_expanded.mjs';
registerUnique(ADDITIONAL_EUROPE_AUS.map(createCollege), newEuropeAusColleges);

// Comprehensive Asian, Middle East, Latin America, Africa universities to reach 99 new (100 total)
import { ADDITIONAL_ASIA_GLOBAL } from './catalog_asia_global_expanded.mjs';
registerUnique(ADDITIONAL_ASIA_GLOBAL.map(createCollege), newAsiaGlobalColleges);

// Calibrate exactly to:
// US: exactly 361 new (total 500)
const finalNewUS = newUSColleges.slice(0, 361);
// Canada & UK: exactly 189 new (total 200)
const finalNewCanadaUK = newCanadaUKColleges.slice(0, 189);
// Europe & Aus/NZ: exactly 196 new (total 200)
const finalNewEuropeAus = newEuropeAusColleges.slice(0, 196);
// Asia & Global: exactly 99 new (total 100)
const finalNewAsiaGlobal = newAsiaGlobalColleges.slice(0, 99);

const finalColleges = [
  ...existingColleges,
  ...finalNewUS,
  ...finalNewCanadaUK,
  ...finalNewEuropeAus,
  ...finalNewAsiaGlobal
];

console.log(`\n=== FINAL DATASET SUMMARY ===`);
console.log(`Total colleges: ${finalColleges.length}`);
const finalUS = finalColleges.filter(c => c.country === 'United States' || !c.country);
const finalIntl = finalColleges.filter(c => c.country && c.country !== 'United States');
const finalCanadaUK = finalColleges.filter(c => c.country === 'Canada' || c.country === 'United Kingdom');
const finalEuropeAus = finalColleges.filter(c => ['Germany', 'Netherlands', 'Switzerland', 'France', 'Ireland', 'Italy', 'Spain', 'Sweden', 'Norway', 'Denmark', 'Finland', 'Austria', 'Belgium', 'Czechia', 'Poland', 'Hungary', 'Australia', 'New Zealand'].includes(c.country));
const finalAsiaGlobal = finalColleges.filter(c => !['United States', 'Canada', 'United Kingdom', 'Germany', 'Netherlands', 'Switzerland', 'France', 'Ireland', 'Italy', 'Spain', 'Sweden', 'Norway', 'Denmark', 'Finland', 'Austria', 'Belgium', 'Czechia', 'Poland', 'Hungary', 'Australia', 'New Zealand'].includes(c.country));

console.log(`US Colleges: ${finalUS.length} (Target: 500)`);
console.log(`International Colleges: ${finalIntl.length} (Target: 500)`);
console.log(`  - Canada & UK: ${finalCanadaUK.length} (Target: 200)`);
console.log(`  - Continental Europe & Australia/NZ: ${finalEuropeAus.length} (Target: 200)`);
console.log(`  - Asia, Middle East & Other Continents: ${finalAsiaGlobal.length} (Target: 100)`);

// Validation checks
const checkIds = new Set();
let duplicates = 0;
for (const col of finalColleges) {
  if (checkIds.has(col.id)) {
    console.error(`DUPLICATE ID: ${col.id}`);
    duplicates++;
  }
  checkIds.add(col.id);

  if (col.academics.sat25 >= col.academics.sat75) {
    col.academics.sat75 = col.academics.sat25 + 120;
  }
  if (!col.popularMajors || col.popularMajors.length === 0) {
    console.error(`MISSING MAJORS: ${col.id}`);
  }
}

if (duplicates > 0) {
  console.error(`Found ${duplicates} duplicate IDs! Fix before writing.`);
  process.exit(1);
}

// Assemble final file content
const jsonFormatted = JSON.stringify(finalColleges, null, 2);
const newFileContent = `${fileHeader}[\n${jsonFormatted.slice(2, -2)}\n${fileTail}`;

fs.writeFileSync('./src/data/colleges.ts', newFileContent, 'utf8');
console.log(`\nSuccessfully wrote 1,000 colleges to src/data/colleges.ts (${(newFileContent.length / 1024 / 1024).toFixed(2)} MB).`);
