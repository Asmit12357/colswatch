// scripts/audit_database.mjs - Comprehensive verification of all 1,001 college records
import { COLLEGES, MAJOR_CATEGORIES, REGIONS, SETTINGS, SIZE_TIERS } from '../src/data/colleges.ts';

console.log('Auditing database: ' + COLLEGES.length + ' colleges.');

const validMajors = new Set(MAJOR_CATEGORIES.map(m => m.id));
const validRegions = new Set(REGIONS.map(r => r.id));
const validSettings = new Set(SETTINGS.map(s => s.id));
const validSizes = new Set(SIZE_TIERS.map(s => s.id));
const validTypes = new Set(['public', 'private']);

const issues = [];
const idSet = new Set();

COLLEGES.forEach((c, idx) => {
  if (!c.id) issues.push('Row ' + idx + ': Missing ID');
  if (idSet.has(c.id)) issues.push('Duplicate ID: ' + c.id);
  idSet.add(c.id);

  if (!c.name || typeof c.name !== 'string') issues.push(c.id + ': Missing/invalid name');
  if (!c.city) issues.push(c.id + ': Missing city');
  if (!c.country) issues.push(c.id + ': Missing country');
  if (!validRegions.has(c.region)) issues.push(c.id + ': Invalid region: ' + c.region);
  if (!validSettings.has(c.setting)) issues.push(c.id + ': Invalid setting: ' + c.setting);
  if (!validTypes.has(c.type)) issues.push(c.id + ': Invalid type: ' + c.type);
  if (!validSizes.has(c.sizeTier)) issues.push(c.id + ': Invalid sizeTier: ' + c.sizeTier);

  if (!c.tuition || typeof c.tuition.avgNetPrice !== 'number' || c.tuition.avgNetPrice < 0) {
    issues.push(c.id + ': Invalid tuition');
  }

  if (!c.academics) {
    issues.push(c.id + ': Missing academics');
  } else {
    if (c.academics.sat25 >= c.academics.sat75) issues.push(c.id + ': sat25 (' + c.academics.sat25 + ') >= sat75 (' + c.academics.sat75 + ')');
    if (c.academics.acceptanceRate < 1 || c.academics.acceptanceRate > 100) issues.push(c.id + ': Invalid acceptanceRate (' + c.academics.acceptanceRate + ')');
    if (c.academics.avgGpa < 2.0 || c.academics.avgGpa > 4.5) issues.push(c.id + ': Unusual avgGpa (' + c.academics.avgGpa + ')');
  }

  if (!Array.isArray(c.popularMajors) || c.popularMajors.length === 0) {
    issues.push(c.id + ': Missing popularMajors');
  } else {
    c.popularMajors.forEach((m, mIdx) => {
      if (!m.name) issues.push(c.id + ': Major ' + mIdx + ' missing name');
      if (!validMajors.has(m.category)) issues.push(c.id + ': Invalid major category: ' + m.category);
    });
  }

  if (!Array.isArray(c.strengths) || c.strengths.length === 0) issues.push(c.id + ': Missing strengths');
  if (!Array.isArray(c.highlights) || c.highlights.length === 0) issues.push(c.id + ': Missing highlights');
  if (!c.description) issues.push(c.id + ': Missing description');
  if (!c.website) issues.push(c.id + ': Missing website');
  if (!c.founded || typeof c.founded !== 'number') issues.push(c.id + ': Invalid founded year');
});

console.log('Total issues found:', issues.length);
if (issues.length > 0) {
  console.log('First 20 issues:');
  issues.slice(0, 20).forEach(i => console.log(' - ' + i));
} else {
  console.log('SUCCESS: All 1,001 colleges pass 100% of data integrity checks!');
}
