// scripts/test_matching.mjs - Invariant tests for the college matching engine.
// Run with: npm run test:matching
import { COLLEGES } from '../src/data/colleges.ts';
import { rankColleges, calculateCollegeMatch, estimateNetPrice, abroadPrice, abroadLivingCost, testPolicy } from '../src/data/matching.ts';
import { classifyTier, actToSat } from '../src/data/admissions.ts';

let failures = 0;
let checks = 0;
function check(condition, message) {
  checks++;
  if (!condition) {
    failures++;
    if (failures <= 25) console.error('FAIL:', message);
  }
}

// ── 0. No college is listed twice (same website = same institution) ──
const siteOwners = new Map();
for (const c of COLLEGES) {
  const host = new URL(c.website).hostname.replace(/^www\./, '');
  check(!siteOwners.has(host), `${c.id} duplicates ${siteOwners.get(host)} (both use ${host})`);
  siteOwners.set(host, c.id);
}

const TIER_ORDER = { Reach: 0, Target: 1, Safety: 2 };
const US_REGIONS = ['northeast', 'mid-atlantic', 'south', 'midwest', 'west'];

// ── 1. Tier guard rails hold for every college at every score ──
for (const c of COLLEGES) {
  const a = c.academics;
  for (const sat of [900, 1100, 1300, 1450, 1600]) {
    const tier = classifyTier(a, sat, 3.6);
    if (a.acceptanceRate < 25) check(tier === 'Reach', `${c.id}: <25% admit must be Reach (got ${tier} at ${sat})`);
    if (a.acceptanceRate < 50) check(tier !== 'Safety', `${c.id}: <50% admit must never be Safety (sat ${sat})`);
  }
}

// ── 2. A higher SAT never makes a college harder to get into ──
for (const c of COLLEGES) {
  let prev = -1;
  for (let sat = 800; sat <= 1600; sat += 50) {
    const rank = TIER_ORDER[classifyTier(c.academics, sat, null)];
    check(rank >= prev, `${c.id}: tier got worse as SAT rose to ${sat}`);
    prev = rank;
  }
}

// ── 3. Missing SAT data never makes a college a free "Safety" for weak scores ──
for (const c of COLLEGES.filter(x => !x.academics.sat25 && x.academics.acceptanceRate < 75)) {
  const tier = classifyTier(c.academics, 1600, 2.5);
  check(tier !== 'Safety', `${c.id}: no-SAT college should not be a Safety for a 2.5 GPA student`);
}

// ── 4. Pricing ──
for (const c of COLLEGES) {
  const { price, basis } = estimateNetPrice(c, 'TX');
  if (c.country !== 'United States') {
    check(basis === 'abroad' && price === abroadPrice(c) + abroadLivingCost(c), `${c.id}: non-US college should use abroad pricing plus living costs`);
    check(price >= Math.round(c.tuition.outOfState * 0.85) - 50, `${c.id}: abroad price below 85% of international tuition`);
  } else if (c.type === 'public' && c.state !== 'TX') {
    check(price === c.tuition.avgNetPrice + Math.max(0, c.tuition.outOfState - c.tuition.inState), `${c.id}: out-of-state estimate mismatch`);
  } else if (c.type === 'public') {
    check(price === c.tuition.avgNetPrice && basis === 'in-state', `${c.id}: in-state public should use avg net price`);
  } else {
    check(price === c.tuition.avgNetPrice, `${c.id}: US private should use avg net price`);
  }
  // Students from outside the US get no federal/state grants: price from tuition unless the college meets full need
  if (c.country === 'United States') {
    const intl = estimateNetPrice(c, 'intl');
    if (c.type === 'private' && c.financialAid.meetsFullNeed) check(intl.price === c.tuition.avgNetPrice, `${c.id}: full-need private should keep its aided price for international students`);
    else check(intl.basis === 'international' && intl.price >= c.tuition.outOfState * 0.8 + 14000 - 50 && intl.price >= price, `${c.id}: international price too low (${intl.price})`);
  }
}

// ── 5. Ranked lists across many student profiles ──
const majors = ['cs', 'engineering', 'business', 'pre-med', 'natural-sciences', 'social-sciences', 'humanities', 'arts', 'undecided'];
const budgets = [25000, 45000, 65000, 95000];
const priorities = ['career', 'research', 'sports', 'diversity', 'value'];
const regionSets = [[], ['northeast'], ['west', 'south'], ['midwest'], ['international'], US_REGIONS];
const academics = [
  { sat: 1000, gpa: 2.8 }, { sat: 1150, gpa: 3.3 }, { sat: 1300, gpa: 3.6 },
  { sat: 1450, gpa: 3.85 }, { sat: 1560, gpa: 4.0 }, { sat: null, gpa: 3.5 }, { sat: 1350, gpa: null, hasNoGpa: true },
];

let profiles = 0;
let slowest = 0;
// Score spread: the fit score should separate colleges, not show a wall of 90s
let allTopNinety = 0;
const topSpreads = [];
for (const acad of academics) {
  for (const major of majors) {
    for (let i = 0; i < 4; i++) {
      const prefs = {
        ...acad,
        major,
        regions: regionSets[(profiles + i) % regionSets.length],
        settings: i === 1 ? ['urban'] : i === 3 ? ['college-town', 'rural'] : [],
        sizeTiers: i === 2 ? ['small'] : i === 3 ? ['large', 'medium'] : [],
        maxBudget: budgets[(profiles + i) % budgets.length],
        priority: priorities[(profiles + i) % priorities.length],
        homeState: ['TX', 'OH', 'intl', null][i],
      };
      profiles++;
      const t0 = performance.now();
      const { results } = rankColleges(prefs, COLLEGES);
      slowest = Math.max(slowest, performance.now() - t0);
      const label = JSON.stringify({ ...prefs, regions: prefs.regions.join('+') });
      const top = results.slice(0, 5);

      check(results.length === COLLEGES.length || prefs.regions.length > 0, `result count changed for ${label}`);
      check(top.length === 5, `expected 5 headline picks for ${label}`);
      check(new Set(top.map(r => r.college.id)).size === top.length, `duplicate colleges in top 5 for ${label}`);

      for (let k = 1; k < top.length; k++) {
        check(top[k - 1].overallScore >= top[k].overallScore, `top 5 not sorted by fit for ${label}`);
      }
      if (top.every(r => r.overallScore >= 90)) allTopNinety++;
      // Headline picks never show the same match score twice
      check(new Set(top.map(r => r.overallScore)).size === top.length, `tied match scores in top 5 for ${label}: ${top.map(r => r.overallScore).join(', ')}`);
      topSpreads.push(top[0].overallScore - top[top.length - 1].overallScore);

      for (const r of results) {
        // 15–99, except that splitting a tie among the five picks may step below 15
        check(r.overallScore >= 1 && r.overallScore <= 99 && (r.overallScore >= 15 || top.includes(r)), `${r.college.id}: score out of range (${r.overallScore})`);
        for (const v of Object.values(r.subscores)) check(Number.isFinite(v) && v >= 0 && v <= 100, `${r.college.id}: bad subscore ${v}`);
        for (const text of [...r.reasons, ...r.cautions, r.academicNote, r.costNote].filter(t => t !== null)) {
          check(typeof text === 'string' && text.length > 5 && !/undefined|NaN|null/.test(text), `${r.college.id}: bad explanation text "${text}"`);
        }
        // Prices in explanations must be formatted as dollars
        if (r.costNote) check(/^Est\. net price \$\d[\d,]*\/yr/.test(r.costNote), `${r.college.id}: malformed cost note "${r.costNote}"`);
        for (const c of r.cautions.filter(t => t.startsWith('Est. net price'))) {
          check(/^Est\. net price \$\d[\d,]*\/yr.* is \$\d[\d,]* over your budget\./.test(c), `${r.college.id}: malformed over-budget caution "${c}"`);
        }
      }

      // Region choices are respected for the headline picks when the region has enough schools
      if (prefs.regions.length > 0) {
        check(top.every(r => prefs.regions.includes(r.college.region)), `top 5 left the chosen regions for ${label}`);
      }

      // Special-mission colleges never take a headline slot
      check(top.every(r => !r.specialMission), `special-mission college in top 5 for ${label}`);

      // Test-optional students never headline a college that requires scores
      if (prefs.sat === null) check(top.every(r => r.testPolicy !== 'required'), `test-required college in top 5 for a test-optional student: ${label}`);

      // Near-impossible reaches (under 5%) never fill a headline slot while realistic options exist
      const realisticPool = results.filter(r => !r.isOverBudget && (r.academicTier !== 'Reach' || r.likelihood >= 0.05)).length;
      if (realisticPool >= 15) check(top.every(r => r.academicTier !== 'Reach' || r.likelihood >= 0.05), `hopeless reach in top 5 for ${label}: ${top.map(r => r.college.id + ' ' + r.likelihood.toFixed(2)).join(', ')}`);

      // Non-English-taught universities only headline when international was requested
      if (!prefs.regions.includes('international')) {
        check(top.every(r => !r.teachingLanguage), `non-English-taught college in top 5 without International region for ${label}`);
      }

      // "Anywhere" keeps most picks in the US: at most one abroad for US residents, two for everyone else,
      // whenever the US alone has enough colleges that fit the budget and size
      if (prefs.regions.length === 0) {
        const usFits = results.filter(r => r.college.country === 'United States' && !r.isOverBudget && r.isSizeMatch && !r.specialMission &&
          !(prefs.sat === null && r.testPolicy === 'required') && (r.academicTier !== 'Reach' || r.likelihood >= 0.05)).length;
        const abroad = top.filter(r => r.college.country !== 'United States').length;
        if (usFits >= 15) check(abroad <= (prefs.homeState === 'intl' ? 2 : 1), `${abroad} picks abroad with location open for ${label}`);
      }

      // US residents who leave location open get realistic study-abroad picks only
      const COMMON = ['United States', 'United Kingdom', 'Ireland', 'Canada', 'Australia', 'New Zealand', 'Singapore', 'Hong Kong', 'Netherlands'];
      if (prefs.regions.length === 0 && prefs.homeState !== 'intl') {
        check(top.every(r => COMMON.includes(r.college.country)), `uncommon study-abroad pick in top 5 for a US resident: ${top.map(r => r.college.country).join(', ')} (${label})`);
      }

      // When enough in-budget, right-sized schools exist, the headline picks respect both
      // Alternatives: in budget, right size, open to the student, and not a near-impossible reach
      const eligible = results.filter(r => !r.isOverBudget && r.isSizeMatch && !r.specialMission &&
        (prefs.regions.includes('international') || !r.teachingLanguage) &&
        !(prefs.sat === null && r.testPolicy === 'required') &&
        (r.academicTier !== 'Reach' || r.likelihood >= 0.05));
      if (eligible.length >= 15) {
        check(top.every(r => !r.isOverBudget), `over-budget college in top 5 despite ${eligible.length} alternatives for ${label}`);
        check(top.every(r => r.isSizeMatch), `wrong-size college in top 5 despite alternatives for ${label}`);
        // A balanced list is required whenever more than one tier actually fits the constraints
        const tiers = new Set(top.map(r => r.academicTier));
        const fittingTiers = new Set(eligible.map(r => r.academicTier));
        if (fittingTiers.size >= 2) check(tiers.size >= 2, `top 5 is all one tier (${[...tiers]}) for ${label}`);
        // A college where the student is far above the admitted class is never presented as a target or reach
        check(top.every(r => r.academicTier === 'Safety' || !r.overqualified), `overqualified "${top.find(r => r.academicTier !== 'Safety' && r.overqualified)?.college.id}" shown as a target/reach for ${label}`);
      }
    }
  }
}

topSpreads.sort((a, b) => a - b);
const medianSpread = topSpreads[Math.floor(topSpreads.length / 2)];
check(allTopNinety / profiles < 0.05, `${allTopNinety} of ${profiles} profiles have every top-5 pick at 90+ (scores are not spread out)`);
check(medianSpread >= 12, `median top-5 score spread is only ${medianSpread} points`);
check(topSpreads.filter(x => x <= 5).length / topSpreads.length < 0.1, `too many top-5 lists within 5 points: ${topSpreads.filter(x => x <= 5).length} of ${topSpreads.length}`);

// ── 6. Determinism ──
const samplePrefs = { sat: 1320, gpa: 3.7, major: 'cs', regions: [], settings: [], sizeTiers: [], maxBudget: 45000, priority: 'career', homeState: 'CA' };
const runA = rankColleges(samplePrefs, COLLEGES).results.slice(0, 10).map(r => r.college.id).join(',');
const runB = rankColleges(samplePrefs, COLLEGES).results.slice(0, 10).map(r => r.college.id).join(',');
check(runA === runB, 'ranking is not deterministic');

// ── 7. Spot checks against well-known cases ──
const byId = id => COLLEGES.find(c => c.id === id);
const prefsElite = { sat: 1580, gpa: 4.0, major: 'cs', regions: [], settings: [], sizeTiers: [], maxBudget: 95000, priority: 'career' };
check(calculateCollegeMatch(byId('mit'), prefsElite).academicTier === 'Reach', 'MIT must be a Reach even for a 1580');
check(calculateCollegeMatch(byId('mit'), prefsElite).subscores.academic >= 95, 'MIT should be a strong academic fit for a 1580');
check(calculateCollegeMatch(byId('purdue'), prefsElite).academicTier === 'Safety', 'Purdue should be a Safety for a 1580/4.0');
const champlain = calculateCollegeMatch(byId('champlain'), prefsElite);
check(champlain.subscores.academic < 80, `Overqualified fit should be penalized (Champlain academic ${champlain.subscores.academic})`);
check(calculateCollegeMatch(byId('mit'), prefsElite).fitScore > champlain.fitScore + 7, 'MIT should clearly out-fit Champlain for an elite CS student');
// The admission outlook pulls long-shot reaches below solid targets in the match score
const uiucElite = calculateCollegeMatch(byId('uiuc'), prefsElite);
check(uiucElite.subscores.outlook === 100 && calculateCollegeMatch(byId('mit'), prefsElite).subscores.outlook < 40, 'outlook: full for a solid target, low for MIT');
check(champlain.programTier === 'strong', `Unverifiable "top-5" CS claim should be capped (got ${champlain.programTier})`);
const avg = { sat: 1100, gpa: 3.3, major: 'humanities', regions: [], settings: [], sizeTiers: [], maxBudget: 45000, priority: 'career' };
check(calculateCollegeMatch(byId('mit'), avg).overallScore < 70, `MIT should be a weak fit for a 1100/3.3 humanities student (got ${calculateCollegeMatch(byId('mit'), avg).overallScore})`);
check(calculateCollegeMatch(byId('drew-u'), avg).academicTier !== 'Reach', 'Drew (68% admit) should not be a Reach for a 1100 SAT');
check(calculateCollegeMatch(byId('michigan'), { ...avg, homeState: 'TX' }).priceBasis === 'out-of-state', 'Michigan should be priced out-of-state for a Texan');
check(calculateCollegeMatch(byId('michigan'), { ...avg, homeState: 'MI' }).priceBasis === 'in-state', 'Michigan should be priced in-state for a Michigander');
check(calculateCollegeMatch(byId('wabash-college'), avg).specialMission === "Men's college", 'Wabash should be flagged as a men\'s college');
check(calculateCollegeMatch(byId('rmit'), avg).estNetPrice >= 28000, 'RMIT should be priced at international tuition');
// Unknown home state: public universities are priced out-of-state (in-state everywhere would be far too optimistic)
for (const c of COLLEGES.filter(x => x.country === 'United States' && x.type === 'public').slice(0, 200)) {
  const { price, basis } = estimateNetPrice(c, null);
  check(basis === 'out-of-state' && price === c.tuition.avgNetPrice + Math.max(0, c.tuition.outOfState - c.tuition.inState), `${c.id}: unknown home state should get the out-of-state estimate`);
}
// Fallback picks that sink to the floor still never show a tied score
for (const [sat, gpa] of [[950, 2.6], [1150, 3.3], [1300, null]]) {
  const prefs = { sat, gpa, hasNoGpa: gpa === null, major: 'cs', regions: ['west'], settings: [], sizeTiers: ['small'], maxBudget: 25000, priority: 'diversity', homeState: 'intl' };
  const scores = rankColleges(prefs, COLLEGES).results.slice(0, 5).map(r => r.overallScore);
  check(new Set(scores).size === scores.length && scores.every(s => s >= 1), `tied or invalid floor scores for ${sat}/${gpa}: ${scores.join(', ')}`);
}

// Test-blind colleges (UC, CSU) ignore the SAT entirely
const ucla = byId('ucla');
check(testPolicy(ucla) === 'blind' && testPolicy(byId('csulb')) === 'blind' && testPolicy(byId('mit')) === 'required' && testPolicy(byId('columbia')) === null, 'test policy classification');
const uclaLow = calculateCollegeMatch(ucla, { ...prefsElite, sat: 900 });
const uclaHigh = calculateCollegeMatch(ucla, { ...prefsElite, sat: 1600 });
check(uclaLow.subscores.academic === uclaHigh.subscores.academic && uclaLow.academicTier === uclaHigh.academicTier, 'UCLA should ignore the SAT');
// Weighted GPA averages (>4.0) are compared on an unweighted basis
const ucsb = calculateCollegeMatch(byId('ucsb'), { ...avg, sat: null, gpa: 4.0 });
check(!ucsb.cautions.some(t => /GPA is below/.test(t)), `a 4.0 unweighted GPA should not be "below" UCSB's weighted average (${ucsb.cautions.join(' | ')})`);
// Unlisted majors: likely offered at a big university, unlikely engineering at a small college
check(calculateCollegeMatch(byId('ohio-state'), { ...avg, major: 'natural-sciences' }).subscores.major >= 55, 'Ohio State should get credit for natural sciences even though it is not listed');
const smallNoEng = COLLEGES.find(c => c.sizeTier === 'small' && !c.popularMajors.some(m => m.category === 'engineering'));
check(calculateCollegeMatch(smallNoEng, { ...avg, major: 'engineering' }).subscores.major <= 40, `small college without listed engineering should score low (${smallNoEng.id})`);
// Test-optional students see MIT flagged, not headlined
const toElite = { ...prefsElite, sat: null };
check(calculateCollegeMatch(byId('mit'), toElite).cautions[0].startsWith('Requires SAT or ACT'), 'MIT should warn test-optional students that scores are required');
check(actToSat(36) === 1590 && actToSat(24) === 1180 && actToSat(12) === 710, 'ACT concordance table');

// ── 8. Quiz accuracy fixes ──
const eng = { sat: 1370, gpa: 3.7, major: 'engineering', regions: [], settings: [], sizeTiers: [], maxBudget: 45000, priority: 'career' };
// Architecture schools count as arts and design in the quiz, not engineering
check(calculateCollegeMatch(byId('drury-u'), eng).programTier === null, 'Drury\'s architecture school should not count as an engineering program');
check(calculateCollegeMatch(byId('drury-u'), { ...eng, major: 'arts' }).programTier !== null, 'Drury\'s architecture school should count for arts and design');
// Comprehensive universities and liberal arts colleges that list few programs still teach the common fields
const premed = { ...eng, major: 'pre-med' };
check(calculateCollegeMatch(byId('ccny'), premed).subscores.major >= 50, `CCNY should get credit for pre-med (${calculateCollegeMatch(byId('ccny'), premed).subscores.major})`);
check(calculateCollegeMatch(byId('univ-south-carolina'), eng).subscores.major >= 50, 'South Carolina should get credit for engineering');
check(calculateCollegeMatch(byId('clark-u'), { ...eng, major: 'humanities' }).subscores.major >= 55, 'Clark should get credit for the humanities');
check(calculateCollegeMatch(byId('baruch'), premed).subscores.major <= 30, 'Baruch (a business school) should score low for pre-med');
// A named program outweighs a generic filler entry in the same field
check(calculateCollegeMatch(byId('suny-buffalo'), premed).subscores.major > calculateCollegeMatch(byId('northern-illinois'), premed).subscores.major,
  'a named pre-med program (Buffalo) should outscore a generic "Health Sciences & Nursing" entry (NIU)');
// Far above on one score and below on the other is not a peer fit
const lopsided = calculateCollegeMatch(byId('tuskegee'), { ...eng, sat: 1500, gpa: 3.0 });
check(lopsided.subscores.academic < 85, `a 1500 SAT / 3.0 GPA student is not a peer at Tuskegee (academic ${lopsided.subscores.academic})`);
// Home state: a small edge for realistic options, none for long-shot reaches
const atHome = (id, home) => calculateCollegeMatch(byId(id), { ...eng, major: 'undecided', homeState: home });
check(Math.abs(atHome('depaul-u', 'IL').fitScore - atHome('depaul-u', 'TX').fitScore - 2) < 1e-9, 'an in-state target should get the home-state edge');
check(Math.abs(atHome('depaul-u', 'OH').fitScore - atHome('depaul-u', 'TX').fitScore - 1) < 1e-9, 'a target in the home region should get a smaller edge');
check(atHome('stanford', 'CA').fitScore === atHome('stanford', 'TX').fitScore, 'a long-shot reach should not get the home-state edge');
const nyPremed = rankColleges({ sat: 1350, gpa: 3.7, major: 'pre-med', regions: [], settings: [], sizeTiers: [], maxBudget: 25000, priority: 'value', homeState: 'NY' }, COLLEGES).results.slice(0, 5);
check(nyPremed.filter(r => r.college.state === 'NY').length >= 3, `a value-minded NY pre-med student should see mostly in-state SUNY/CUNY picks (${nyPremed.map(r => r.college.id).join(', ')})`);
// Campus setting is honored for the headline picks when matching colleges exist
const rural = rankColleges({ sat: 1250, gpa: 3.5, major: 'undecided', regions: [], settings: ['rural', 'college-town'], sizeTiers: [], maxBudget: 95000, priority: 'career', homeState: 'OH' }, COLLEGES).results.slice(0, 5);
check(rural.every(r => r.isSettingMatch), `rural/college-town request should get matching campuses (${rural.map(r => `${r.college.id}:${r.college.setting}`).join(', ')})`);
// Students who chose International see English-taught programs first
const intlOnly = rankColleges({ sat: 1300, gpa: 3.6, major: 'business', regions: ['international'], settings: [], sizeTiers: [], maxBudget: 95000, priority: 'career', homeState: 'intl' }, COLLEGES).results.slice(0, 5);
check(intlOnly.every(r => !r.teachingLanguage), `International picks should be English-taught first (${intlOnly.map(r => r.college.id).join(', ')})`);
// An elite student keeps a realistic reach instead of two long shots
const eliteCa = rankColleges({ ...prefsElite, homeState: 'CA' }, COLLEGES).results.slice(0, 5);
check(eliteCa.some(r => r.academicTier === 'Reach' && r.likelihood >= 0.15), `elite CS student should keep a realistic reach (${eliteCa.map(r => `${r.college.id} ${r.likelihood.toFixed(2)}`).join(', ')})`);

console.log(`Matching tests: ${checks - failures}/${checks} checks passed across ${profiles} student profiles (slowest ranking ${slowest.toFixed(1)} ms, median top-5 spread ${medianSpread} points, all-90+ lists ${allTopNinety}).`);
if (failures > 0) {
  console.error(`${failures} check(s) failed.`);
  process.exit(1);
}
