// scripts/test_photo_credits.mjs
// Validates that every photo credit in src/data/collegeImageCredits.ts has a licence URL
// that strictly matches its declared licence name and version, and contains no prohibited references.
import { PHOTO_CREDITS } from '../src/data/collegeImageCredits.ts';
import { COLLEGE_IMAGES } from '../src/data/collegeImages.ts';

console.log('Auditing photo credits for ' + Object.keys(PHOTO_CREDITS).length + ' colleges...');

const errors = [];

for (const [id, credit] of Object.entries(PHOTO_CREDITS)) {
  const lic = credit.license || '';
  const url = credit.licenseUrl || '';
  const file = credit.file || '';
  const author = credit.author || '';

  // 1. Prohibit references to Diliff / Iliff
  if (/diliff|iliff/i.test(file) || /diliff|iliff/i.test(author) || /diliff|iliff/i.test(lic) || /diliff|iliff/i.test(url)) {
    errors.push(`[${id}] Contains prohibited reference to Diliff/Iliff`);
  }

  // 2. Ensure non-empty file
  if (!file.trim()) {
    errors.push(`[${id}] Missing file name`);
  }

  // 3. Licence URL vs Licence Name consistency
  if (url) {
    const urlLower = url.toLowerCase();
    const licLower = lic.toLowerCase();

    // Check version numbers (e.g. 1.0, 2.0, 2.5, 3.0, 4.0)
    const verMatch = lic.match(/\b([1-4]\.[0-9])\b/);
    if (verMatch) {
      const ver = verMatch[1];
      if (!urlLower.includes(ver)) {
        errors.push(`[${id}] Licence version mismatch: licence '${lic}' specifies version '${ver}' but licenceUrl is '${url}'`);
      }
    }

    // Check licence type matching
    if (licLower.includes('by-nc-sa')) {
      if (!urlLower.includes('by-nc-sa')) {
        errors.push(`[${id}] Licence type mismatch: licence '${lic}' expected 'by-nc-sa' in url '${url}'`);
      }
    } else if (licLower.includes('by-sa')) {
      if (!urlLower.includes('by-sa')) {
        errors.push(`[${id}] Licence type mismatch: licence '${lic}' expected 'by-sa' in url '${url}'`);
      }
    } else if (licLower.includes('by-nc')) {
      if (!urlLower.includes('by-nc')) {
        errors.push(`[${id}] Licence type mismatch: licence '${lic}' expected 'by-nc' in url '${url}'`);
      }
    } else if (/\bcc\s*by\b/.test(licLower)) {
      if (urlLower.includes('by-sa') || urlLower.includes('by-nc')) {
        errors.push(`[${id}] Licence type mismatch: licence '${lic}' is CC BY but url contains -sa or -nc: '${url}'`);
      }
    } else if (licLower.includes('cc0')) {
      if (!urlLower.includes('zero') && !urlLower.includes('cc0')) {
        errors.push(`[${id}] Licence type mismatch: licence '${lic}' expected cc0/zero in url '${url}'`);
      }
    }
  } else {
    // If licenceUrl is null, ensure it's an unlinked licence type (Public domain, FAL, Attribution, etc.)
    const licLower = lic.toLowerCase();
    if (licLower.includes('cc by') || licLower.includes('cc-by')) {
      errors.push(`[${id}] Creative Commons licence '${lic}' missing licenceUrl`);
    }
  }
}

if (errors.length > 0) {
  console.error(`\nFAILED: Found ${errors.length} photo credit licence mismatch(es):`);
  errors.forEach(err => console.error('  - ' + err));
  process.exit(1);
} else {
  console.log(`PASS: All ${Object.keys(PHOTO_CREDITS).length} photo credits have valid, matching licence URLs.`);
}
