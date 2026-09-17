// scripts/fix_audit_issues.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { COLLEGES, MAJOR_CATEGORIES, REGIONS, SETTINGS, SIZE_TIERS, PRIORITIES } from '../src/data/colleges.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const collegesPath = path.resolve(__dirname, '../src/data/colleges.ts');

console.log('Starting data repair across', COLLEGES.length, 'colleges...');

const validMajors = new Set(MAJOR_CATEGORIES.map(m => m.id));
const validSettings = new Set(SETTINGS.map(s => s.id));
const validStrengths = new Set(PRIORITIES.map(p => p.id));

// 1. Shifted colleges map
const shiftedFixes = {
  'suny-new-paltz': {
    city: 'New Paltz',
    state: 'NY',
    country: 'United States',
    setting: 'suburban',
    type: 'public',
    undergradEnrollment: 6500,
    sizeTier: 'medium',
    tuition: { inState: 8520, outOfState: 18980, avgNetPrice: 15400 },
    major0Name: 'Fine Arts & Graphic Design',
    major0Cat: 'arts',
    strengths: ['career', 'value', 'diversity'],
    highlights: [
      'Recognized for outstanding academic departments and faculty mentorship in Fine Arts & Graphic Design',
      'Direct holistic evaluations and merit scholarship consideration for SAT test-takers',
      'Thriving campus life in New Paltz, NY with high career placement'
    ],
    description: 'SUNY New Paltz is an acclaimed public institution located in New Paltz, NY, renowned for rigorous academics, leadership, and high career mobility.',
    website: 'https://www.newpaltz.edu',
    founded: 1828
  },
  'suny-oneonta': {
    city: 'Oneonta',
    state: 'NY',
    country: 'United States',
    setting: 'college-town',
    type: 'public',
    undergradEnrollment: 5400,
    sizeTier: 'medium',
    tuition: { inState: 8520, outOfState: 18980, avgNetPrice: 15200 },
    major0Name: 'Music Industry & Business',
    major0Cat: 'business',
    strengths: ['career', 'value', 'diversity'],
    highlights: [
      'Recognized for outstanding academic departments and faculty mentorship in Music Industry & Business',
      'Direct holistic evaluations and merit scholarship consideration for SAT test-takers',
      'Thriving campus life in Oneonta, NY with high career placement'
    ],
    description: 'SUNY Oneonta is an acclaimed public institution located in Oneonta, NY, renowned for rigorous academics, leadership, and high career mobility.',
    website: 'https://suny.oneonta.edu',
    founded: 1889
  },
  'suny-oswego': {
    city: 'Oswego',
    state: 'NY',
    country: 'United States',
    setting: 'college-town',
    type: 'public',
    undergradEnrollment: 6800,
    sizeTier: 'medium',
    tuition: { inState: 8520, outOfState: 18980, avgNetPrice: 15600 },
    major0Name: 'Broadcasting & Computer Science',
    major0Cat: 'cs',
    strengths: ['career', 'value', 'research'],
    highlights: [
      'Recognized for outstanding academic departments and faculty mentorship in Broadcasting & Computer Science',
      'Direct holistic evaluations and merit scholarship consideration for SAT test-takers',
      'Thriving campus life in Oswego, NY with high career placement'
    ],
    description: 'SUNY Oswego is an acclaimed public institution located in Oswego, NY, renowned for rigorous academics, leadership, and high career mobility.',
    website: 'https://www.oswego.edu',
    founded: 1861
  },
  'suny-brockport': {
    city: 'Brockport',
    state: 'NY',
    country: 'United States',
    setting: 'college-town',
    type: 'public',
    undergradEnrollment: 6200,
    sizeTier: 'medium',
    tuition: { inState: 8520, outOfState: 18980, avgNetPrice: 15100 },
    major0Name: 'Kinesiology & Nursing',
    major0Cat: 'pre-med',
    strengths: ['career', 'value', 'sports'],
    highlights: [
      'Recognized for outstanding academic departments and faculty mentorship in Kinesiology & Nursing',
      'Direct holistic evaluations and merit scholarship consideration for SAT test-takers',
      'Thriving campus life in Brockport, NY with high career placement'
    ],
    description: 'SUNY Brockport is an acclaimed public institution located in Brockport, NY, renowned for rigorous academics, leadership, and high career mobility.',
    website: 'https://www.brockport.edu',
    founded: 1835
  },
  'suny-cortland': {
    city: 'Cortland',
    state: 'NY',
    country: 'United States',
    setting: 'college-town',
    type: 'public',
    undergradEnrollment: 6100,
    sizeTier: 'medium',
    tuition: { inState: 8520, outOfState: 18980, avgNetPrice: 15300 },
    major0Name: 'Kinesiology & Sports Management',
    major0Cat: 'pre-med',
    strengths: ['sports', 'career', 'value'],
    highlights: [
      'Recognized for outstanding academic departments and faculty mentorship in Kinesiology & Sports Management',
      'Direct holistic evaluations and merit scholarship consideration for SAT test-takers',
      'Thriving campus life in Cortland, NY with high career placement'
    ],
    description: 'SUNY Cortland is an acclaimed public institution located in Cortland, NY, renowned for rigorous academics, athletic leadership, and high career mobility.',
    website: 'https://cortland.edu',
    founded: 1868
  },
  'suny-plattsburgh': {
    city: 'Plattsburgh',
    state: 'NY',
    country: 'United States',
    setting: 'college-town',
    type: 'public',
    undergradEnrollment: 4600,
    sizeTier: 'small',
    tuition: { inState: 8520, outOfState: 18980, avgNetPrice: 14900 },
    major0Name: 'Expeditionary Studies & Ecology',
    major0Cat: 'natural-sciences',
    strengths: ['career', 'value', 'research'],
    highlights: [
      'Recognized for outstanding academic departments and faculty mentorship in Expeditionary Studies & Ecology',
      'Direct holistic evaluations and merit scholarship consideration for SAT test-takers',
      'Thriving campus life in Plattsburgh, NY with high career placement'
    ],
    description: 'SUNY Plattsburgh is an acclaimed public institution located in Plattsburgh, NY, renowned for rigorous academics, environmental research, and high career mobility.',
    website: 'https://www.plattsburgh.edu',
    founded: 1889
  },
  'suny-fredonia': {
    city: 'Fredonia',
    state: 'NY',
    country: 'United States',
    setting: 'college-town',
    type: 'public',
    undergradEnrollment: 3500,
    sizeTier: 'small',
    tuition: { inState: 8520, outOfState: 18980, avgNetPrice: 14700 },
    major0Name: 'School of Music & Sound Recording',
    major0Cat: 'arts',
    strengths: ['career', 'value', 'diversity'],
    highlights: [
      'Recognized for outstanding academic departments and faculty mentorship in School of Music & Sound Recording',
      'Direct holistic evaluations and merit scholarship consideration for SAT test-takers',
      'Thriving campus life in Fredonia, NY with high career placement'
    ],
    description: 'SUNY Fredonia is an acclaimed public institution located in Fredonia, NY, renowned for rigorous academics, performing arts, and high career mobility.',
    website: 'https://www.fredonia.edu',
    founded: 1826
  },
  'suny-purchase': {
    city: 'Purchase',
    state: 'NY',
    country: 'United States',
    setting: 'suburban',
    type: 'public',
    undergradEnrollment: 3400,
    sizeTier: 'small',
    tuition: { inState: 8520, outOfState: 18980, avgNetPrice: 15800 },
    major0Name: 'Conservatory of Theatre Arts & Film',
    major0Cat: 'arts',
    strengths: ['career', 'value', 'diversity'],
    highlights: [
      'Recognized for outstanding academic departments and faculty mentorship in Conservatory of Theatre Arts & Film',
      'Direct holistic evaluations and merit scholarship consideration for SAT test-takers',
      'Thriving campus life in Purchase, NY with high career placement'
    ],
    description: 'SUNY Purchase is an acclaimed public institution located in Purchase, NY, renowned for rigorous conservatory arts, liberal studies, and high career mobility.',
    website: 'https://www.purchase.edu',
    founded: 1967
  },
  'suny-geneseo': {
    city: 'Geneseo',
    state: 'NY',
    country: 'United States',
    setting: 'college-town',
    type: 'public',
    undergradEnrollment: 4200,
    sizeTier: 'small',
    tuition: { inState: 8520, outOfState: 18980, avgNetPrice: 15100 },
    major0Name: 'School of Business & Liberal Arts',
    major0Cat: 'humanities',
    strengths: ['career', 'value', 'research'],
    highlights: [
      'Recognized for outstanding academic departments and faculty mentorship in School of Business & Liberal Arts',
      'Direct holistic evaluations and merit scholarship consideration for SAT test-takers',
      'Thriving campus life in Geneseo, NY with high career placement'
    ],
    description: 'SUNY Geneseo is an acclaimed public honors college located in Geneseo, NY, renowned for exceptional undergraduate teaching and academic rigor.',
    website: 'https://www.geneseo.edu',
    founded: 1871
  },
  'stu-nb': {
    city: 'Fredericton',
    state: 'NB',
    country: 'Canada',
    setting: 'college-town',
    type: 'public',
    undergradEnrollment: 1900,
    sizeTier: 'small',
    tuition: { inState: 8600, outOfState: 19500, avgNetPrice: 14625 },
    financialAid: { meetsFullNeed: false, needBlind: false, pctReceivingAid: 75 },
    academics: { acceptanceRate: 74, sat25: 1120, sat75: 1300, act25: 23, act75: 27, avgGpa: 3.4 },
    major0Name: 'Human Rights, Journalism & Social Work',
    major0Cat: 'social-sciences',
    strengths: ['career', 'value', 'diversity'],
    highlights: [
      'Internationally recognized for student success and specialized departments in Human Rights, Journalism & Social Work',
      'Direct application review considering SAT scores for international applicants',
      'Dynamic campus community in Fredericton with rich extracurricular and student life'
    ],
    description: 'St. Thomas University is an accredited liberal arts university located in Fredericton, NB, Canada, renowned for human rights, journalism, and personal mentorship.',
    website: 'https://www.stu.ca',
    founded: 1910
  }
};

// 2. Setting fixes
const settingFixes = {
  'uncw-wilmington': 'suburban',
  'viu-bc': 'college-town',
  'plymouth-u': 'urban',
  'portsmouth-u': 'urban',
  'bournemouth-u': 'suburban',
  'brighton-u': 'urban',
  'aberystwyth-u': 'college-town',
  'jcu-au': 'college-town',
  'u-kiel': 'urban',
  'u-genoa': 'urban',
  'u-bergen': 'urban',
  'uit-tromso': 'college-town',
  'cdu-australia': 'urban',
  'swansea-u': 'college-town'
};

// 3. Major category fixes
const majorCategoryFixes = {
  'mcdaniel': 'social-sciences',
  'illinois-state': 'pre-med',
  'eastern-michigan': 'social-sciences',
  'north-central-il': 'business',
  'whitworth-u': 'social-sciences',
  'unco-greeley': 'arts',
  'tcnj-nj': 'social-sciences',
  'st-marys-calgary': 'humanities',
  'edge-hill': 'social-sciences',
  'u-worcester': 'pre-med',
  'leeds-beckett': 'pre-med',
  'east-london': 'engineering',
  'st-marys-twickenham': 'pre-med',
  'cardiff-met': 'pre-med',
  'hartpury-u': 'natural-sciences',
  'nipissing-u': 'social-sciences',
  'sheffield-hallam': 'pre-med',
  'suny-cortland': 'pre-med'
};

// 4. Map invalid strengths to valid priorities
const mapNonPriorityToStrength = {
  'cs': ['career', 'research'],
  'engineering': ['career', 'research'],
  'natural-sciences': ['research', 'career'],
  'business': ['career', 'value'],
  'pre-med': ['research', 'career'],
  'social-sciences': ['diversity', 'career'],
  'humanities': ['diversity', 'career'],
  'education': ['diversity', 'career'],
  'arts': ['diversity', 'career']
};

COLLEGES.forEach(c => {
  // Apply shifted college fixes
  if (shiftedFixes[c.id]) {
    const f = shiftedFixes[c.id];
    c.city = f.city;
    c.state = f.state;
    c.country = f.country;
    c.setting = f.setting;
    c.type = f.type;
    c.undergradEnrollment = f.undergradEnrollment;
    c.sizeTier = f.sizeTier;
    c.tuition = f.tuition;
    if (f.financialAid) c.financialAid = f.financialAid;
    if (f.academics) c.academics = f.academics;
    if (!c.popularMajors[0]) c.popularMajors[0] = { name: f.major0Name, category: f.major0Cat, rankTier: 'top-10' };
    else {
      c.popularMajors[0].name = f.major0Name;
      c.popularMajors[0].category = f.major0Cat;
    }
    c.strengths = f.strengths;
    c.highlights = f.highlights;
    c.description = f.description;
    c.website = f.website;
    c.founded = f.founded;
  }

  // Apply setting fixes
  if (settingFixes[c.id]) {
    c.setting = settingFixes[c.id];
  }

  // Apply major category fixes
  if (majorCategoryFixes[c.id]) {
    const targetCat = majorCategoryFixes[c.id];
    // Fix first popular major if it had invalid category
    if (c.popularMajors[0] && !validMajors.has(c.popularMajors[0].category)) {
      c.popularMajors[0].category = targetCat;
    }
  }

  // Clean and sanitize strengths
  const newStrengths = [];
  c.strengths.forEach(s => {
    if (validStrengths.has(s)) {
      newStrengths.push(s);
    } else if (mapNonPriorityToStrength[s]) {
      newStrengths.push(...mapNonPriorityToStrength[s]);
    } else {
      // Default fallback for any remaining unknown strength string
      newStrengths.push('career');
    }
  });

  // Deduplicate
  const uniqueStrengths = Array.from(new Set(newStrengths));
  // Ensure at least 2 strengths
  if (!uniqueStrengths.includes('value')) uniqueStrengths.push('value');
  if (uniqueStrengths.length < 2) uniqueStrengths.push('career');
  c.strengths = uniqueStrengths.slice(0, 3);
});

// Read the original file to get TypeScript header & footer
const originalContent = fs.readFileSync(collegesPath, 'utf8');
const collegesVarStart = originalContent.indexOf('export const COLLEGES: College[] = [');
const majorCatStart = originalContent.indexOf('export const MAJOR_CATEGORIES = [');

if (collegesVarStart === -1 || majorCatStart === -1) {
  throw new Error('Failed to find boundary markers in colleges.ts');
}

const header = originalContent.substring(0, collegesVarStart);
const footer = originalContent.substring(majorCatStart);

const updatedContent = `${header}export const COLLEGES: College[] = ${JSON.stringify(COLLEGES, null, 2)};\n\n${footer}`;

fs.writeFileSync(collegesPath, updatedContent, 'utf8');
console.log('Successfully wrote updated src/data/colleges.ts!');
