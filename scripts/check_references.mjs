import fs from 'fs';

const removeIds = new Set(JSON.parse(fs.readFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/remove_ids.json', 'utf8')));
const images = fs.readFileSync('src/data/collegeImages.ts', 'utf8');

const inImages = [...removeIds].filter(id => images.includes(`"${id}"`));
console.log('Removed IDs in collegeImages.ts:', inImages);

// Check if any other files in src/ reference these IDs
const srcFiles = [];
function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const full = dir + '/' + f;
    if (fs.statSync(full).isDirectory()) walk(full);
    else if (f.endsWith('.astro') || f.endsWith('.ts')) srcFiles.push(full);
  }
}
walk('src');

const fileRefs = {};
for (const file of srcFiles) {
  if (file.includes('colleges.ts') || file.includes('collegeImages.ts')) continue;
  const content = fs.readFileSync(file, 'utf8');
  for (const id of removeIds) {
    if (content.includes(`'${id}'`) || content.includes(`"${id}"`)) {
      if (!fileRefs[id]) fileRefs[id] = [];
      fileRefs[id].push(file);
    }
  }
}
console.log('Other file references to removed IDs:', fileRefs);
