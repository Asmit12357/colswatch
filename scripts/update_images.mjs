import fs from 'fs';
import { COLLEGE_IMAGES } from '../src/data/collegeImages.ts';

const copyMap = {
  'babson': 'babson-college',
  'uncw-wilmington': 'unc-wilmington',
  'unr-reno': 'unr'
};

let content = fs.readFileSync('src/data/collegeImages.ts', 'utf8');

for (const [targetId, sourceId] of Object.entries(copyMap)) {
  if (!COLLEGE_IMAGES[targetId] && COLLEGE_IMAGES[sourceId]) {
    const entry = `  "${targetId}": "${COLLEGE_IMAGES[sourceId]}",\n`;
    content = content.replace('export const COLLEGE_IMAGES: Record<string, string> = {\n', 'export const COLLEGE_IMAGES: Record<string, string> = {\n' + entry);
    console.log(`Added image mapping for ${targetId} from ${sourceId}`);
  }
}

fs.writeFileSync('src/data/collegeImages.ts', content, 'utf8');
console.log('Updated collegeImages.ts');
