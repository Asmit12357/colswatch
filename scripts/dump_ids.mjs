import fs from 'fs';

const content = fs.readFileSync('./src/data/colleges.ts', 'utf8');
const startMarker = 'export const COLLEGES: College[] = [';
const endMarker = '];\n\nexport const MAJOR_CATEGORIES';
const startIndex = content.indexOf(startMarker);
const endIndex = content.indexOf(endMarker, startIndex);
const rawJson = content.slice(startIndex + startMarker.length - 1, endIndex + 1);
const existingColleges = JSON.parse(rawJson);

const ids = existingColleges.map(c => ({ id: c.id, country: c.country, name: c.name }));
fs.writeFileSync('./scripts/existing_ids.json', JSON.stringify(ids, null, 2));
console.log('Wrote', ids.length, 'existing college IDs to scripts/existing_ids.json');
