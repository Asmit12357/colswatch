import fs from 'fs';
import { COLLEGE_IMAGES } from '../src/data/collegeImages.ts';

const dupes = JSON.parse(fs.readFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/all_duplicates.json', 'utf8'));
const removeIds = new Set(JSON.parse(fs.readFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/remove_ids.json', 'utf8')));

console.log('Checking image mappings for kept colleges...');
let transferred = 0;
dupes.forEach(d => {
  const item0 = d.items[0];
  const item1 = d.items[1];
  const keep = removeIds.has(item0.id) ? item1 : item0;
  const remove = removeIds.has(item0.id) ? item0 : item1;

  if (!COLLEGE_IMAGES[keep.id] && COLLEGE_IMAGES[remove.id]) {
    console.log(`Keep ID ${keep.id} has no image, but removed ID ${remove.id} has image!`);
    transferred++;
  }
});
console.log('Total images to transfer:', transferred);
