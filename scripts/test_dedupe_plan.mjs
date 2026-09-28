// scripts/test_dedupe_plan.mjs
import fs from 'fs';

const dupes = JSON.parse(fs.readFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/all_duplicates.json', 'utf8'));

// Decisions for duplicates:
// For each group, we keep the original curated entry (or the one with real stats if one was templated), and mark the other ID for removal.
const removeIds = new Set();
const keepIds = new Set();

dupes.forEach((d, idx) => {
  const item0 = d.items[0];
  const item1 = d.items[1];

  let keep, remove;
  // If one is templated (35% / 1200-1340), keep the other real one!
  const isT0 = item0.acc === 35 && item0.sat[0] === 1200 && item0.sat[1] === 1340;
  const isT1 = item1.acc === 35 && item1.sat[0] === 1200 && item1.sat[1] === 1340;

  if (isT0 && !isT1) {
    keep = item1;
    remove = item0;
  } else if (!isT0 && isT1) {
    keep = item0;
    remove = item1;
  } else {
    // Both are not templated, or both templated: keep the earlier (original curated) entry
    keep = item0.idx < item1.idx ? item0 : item1;
    remove = item0.idx < item1.idx ? item1 : item0;
  }

  keepIds.add(keep.id);
  removeIds.add(remove.id);
  console.log(`[${idx+1}] ${d.items[0].name}: KEEP ${keep.id} (idx ${keep.idx}, net $${keep.net}, acc ${keep.acc}%), REMOVE ${remove.id} (idx ${remove.idx}, net $${remove.net}, acc ${remove.acc}%)`);
});

// Also remove extra aliases:
removeIds.add('u-innsbruck-at');
removeIds.add('kfupm-saudi');
console.log('\nTotal IDs marked for removal:', removeIds.size);
fs.writeFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/remove_ids.json', JSON.stringify([...removeIds], null, 2));
