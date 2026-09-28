// scripts/apply_data_repair.mjs
import fs from 'fs';
import { COLLEGES, MAJOR_CATEGORIES, REGIONS, SETTINGS, SIZE_TIERS, PRIORITIES } from '../src/data/colleges.ts';

const removeIds = new Set(JSON.parse(fs.readFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/remove_ids.json', 'utf8')));
const standaloneUpdates = JSON.parse(fs.readFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/standalone_updates.json', 'utf8'));

// Also curated descriptions for the 25 kept duplicate items
const kept25Descriptions = {
  'juniata-college': 'Distinctive Pennsylvania liberal arts college renowned for its student-designed Programs of Emphasis (POE), Peace Studies institute, and standout pre-health outcomes.',
  'susquehanna-univ': 'Central Pennsylvania university recognized for the Sigmund Weis School of Business, creative writing, and the GO program requiring cross-cultural study for all students.',
  'stockton-nj': 'Public university in southern New Jersey adjacent to the Pinelands National Reserve, known for marine science, environmental studies, and health sciences.',
  'hampden-sydney-va': 'Historic Virginia men liberal arts college dedicated to forming good men and good citizens, acclaimed for rhetoric, economics, and leadership development.',
  'uncw-wilmington': 'Coastal North Carolina research university acclaimed for marine biology, coastal engineering, nursing, and creative writing near Wrightsville Beach.',
  'app-state': 'Blue Ridge Mountain public university in Boone celebrated for sustainable development, building sciences, teacher education, and outdoor recreation.',
  'ecu-carolina': 'Public research university in Greenville recognized as North Carolina top producer of healthcare workers and educators, with renowned programs in nursing and medicine.',
  'wofford-college': 'Historic Spartanburg liberal arts college known for pre-law, pre-med, business economics, and its distinctive January Interim term.',
  'cofc-charleston': 'Public liberal arts and sciences university in historic Charleston, SC, known for marine biology, historic preservation, international business, and Southern charm.',
  'fau-florida': 'Rapidly rising public research institution in Boca Raton, recognized for ocean engineering, neuroscience partnerships with Max Planck, and business.',
  'unf-florida': 'Public university in Jacksonville nestled in a 1,300-acre nature preserve, known for coastal biology, transportation and logistics, and nursing.',
  'rollins-college': 'Premier liberal arts college on Lake Virginia in Winter Park, celebrated for Crummer Graduate School of Business, international relations, and close faculty mentorship.',
  'wmu-michigan': 'Major public research university in Kalamazoo recognized for the College of Aviation, paper engineering, music performance, and the Haworth College of Business.',
  'gvsu-michigan': 'Comprehensive public university in Allendale and Grand Rapids known for health professions, engineering, education, and high undergraduate engagement.',
  'csusm': 'Modern Southern California state university in northern San Diego County acclaimed for nursing, biotechnology, and veterans services.',
  'csun': 'Major Los Angeles public university in the San Fernando Valley celebrated for media arts, film production, Deaf studies, and business.',
  'sfsu': 'Vibrant urban university in San Francisco acclaimed for the College of Ethnic Studies, cinema, creative writing, and social justice activism.',
  'st-marys-ca': 'Lasallian Catholic liberal arts college in the Moraga hills, renowned for its Collegiate Seminar Great Books curriculum and business programs.',
  'wwu-wa': 'Bellingham public university overlooking Puget Sound, recognized for environmental sciences at Huxley College, industrial design, and education.',
  'unlv-nevada': 'Top-tier urban research university in Las Vegas, home to the world #1 William F. Harrah College of Hospitality, law, and gaming innovation.',
  'unr-reno': 'Nevada historic land-grant research university at the foot of the Sierra Nevada, famed for earthquake engineering, journalism, and mining.',
  'nau-arizona': 'High-altitude public research university in Flagstaff acclaimed for forestry, astronomy, hotel and restaurant management, and physical therapy.'
};

console.log('Original count:', COLLEGES.length);
console.log('Removing', removeIds.size, 'duplicate IDs...');

const updatedColleges = [];
const seenIds = new Set();
const seenNames = new Set();

for (const college of COLLEGES) {
  if (removeIds.has(college.id)) {
    continue;
  }

  // Clone object
  const c = JSON.parse(JSON.stringify(college));

  // Check standalone updates
  if (standaloneUpdates[c.id]) {
    const u = standaloneUpdates[c.id];
    c.academics.acceptanceRate = u.acceptanceRate;
    c.academics.sat25 = u.sat25;
    c.academics.sat75 = u.sat75;
    if (u.act25) c.academics.act25 = u.act25;
    if (u.act75) c.academics.act75 = u.act75;
    c.tuition.avgNetPrice = u.avgNetPrice;
    if (u.inState) c.tuition.inState = u.inState;
    if (u.outOfState) c.tuition.outOfState = u.outOfState;
    if (u.undergradEnrollment) {
      c.undergradEnrollment = u.undergradEnrollment;
      c.sizeTier = c.undergradEnrollment < 5000 ? 'small' : c.undergradEnrollment <= 15000 ? 'medium' : 'large';
    }
    c.description = u.description;
    c.highlights = u.highlights;
  }

  if (kept25Descriptions[c.id]) {
    c.description = kept25Descriptions[c.id];
  }

  seenIds.add(c.id);
  seenNames.add(c.name.toLowerCase().trim().replace(/^(the\s+)/, '').replace(/[^a-z0-9]/g, ''));
  updatedColleges.push(c);
}

console.log('New colleges count:', updatedColleges.length);

// Generate colleges.ts content
const prefix = `export interface College {
  id: string;
  name: string;
  shortName: string;
  slug: string;
  city: string;
  state: string;
  country: string;
  region: 'northeast' | 'west' | 'south' | 'midwest' | 'mid-atlantic' | 'international';
  setting: 'urban' | 'suburban' | 'college-town' | 'rural';
  type: 'public' | 'private';
  undergradEnrollment: number;
  sizeTier: 'small' | 'medium' | 'large'; // small: <5k, medium: 5k-15k, large: 15k+
  tuition: {
    inState: number;
    outOfState: number;
    avgNetPrice: number;
    tuitionNote?: string;
  };
  financialAid: {
    meetsFullNeed: boolean;
    needBlind: boolean;
    pctReceivingAid: number;
  };
  academics: {
    acceptanceRate: number; // percentage, e.g. 4 for 4%
    sat25: number;
    sat75: number;
    act25: number;
    act75: number;
    avgGpa: number;
  };
  popularMajors: Array<{
    name: string;
    category: 'cs' | 'engineering' | 'business' | 'pre-med' | 'humanities' | 'social-sciences' | 'natural-sciences' | 'arts';
    rankTier: 'top-5' | 'top-10' | 'top-15' | 'strong';
  }>;
  strengths: Array<'career' | 'research' | 'sports' | 'diversity' | 'value'>;
  highlights: string[];
  description: string;
  website: string;
  founded: number;
}

export const COLLEGES: College[] = ${JSON.stringify(updatedColleges, null, 2)};

export const MAJOR_CATEGORIES = ${JSON.stringify(MAJOR_CATEGORIES, null, 2)} as const;

export const REGIONS = ${JSON.stringify(REGIONS, null, 2)} as const;

export const SETTINGS = ${JSON.stringify(SETTINGS, null, 2)} as const;

export const SIZE_TIERS = ${JSON.stringify(SIZE_TIERS, null, 2)} as const;

export const PRIORITIES = ${JSON.stringify(PRIORITIES, null, 2)} as const;
`;

fs.writeFileSync('src/data/colleges.ts', prefix, 'utf8');
console.log('Successfully wrote repaired colleges.ts!');
