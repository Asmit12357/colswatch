// build_all_data.mjs - Comprehensive generator for 1,000 colleges
import fs from 'fs';
import { buildCollegesFromRoster } from './roster_builder.mjs';

// Read existing colleges from src/data/colleges.ts
const content = fs.readFileSync('./src/data/colleges.ts', 'utf8');
const startMarker = 'export const COLLEGES: College[] = [';
const endMarker = '];\n\nexport const MAJOR_CATEGORIES';
const startIndex = content.indexOf(startMarker);
const endIndex = content.indexOf(endMarker, startIndex);
const rawJson = content.slice(startIndex + startMarker.length - 1, endIndex + 1);
const existingColleges = JSON.parse(rawJson);
const existingIds = new Set(existingColleges.map(c => c.id));

console.log(`Loaded ${existingColleges.length} existing colleges.`);

// We will generate:
// 1. 361 New US Colleges (to reach 500 US total)
// 2. 95 New Canada Colleges (to reach 100 Canada total)
// 3. 94 New UK Colleges (to reach 100 UK total)
// 4. 130 New Continental Europe Colleges
// 5. 68 New Australia/NZ Colleges (to reach 70 Aus/NZ total)
// 6. 97 New Asia, Middle East, Latin America, Africa Colleges (to reach 100 total)
// Total New = 361 + 95 + 94 + 130 + 68 + 97 = 845
// 845 New + 155 Existing = Exactly 1,000 Colleges!

export { existingColleges, existingIds };
