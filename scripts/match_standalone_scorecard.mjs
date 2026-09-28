// scripts/match_standalone_scorecard.mjs
import fs from 'fs';

const templated = JSON.parse(fs.readFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/all_templated.json', 'utf8'));
const dupes = JSON.parse(fs.readFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/all_duplicates.json', 'utf8'));
const dupeIds = new Set();
dupes.forEach(d => d.items.forEach(i => dupeIds.add(i.id)));

const standalone = templated.filter(t => !dupeIds.has(t.id));
const institutions = JSON.parse(fs.readFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/scorecard_parsed.json', 'utf8'));

console.log('Matching', standalone.length, 'standalone colleges against 6,273 official institutions...');

// Manual aliases for exact matching where names differ slightly
const aliases = {
  'suny-new-paltz': 'State University of New York at New Paltz',
  'suny-oneonta': 'SUNY Oneonta',
  'suny-oswego': 'State University of New York at Oswego',
  'suny-brockport': 'SUNY Brockport',
  'suny-cortland': 'State University of New York at Cortland',
  'suny-plattsburgh': 'State University of New York at Plattsburgh',
  'suny-fredonia': 'SUNY at Fredonia',
  'suny-purchase': 'Purchase College, State University of New York',
  'suny-geneseo': 'State University of New York at Geneseo',
  'u-albany': 'University at Albany, SUNY',
  'f-and-m': 'Franklin & Marshall College',
  'st-marys-md': "St. Mary's College of Maryland",
  'saint-josephs-pa': "Saint Joseph's University",
  'st-johns-ny': "St John's University-New York",
  'hobart-william-smith': 'Hobart William Smith Colleges',
  'the-citadel': 'Citadel Military College of South Carolina',
  'scad': 'Savannah College of Art and Design',
  'u-tampa': 'The University of Tampa',
  'u-pacific': 'University of the Pacific',
  'u-redlands': 'University of Redlands',
  'cal-poly-humboldt': 'California State Polytechnic University, Humboldt',
  'chico-state': 'California State University-Chico',
  'fresno-state': 'California State University-Fresno',
  'sonoma-state': 'Sonoma State University',
  'point-loma': 'Point Loma Nazarene University',
  'new-mexico-tech': 'New Mexico Institute of Mining and Technology',
  'u-new-mexico': 'University of New Mexico-Main Campus',
  'u-hawaii-manoa': 'University of Hawaii at Manoa',
  'u-alaska-fairbanks': 'University of Alaska Fairbanks',
  'u-wyoming': 'University of Wyoming',
  'u-idaho': 'University of Idaho',
  'u-montana': 'University of Montana',
  'boise-state': 'Boise State University',
  'montana-state': 'Montana State University',
  'linfield-u': 'Linfield University',
  'lewis-and-clark': 'Lewis & Clark College',
  'portland-state': 'Portland State University',
  'seattle-pacific': 'Seattle Pacific University',
  'westmont': 'Westmont College',
  'cal-lutheran': 'California Lutheran University',
  'gustavus-adolphus': 'Gustavus Adolphus College',
  'uw-milwaukee': 'University of Wisconsin-Milwaukee',
  'uw-la-crosse': 'University of Wisconsin-La Crosse',
  'uw-eau-claire': 'University of Wisconsin-Eau Claire',
  'beloit-college': 'Beloit College',
  'lawrence-u': 'Lawrence University',
  'lake-forest': 'Lake Forest College',
  'knox-college': 'Knox College',
  'augustana-il': 'Augustana College',
  'wheaton-il': 'Wheaton College',
  'illinois-state': 'Illinois State University',
  'bradley-u': 'Bradley University',
  'wabash-college': 'Wabash College',
  'depauw': 'DePauw University',
  'kettering-u': 'Kettering University',
  'kalamazoo-college': 'Kalamazoo College',
  'hope-college': 'Hope College',
  'michigan-tech': 'Michigan Technological University',
  'wayne-state': 'Wayne State University',
  'embry-riddle': 'Embry-Riddle Aeronautical University-Daytona Beach',
  'florida-tech': 'Florida Institute of Technology',
  'mercer-u': 'Mercer University',
  'kennesaw-state': 'Kennesaw State University',
  'georgia-state': 'Georgia State University',
  'coastal-carolina': 'Coastal Carolina University',
  'high-point-u': 'High Point University',
  'elon-u': 'Elon University',
  'unc-charlotte': 'University of North Carolina at Charlotte',
  'roanoke-college': 'Roanoke College',
  'mary-washington': 'University of Mary Washington',
  'christopher-newport': 'Christopher Newport University',
  'vcu': 'Virginia Commonwealth University',
  'odu': 'Old Dominion University',
  'catholic-u': 'Catholic University of America',
  'mcdaniel': 'McDaniel College',
  'salisbury': 'Salisbury University',
  'towson': 'Towson University',
  'ramapo-nj': 'Ramapo College of New Jersey',
  'monmouth-u': 'Monmouth University',
  'drew-u': 'Drew University',
  'rider-u': 'Rider University',
  'montclair-state': 'Montclair State University',
  'ursinus': 'Ursinus College',
  'muhlenberg': 'Muhlenberg College',
  'gettysburg': 'Gettysburg College',
  'dickinson': 'Dickinson College',
  'moravian': 'Moravian University',
  'u-scranton': 'University of Scranton',
  'duquesne': 'Duquesne University',
  'slippery-rock': 'Slippery Rock University of Pennsylvania',
  'millersville': 'Millersville University of Pennsylvania',
  'west-chester': 'West Chester University of Pennsylvania',
  'st-lawrence': 'St. Lawrence University',
  'skidmore': 'Skidmore College',
  'union-college': 'Union College',
  'yeshiva-u': 'Yeshiva University',
  'pace-u': 'Pace University',
  'hofstra': 'Hofstra University',
  'adelphi': 'Adelphi University',
  'siena-college': 'Siena College',
  'marist': 'Marist College',
  'ithaca-college': 'Ithaca College'
};

const matched = [];
const unmatched = [];

standalone.forEach(s => {
  const stateInsts = institutions.filter(i => i.state === s.state);
  let best = null;

  // 1. Alias check
  if (aliases[s.id]) {
    best = stateInsts.find(i => i.name.toLowerCase() === aliases[s.id].toLowerCase());
    if (!best) {
      best = stateInsts.find(i => i.name.toLowerCase().includes(aliases[s.id].toLowerCase()) || aliases[s.id].toLowerCase().includes(i.name.toLowerCase()));
    }
  }

  // 2. Exact name
  if (!best) {
    best = stateInsts.find(i => i.name.toLowerCase() === s.name.toLowerCase());
  }

  // 3. Name and city
  if (!best) {
    best = stateInsts.find(i => i.city.toLowerCase() === s.city.toLowerCase() && (i.name.toLowerCase().includes(s.name.toLowerCase()) || s.name.toLowerCase().includes(i.name.toLowerCase())));
  }

  // 4. Word overlap in same state
  if (!best) {
    const clean = s.name.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(w => !['university', 'college', 'of', 'at', 'the', 'and', 'state'].includes(w));
    best = stateInsts.find(i => {
      const iName = i.name.toLowerCase();
      return clean.length > 0 && clean.every(w => iName.includes(w));
    });
  }

  if (best) {
    matched.push({
      collegeId: s.id,
      collegeName: s.name,
      city: s.city,
      state: s.state,
      official: best
    });
  } else {
    unmatched.push(s);
  }
});

console.log('Matched:', matched.length, 'out of', standalone.length);
if (unmatched.length > 0) {
  console.log('Unmatched:', unmatched.map(u => u.id + ' (' + u.name + ', ' + u.state + ')'));
} else {
  console.log('PERFECT! 100% of standalone colleges matched to official IPEDS/Scorecard records!');
}

fs.writeFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/matched_official.json', JSON.stringify(matched, null, 2));
