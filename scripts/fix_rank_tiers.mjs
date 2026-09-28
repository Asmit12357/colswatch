import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const COLLEGES_FILE = path.join(__dirname, '..', 'src', 'data', 'colleges.ts');

const csRankings = {
  'top-5': ['mit', 'stanford', 'carnegie-mellon', 'cmu', 'berkeley', 'uiuc', 'urbana-champaign', 'caltech', 'georgia-tech', 'cornell'],
  'top-10': ['princeton', 'washington', 'ucla', 'columbia', 'harvard', 'ut-austin', 'michigan', 'ann-arbor'],
  'top-15': ['wisconsin', 'madison', 'purdue', 'umd', 'college-park', 'duke', 'brown', 'rice', 'usc', 'southern-california', 'northwestern', 'johns-hopkins', 'penn', 'upenn', 'nyu']
};

const engRankings = {
  'top-5': ['mit', 'stanford', 'georgia-tech', 'berkeley', 'caltech', 'uiuc', 'urbana-champaign'],
  'top-10': ['michigan', 'ann-arbor', 'purdue', 'carnegie-mellon', 'cmu', 'cornell', 'ut-austin', 'texas-a-m', 'texas-am'],
  'top-15': ['northwestern', 'ucla', 'virginia-tech', 'princeton', 'columbia', 'duke', 'wisconsin', 'madison', 'usc', 'southern-california', 'rice', 'johns-hopkins']
};

const busRankings = {
  'top-5': ['upenn', 'penn', 'mit', 'berkeley', 'michigan', 'ann-arbor', 'nyu'],
  'top-10': ['uva', 'virginia', 'indiana', 'ut-austin', 'cornell', 'usc', 'southern-california', 'georgetown', 'emory'],
  'top-15': ['unc', 'chapel-hill', 'washu', 'st-louis', 'boston-college', 'wisconsin', 'madison', 'ohio-state', 'georgia-tech', 'uiuc', 'urbana-champaign', 'wake-forest', 'notre-dame']
};

const premedRankings = {
  'top-5': ['harvard', 'johns-hopkins', 'stanford', 'duke', 'ucsf', 'berkeley', 'upenn', 'penn', 'columbia', 'washu', 'st-louis'],
  'top-10': ['yale', 'ucla', 'michigan', 'ann-arbor', 'northwestern', 'cornell', 'emory', 'unc', 'chapel-hill'],
  'top-15': ['vanderbilt', 'wisconsin', 'madison', 'case-western', 'brown', 'nyu', 'tufts', 'georgetown', 'pittsburgh', 'ohio-state']
};

// Known LACs and international schools to downgrade
const lacs = ['carleton', 'williams', 'amherst', 'bowdoin', 'swarthmore', 'pomona', 'wellesley', 'middlebury', 'davidson', 'washington-and-lee', 'haverford', 'vassar', 'grinnell', 'macalester'];
const international = ['oxford', 'cambridge', 'eth-zurich', 'toronto', 'mcgill', 'ubc', 'imperial', 'ucl'];

function determineTier(id, category, currentTier) {
  let rankings;
  if (category === 'cs') rankings = csRankings;
  else if (category === 'engineering') rankings = engRankings;
  else if (category === 'business') rankings = busRankings;
  else if (category === 'pre-med') rankings = premedRankings;
  else return currentTier;

  let newTier = 'strong';
  for (const [tier, ids] of Object.entries(rankings)) {
    if (ids.some(keyword => id.includes(keyword) || id === keyword)) {
      newTier = tier;
      break;
    }
  }

  // Downgrades for LACs and International
  if (lacs.some(keyword => id.includes(keyword) || id === keyword)) {
    if (category === 'cs' || category === 'engineering' || category === 'business') {
      newTier = 'strong';
    } else if (newTier === 'top-5' || newTier === 'top-10') {
      newTier = 'top-15';
    }
  } else if (international.some(keyword => id.includes(keyword) || id === keyword)) {
    if (newTier === 'top-5') newTier = 'top-10';
  }

  return newTier;
}

async function fixRankTiers() {
  console.log('Reading colleges.ts...');
  const data = fs.readFileSync(COLLEGES_FILE, 'utf8');

  let changes = 0;
  
  // Adjusted regex to match double quotes used in the TS file
  // Using lazy matching [\s\S]*? to prevent matching too much
  const regex = /"id":\s*"([^"]+)"[\s\S]*?"popularMajors":\s*\[([\s\S]*?)\]/g;
  
  let modifiedData = data.replace(regex, (match, id, popularMajorsStr) => {
    let modifiedMajors = popularMajorsStr;
    const majorRegex = /({[^}]*"category":\s*"([^"]+)"[^}]*"rankTier":\s*"([^"]+)"[^}]*})/g;
    
    modifiedMajors = modifiedMajors.replace(majorRegex, (majorMatch, fullObj, category, currentTier) => {
      const newTier = determineTier(id, category, currentTier);
      if (newTier !== currentTier) {
        changes++;
        return fullObj.replace(`"rankTier": "${currentTier}"`, `"rankTier": "${newTier}"`);
      }
      return majorMatch;
    });
    
    return match.replace(popularMajorsStr, modifiedMajors);
  });

  fs.writeFileSync(COLLEGES_FILE, modifiedData, 'utf8');
  console.log(`Updated colleges.ts. Total rankTier corrections made: ${changes}`);
}

fixRankTiers();
