import type { College } from './colleges.ts';
import {
  academicZ,
  admitLikelihood,
  tierFromLikelihood,
  satPosition,
  hasSatRange,
  unweightedAvgGpa,
  clamp,
  type Tier,
  type SatPosition,
} from './admissions.ts';

export interface StudentPreferences {
  sat: number | null; // SAT total (ACT scores are converted before matching); null = test-optional
  gpa: number | null; // unweighted 4.0 scale (estimated for international transcripts); null = none
  hasNoGpa?: boolean;
  internationalGradeType?: 'percentage' | 'cgpa' | 'none';
  internationalGradeVal?: number;
  testType?: 'sat' | 'act';
  actScore?: number;
  major: string; // 'cs', 'business', 'pre-med', etc. or 'undecided'
  regions: string[]; // empty = any
  settings: string[]; // empty = any
  sizeTiers: string[]; // empty = any
  maxBudget: number; // 25000, 45000, 65000, or 95000 (= no limit)
  homeState?: string | null; // two-letter US state, 'intl' for students outside the US, or null if not given
  needAid?: boolean;
  priority: 'career' | 'research' | 'sports' | 'diversity' | 'value';
}

export interface MatchSubscores {
  academic: number;
  major: number;
  budget: number;
  environment: number;
  priority: number;
  /** How realistic admission is: full marks from a solid target upward, lower for long shots. */
  outlook: number;
}

export type ProgramTier = 'top-5' | 'top-10' | 'top-15' | 'strong';
/**
 * in-state / out-of-state / international: a US public university priced for where the student lives.
 * abroad: a university outside the US, priced at its international tuition.
 * standard: the published average net price (US private universities, or home state unknown).
 */
export type PriceBasis = 'in-state' | 'out-of-state' | 'international' | 'abroad' | 'standard';

export interface CollegeMatchResult {
  college: College;
  overallScore: number; // 15–99 match score shown to the student
  /** Unrounded match score, used for ordering and to break display ties. */
  preciseScore: number;
  /** Fit without the admission outlook; picks within each tier are chosen by this. */
  fitScore: number;
  subscores: MatchSubscores;
  academicTier: Tier;
  /** Internal sorting signal only — never present this as an admission probability. */
  likelihood: number;
  satPosition: SatPosition | null;
  /** How the student compares academically, when that comparison is neutral or positive. */
  academicNote: string | null;
  /** The price line, when the college fits the budget (over-budget notes go to cautions). */
  costNote: string | null;
  /** True when the student is far above the admitted class (fit drops: classes may be less challenging). */
  overqualified: boolean;
  /** Other reasons the college fits: major, campus, priority. */
  reasons: string[];
  cautions: string[];
  regionFiltered?: boolean;
  isOverBudget: boolean;
  overBudgetAmount: number;
  estNetPrice: number;
  priceBasis: PriceBasis;
  isSizeMatch: boolean;
  programTier: ProgramTier | null;
  /** Set for single-sex, military, and similar colleges that are not open to every applicant. */
  specialMission: string | null;
  /** Main language of undergraduate teaching when it is not English. */
  teachingLanguage: string | null;
  /** 'required' when the college needs SAT/ACT scores; 'blind' when it ignores them. */
  testPolicy: TestPolicy;
  fitRank?: number;
}

/** Result metadata returned alongside the ranked list */
export interface MatchMetadata {
  regionNotice: string | null; // Non-null when region had to be relaxed
}

export const NO_BUDGET_LIMIT = 95000;

/** How far the shown match score is stretched below 100 (1 = shown as computed). */
const DISPLAY_STRETCH = 1.4;

/**
 * Small differences between a student's options are widened for display: a college x points below the
 * best pick is shown up to GAP_WIDEN_MAX extra points lower, with most of that extra on small gaps. Five
 * near-identical colleges then read as 86, 83, 81, 79 instead of 86, 85, 85, 84; a reach that is already
 * well behind barely moves. Order never changes.
 */
const GAP_WIDEN_MAX = 5;
const GAP_WIDEN_SCALE = 2.5;

/** Admission likelihood at which the outlook part of the score reaches full marks (a solid target). */
const OUTLOOK_FULL_AT = 0.65;

const MAJOR_LABELS: Record<string, string> = {
  cs: 'Computer Science',
  engineering: 'Engineering',
  business: 'Business',
  'pre-med': 'Pre-Med & Health',
  'natural-sciences': 'Math & Natural Sciences',
  'social-sciences': 'Social Sciences',
  humanities: 'Humanities',
  arts: 'Arts & Design',
};

const SETTING_LABELS: Record<string, string> = {
  urban: 'Urban',
  suburban: 'Suburban',
  'college-town': 'College-town',
  rural: 'Rural',
};

const SIZE_LABELS: Record<string, string> = {
  small: 'small',
  medium: 'mid-sized',
  large: 'large',
};

const REGION_LABELS: Record<string, string> = {
  northeast: 'Northeast',
  'mid-atlantic': 'Mid-Atlantic',
  south: 'South',
  midwest: 'Midwest',
  west: 'West',
  international: 'International',
};

// ── Program strength ────────────────────────────────────────────────────────
// Department "rank tiers" in the dataset are self-reported marketing-style claims and
// are inflated for many regional schools. A claim is only trusted up to the ceiling that
// the institution's own selectivity and research profile can support.

const TIER_RANK: Record<string, number> = { 'top-5': 4, 'top-10': 3, 'top-15': 2, strong: 1 };
const RANK_TIER: ProgramTier[] = ['strong', 'strong', 'top-15', 'top-10', 'top-5'];

function institutionalCeiling(c: College): number {
  const { acceptanceRate: a, sat75 } = c.academics;
  const research = c.strengths.includes('research');
  if (a < 15 || sat75 >= 1530 || (a < 20 && research)) return 4;
  if (a < 35 || sat75 >= 1450 || (research && c.sizeTier === 'large' && (a < 55 || sat75 >= 1400))) return 3;
  if (a < 60 || sat75 >= 1350) return 2;
  return 1;
}

// Colleges list only their 3–5 signature programs, so a field that isn't listed is usually
// still taught. Score it by how commonly that field is offered at a college of this kind.
function unlistedMajorScore(c: College, category: string): number {
  const breadth = new Set(c.popularMajors.map(m => m.category)).size;
  if (breadth <= 2) return 30; // specialized institution: art school, tech institute, business school
  const notSmall = c.sizeTier !== 'small';
  switch (category) {
    case 'humanities':
    case 'social-sciences':
      return 60;
    case 'natural-sciences':
      return 58;
    case 'business':
      return 56;
    case 'cs':
      return notSmall ? 56 : 50;
    case 'pre-med':
      return notSmall ? 54 : 48;
    case 'arts':
      return 50;
    case 'engineering':
      // Engineering needs dedicated schools and labs: common at large public or research universities only.
      if (c.sizeTier === 'large' && (c.type === 'public' || c.strengths.includes('research'))) return 52;
      return c.sizeTier === 'medium' ? 40 : 30;
    default:
      return 45;
  }
}

export function effectiveProgramTier(c: College, category: string): ProgramTier | null {
  const entries = c.popularMajors.filter(m => m.category === category);
  if (entries.length === 0) return null;
  const claimed = Math.max(...entries.map(m => TIER_RANK[m.rankTier] || 1));
  return RANK_TIER[Math.min(claimed, institutionalCeiling(c))];
}

// ── Special-mission colleges ────────────────────────────────────────────────
// These are open only to some applicants (or come with service or religious requirements).
// They are labelled everywhere and kept out of the five headline picks, because the quiz
// cannot know whether the student is eligible.

export const SPECIAL_MISSION: Record<string, { label: string; note: string }> = {
  wellesley: { label: "Women's college", note: "Wellesley is a women's college." },
  barnard: { label: "Women's college", note: "Barnard is a women's college." },
  'spelman-college': { label: "Women's college", note: "Spelman is a women's college." },
  'simmons-u': { label: "Women's college", note: "Simmons' undergraduate college is for women." },
  'morehouse-college': { label: "Men's college", note: "Morehouse is a men's college." },
  'wabash-college': { label: "Men's college", note: "Wabash is a men's college." },
  'hampden-sydney-va': { label: "Men's college", note: "Hampden-Sydney is a men's college." },
  'the-citadel': { label: 'Military college', note: 'The Citadel is a military college: day students live and train in the Corps of Cadets.' },
  'rmc-canada': { label: 'Military college', note: 'RMC enrolls officer cadets of the Canadian Armed Forces; it requires Canadian citizenship and military service.' },
  norwich: { label: 'Military college', note: 'Norwich is a senior military college (a civilian track is also offered).' },
  'mma-maine': { label: 'Maritime academy', note: 'Maine Maritime is a maritime academy built around regimental, license-track programs.' },
  'mass-maritime': { label: 'Maritime academy', note: 'Mass Maritime is a regimental maritime academy.' },
  'suny-maritime': { label: 'Maritime academy', note: 'SUNY Maritime is a maritime academy with a regimental license track.' },
  byu: { label: 'Religious requirement', note: 'BYU requires an ecclesiastical endorsement and Honor Code agreement; non-LDS students pay higher tuition.' },
};

// ── Teaching language ───────────────────────────────────────────────────────
// Undergraduate degrees in these countries are mostly taught in the local language.
// When a student leaves the region open, these are flagged and kept out of the five
// headline picks; picking "International" explicitly brings them back into contention.

const TEACHING_LANGUAGE: Record<string, string> = {
  Germany: 'German', Austria: 'German', Switzerland: 'German or French', France: 'French',
  Belgium: 'French or Dutch', Italy: 'Italian', Spain: 'Spanish', Japan: 'Japanese',
  'South Korea': 'Korean', Taiwan: 'Mandarin', Sweden: 'Swedish', Denmark: 'Danish',
  Norway: 'Norwegian', Finland: 'Finnish', Czechia: 'Czech', Hungary: 'Hungarian',
  Poland: 'Polish', Mexico: 'Spanish', Colombia: 'Spanish', Chile: 'Spanish',
  Argentina: 'Spanish', Peru: 'Spanish', Brazil: 'Portuguese', Israel: 'Hebrew',
};

// Individual universities whose language differs from their country's default.
const LANGUAGE_BY_ID: Record<string, string> = {
  umontreal: 'French', ulaval: 'French', 'ets-mtl': 'French', 'hec-montreal': 'French', usherbrooke: 'French',
  'u-moncton': 'French', uqtr: 'French', uqac: 'French', uqo: 'French', 'sorbonne-abu-dhabi': 'French',
  'king-saud-u': 'Arabic', 'qatar-u': 'Arabic',
};

export function teachingLanguage(c: Pick<College, 'id' | 'country'>): string | null {
  return LANGUAGE_BY_ID[c.id] || TEACHING_LANGUAGE[c.country] || null;
}

// ── Testing policy ──────────────────────────────────────────────────────────
// Most colleges are test-optional, but these require an SAT or ACT score (2026–27 cycle).
// Test-optional students see them flagged and kept out of the five headline picks.
const TEST_REQUIRED = new Set([
  'mit', 'caltech', 'harvard', 'yale', 'princeton', 'dartmouth', 'brown', 'upenn', 'cornell', 'stanford',
  'georgetown', 'johns-hopkins', 'carnegie-mellon', 'ut-austin', 'purdue', 'georgia-tech', 'univ-georgia',
  // Florida's public universities all require scores
  'florida', 'fsu', 'famu', 'ucf', 'usf', 'fiu', 'fgcu-florida', 'unf-florida', 'fau-florida', 'uwf',
]);

export type TestPolicy = 'required' | 'blind' | null;

/**
 * 'required': SAT/ACT scores are needed to apply. 'blind': scores are ignored entirely
 * (the University of California and California State University systems), so only the
 * GPA is compared.
 */
export function testPolicy(c: Pick<College, 'id' | 'state' | 'type' | 'country'>): TestPolicy {
  if (TEST_REQUIRED.has(c.id)) return 'required';
  if (c.country === 'United States' && c.state === 'CA' && c.type === 'public') return 'blind';
  return null;
}

/** Where US students most often go abroad for a full degree; used to keep "anywhere" lists realistic. */
const COMMON_DEGREE_DESTINATIONS = new Set([
  'United Kingdom', 'Ireland', 'Canada', 'Australia', 'New Zealand', 'Singapore', 'Hong Kong', 'Netherlands',
]);

// ── Cost ────────────────────────────────────────────────────────────────────

/**
 * What an international student should expect to pay at a university outside the US.
 * Many records list a price derived from the domestic fee, which every US (and most
 * international) applicants would never get, so we never go below 85% of the published
 * international tuition (roughly the typical international scholarship discount).
 */
export function abroadPrice(c: Pick<College, 'tuition'>): number {
  return Math.max(c.tuition.avgNetPrice, Math.round((c.tuition.outOfState * 0.85) / 50) * 50);
}

/** Typical yearly housing, food, and living costs for students in the US. */
const US_LIVING_COST = 14000;

/** Typical yearly living costs for a student abroad, by country (default for everywhere else). */
const ABROAD_LIVING_COST: Record<string, number> = {
  'United Kingdom': 15000, Ireland: 14000, Australia: 15000, 'New Zealand': 13000, Canada: 13000,
  Switzerland: 20000, Singapore: 14000, 'Hong Kong': 14000, Netherlands: 13000, Japan: 12000,
  India: 4000, China: 6000, Malaysia: 6000, Turkey: 6000, Egypt: 5000, Mexico: 7000,
};
const DEFAULT_ABROAD_LIVING_COST = 10000;

export function abroadLivingCost(c: Pick<College, 'country'>): number {
  return ABROAD_LIVING_COST[c.country] ?? DEFAULT_ABROAD_LIVING_COST;
}

const round50 = (n: number) => Math.round(n / 50) * 50;

/**
 * Estimated yearly cost for this student, including living costs (US net prices already
 * include housing, so prices abroad add an estimate to compare like with like).
 * US public universities price in-state students far below everyone else, so out-of-state
 * applicants get the published tuition difference added on top of the average net price.
 * Students from outside the US can't get federal or state grants and get little need-based
 * aid outside the colleges that meet full need, so they are priced from published tuition.
 */
export function estimateNetPrice(c: College, homeState?: string | null): { price: number; basis: PriceBasis } {
  if (c.country !== 'United States') return { price: abroadPrice(c) + abroadLivingCost(c), basis: 'abroad' };
  const base = c.tuition.avgNetPrice;
  const isUsPublic = c.type === 'public';

  if (homeState === 'intl') {
    if (!isUsPublic && c.financialAid.meetsFullNeed) return { price: base, basis: 'standard' };
    const differential = isUsPublic ? Math.max(0, c.tuition.outOfState - c.tuition.inState) : 0;
    // Private colleges commonly discount tuition ~20% with merit awards for international students;
    // public universities rarely do.
    const fromTuition = round50(c.tuition.outOfState * (isUsPublic ? 0.95 : 0.8) + US_LIVING_COST);
    return { price: Math.max(base + differential, fromTuition), basis: 'international' };
  }

  if (!isUsPublic || !homeState) return { price: base, basis: 'standard' };
  if (homeState === c.state) return { price: base, basis: 'in-state' };
  const differential = Math.max(0, c.tuition.outOfState - c.tuition.inState);
  return { price: base + differential, basis: 'out-of-state' };
}

// ── Academic fit ────────────────────────────────────────────────────────────
// Fit peaks when the student sits just above the middle of the admitted class (z ≈ 0.4):
// a true peer. It falls below that (the student may struggle to keep up) and more gently
// above it (the student would be under-challenged). The chance of admission is scored
// separately by the admission outlook, so this curve only measures peer fit.

const IDEAL_Z = 0.4;

function academicFitFromZ(z: number): number {
  if (z < IDEAL_Z) return clamp(98 - 16 * Math.pow(IDEAL_Z - z, 1.2), 15, 98);
  return clamp(98 - 12 * Math.pow(z - IDEAL_Z, 1.3), 30, 98);
}

/** Admission outlook, 0–100: full marks from a solid target upward, lower for long shots. */
function outlookFromLikelihood(likelihood: number): number {
  return 100 * Math.pow(Math.min(1, likelihood / OUTLOOK_FULL_AT), 0.6);
}

// ── Environment ─────────────────────────────────────────────────────────────

const SETTING_ORDER = ['urban', 'suburban', 'college-town', 'rural'];
const SIZE_ORDER = ['small', 'medium', 'large'];

function orderDistance(order: string[], value: string, prefs: string[]): number {
  const v = order.indexOf(value);
  if (v < 0 || prefs.length === 0) return 0;
  return Math.min(...prefs.map(p => Math.abs(order.indexOf(p) - v)));
}

// ── Priority ────────────────────────────────────────────────────────────────
// The dataset tags "career" and "value" on ~90% of schools, so tags alone cannot
// separate colleges. Each priority is scored from observable data instead.

function hasStrongProgram(c: College, categories: string[], minRank: number): boolean {
  return categories.some(cat => {
    const t = effectiveProgramTier(c, cat);
    return t !== null && TIER_RANK[t] >= minRank;
  });
}

function scorePriority(c: College, priority: StudentPreferences['priority'], estPrice: number): number {
  const a = c.academics.acceptanceRate;
  const tags = c.strengths;
  switch (priority) {
    case 'career': {
      let s = tags.includes('career') ? 62 : 46;
      s += a < 15 ? 22 : a < 30 ? 16 : a < 50 ? 10 : a < 70 ? 4 : 0;
      s += c.setting === 'urban' ? 6 : c.setting === 'suburban' ? 3 : 0;
      if (hasStrongProgram(c, ['cs', 'engineering', 'business'], 3)) s += 6;
      return clamp(s, 30, 98);
    }
    case 'research': {
      let s = tags.includes('research') ? 62 : 40;
      s += c.sizeTier === 'large' ? 10 : c.sizeTier === 'medium' ? 5 : 0;
      s += a < 15 ? 16 : a < 30 ? 11 : a < 50 ? 6 : 0;
      if (hasStrongProgram(c, ['natural-sciences', 'engineering', 'pre-med'], 3)) s += 6;
      return clamp(s, 30, 98);
    }
    case 'sports': {
      if (tags.includes('sports')) return c.sizeTier === 'large' ? 97 : 90;
      if (c.country !== 'United States') return 30;
      if (c.sizeTier === 'large') return c.type === 'public' ? 70 : 60;
      return c.sizeTier === 'medium' ? 50 : 36;
    }
    case 'diversity': {
      let s = tags.includes('diversity') ? 82 : 52;
      s += c.setting === 'urban' ? 10 : c.setting === 'suburban' ? 4 : 0;
      if (c.sizeTier === 'large') s += 6;
      return clamp(s, 30, 98);
    }
    case 'value':
    default: {
      let s = estPrice < 8000 ? 96 : estPrice < 12000 ? 92 : estPrice < 16000 ? 86 : estPrice < 20000 ? 80
        : estPrice < 25000 ? 72 : estPrice < 32000 ? 62 : estPrice < 40000 ? 52 : 42;
      if (c.financialAid.meetsFullNeed) s += 6;
      return clamp(s, 30, 98);
    }
  }
}

/** How strongly a college delivers on a priority for a typical student (published prices, no home state). */
export function priorityStrength(c: College, priority: StudentPreferences['priority']): number {
  return scorePriority(c, priority, estimateNetPrice(c, null).price);
}

const PRIORITY_REASONS: Record<string, (c: College) => string> = {
  career: () => 'Strong career signals for your #1 priority: selectivity, location, and in-demand programs.',
  research: () => 'Research-intensive campus — a good fit for your #1 priority of undergraduate research.',
  sports: () => 'Big-time athletics and game-day culture, your #1 priority.',
  diversity: () => 'Diverse, high-energy student community, your #1 priority.',
  value: (c) => c.financialAid.meetsFullNeed
    ? 'Meets 100% of demonstrated financial need — strong value, your #1 priority.'
    : 'Low cost for the education you get, your #1 priority.',
};

const NUMBER_FORMAT = new Intl.NumberFormat('en-US');
const fmt = (n: number) => NUMBER_FORMAT.format(Math.round(n));

function money(n: number): string {
  return `$${fmt(n)}`;
}

function shortMoney(n: number): string {
  return n >= 1000 ? `$${Math.round(n / 1000)}k` : money(n);
}

// ── Core scoring ────────────────────────────────────────────────────────────

export function calculateCollegeMatch(college: College, prefs: StudentPreferences): CollegeMatchResult {
  const reasons: string[] = [];
  const cautions: string[] = [];
  let academicNote: string | null = null;
  let costNote: string | null = null;
  const a = college.academics;
  const gpa = prefs.hasNoGpa ? null : prefs.gpa;
  const profile = { acceptanceRate: a.acceptanceRate, sat25: a.sat25, sat75: a.sat75, avgGpa: a.avgGpa };
  const policy = testPolicy(college);
  // Test-blind colleges never see the SAT, so only the GPA is compared there.
  const sat = policy === 'blind' ? null : prefs.sat;

  // ── 1. Academics (35%) ──
  const zInfo = academicZ(profile, sat, gpa);
  const likelihood = admitLikelihood(a.acceptanceRate, zInfo ? zInfo.z : null);
  const academicTier = tierFromLikelihood(a.acceptanceRate, likelihood);
  const position = sat !== null ? satPosition(sat, a) : null;

  let academicScore: number;
  if (!zInfo) {
    academicScore = 75; // nothing comparable on either side; stay neutral
  } else if (zInfo.zSat === null) {
    academicScore = Math.min(92, academicFitFromZ(zInfo.z)); // GPA-only comparison is less precise
  } else {
    academicScore = academicFitFromZ(zInfo.z);
  }
  academicScore = Math.round(academicScore);

  if (sat !== null && hasSatRange(a)) {
    const range = `${a.sat25}–${a.sat75}`;
    if (position === 'above') {
      academicNote = (zInfo && zInfo.z > 2.2
        ? `Your ${prefs.sat} SAT is well above the middle 50% (${range}) — you may find classes less challenging than peers would.`
        : `Your ${prefs.sat} SAT is above the middle 50% (${range}).`);
    } else if (position === 'upper-half') {
      academicNote = (`Your ${prefs.sat} SAT sits in the upper half of the middle 50% (${range}).`);
    } else if (position === 'lower-half') {
      academicNote = (`Your ${prefs.sat} SAT is inside the middle 50% (${range}), in the lower half.`);
    } else {
      academicNote = `Your ${prefs.sat} SAT is below the middle 50% (${range}) — essays and activities will need to carry more weight.`;
    }
  } else if (gpa !== null && a.avgGpa > 0) {
    const avg = unweightedAvgGpa(a.avgGpa);
    const avgText = a.avgGpa > 4 ? `its ~${avg.toFixed(2)} unweighted average` : `its ${avg.toFixed(2)} average`;
    const diff = gpa - avg;
    const noScores = policy === 'blind' ? `Doesn't consider SAT or ACT scores; your `
      : prefs.sat !== null ? `Doesn't publish SAT ranges; your ` : `Test-optional review: your `;
    if (diff >= 0.05) academicNote = (`${noScores}${gpa.toFixed(2)} GPA is above ${avgText}.`);
    else if (diff > -0.15) academicNote = (`${noScores}${gpa.toFixed(2)} GPA is close to ${avgText}.`);
    else cautions.push(`${noScores}${gpa.toFixed(2)} GPA is below ${avgText}.`);
  } else if (policy === 'blind') {
    academicNote = "Doesn't consider SAT or ACT scores; admission rests on your grades and coursework.";
  } else {
    academicNote = 'Reviews applicants holistically; your transcript is read in its national context.';
  }

  const special = SPECIAL_MISSION[college.id] || null;
  if (special) cautions.unshift(special.note);
  const needsScores = policy === 'required' && prefs.sat === null;
  if (needsScores) cautions.unshift('Requires SAT or ACT scores — you would need to test before applying.');

  const language = teachingLanguage(college);
  if (language) cautions.push(`Most undergraduate teaching here is in ${language}; look for English-taught programs.`);
  else if (college.country === 'Netherlands') cautions.push('Many bachelor\'s programs here are taught in English, but not all — check yours.');

  if (a.acceptanceRate < 25) {
    cautions.push(`Admits ${a.acceptanceRate}% of applicants — a reach for everyone, whatever their scores.`);
  }

  // ── 2. Major (25%) ──
  let majorScore: number;
  let programTier: ProgramTier | null = null;
  if (prefs.major === 'undecided') {
    const breadth = new Set(college.popularMajors.map(m => m.category)).size;
    majorScore = clamp(64 + 4 * Math.min(breadth, 5) + (college.sizeTier === 'small' ? 0 : 4), 64, 88);
    if (breadth >= 4) reasons.push(`Strong across ${breadth} different fields — easy to explore before you declare.`);
  } else {
    programTier = effectiveProgramTier(college, prefs.major);
    const label = MAJOR_LABELS[prefs.major] || prefs.major;
    // A college listing two or three programs in the field (say, CS and data science) is more focused on it.
    const depthBonus = Math.min(6, 3 * (college.popularMajors.filter(m => m.category === prefs.major).length - 1));
    if (programTier === 'top-5') {
      majorScore = Math.min(100, 98 + depthBonus);
      reasons.push(`One of the strongest ${label} programs in our database.`);
    } else if (programTier === 'top-10') {
      majorScore = 90 + depthBonus;
      reasons.push(`Highly regarded ${label} program.`);
    } else if (programTier === 'top-15') {
      majorScore = 82 + depthBonus;
      reasons.push(`Well-regarded ${label} program.`);
    } else if (programTier === 'strong') {
      majorScore = 70 + depthBonus;
      const named = college.popularMajors.find(m => m.category === prefs.major)?.name || label;
      reasons.push(`${named} is one of its popular majors.`);
    } else {
      majorScore = unlistedMajorScore(college, prefs.major);
      cautions.push(majorScore <= 40
        ? `It may not offer ${label} — check before applying.`
        : `${label} isn't one of its signature programs — check the department before applying.`);
    }
  }

  // ── 3. Cost (20%) ──
  const { price: estNetPrice, basis: priceBasis } = estimateNetPrice(college, prefs.homeState);
  const noLimit = prefs.maxBudget >= NO_BUDGET_LIMIT;
  const isOverBudget = !noLimit && estNetPrice > prefs.maxBudget;
  const overBudgetAmount = isOverBudget ? estNetPrice - prefs.maxBudget : 0;
  const fullNeedHelps = college.financialAid.meetsFullNeed && (priceBasis === 'standard' || priceBasis === 'in-state');
  const basisNote = priceBasis === 'out-of-state' ? ' (out-of-state estimate)'
    : priceBasis === 'international' ? ' (international estimate)'
    : priceBasis === 'abroad' ? ` (international tuition + ~${shortMoney(abroadLivingCost(college))} living costs)`
    : '';

  let budgetScore: number;
  if (noLimit) {
    budgetScore = 85 + 13 * (1 - Math.min(estNetPrice, 60000) / 60000);
    costNote = `Est. net price ${money(estNetPrice)}/yr${basisNote}.`;
  } else if (!isOverBudget) {
    budgetScore = 76 + 23 * (1 - estNetPrice / prefs.maxBudget);
    costNote = `Est. net price ${money(estNetPrice)}/yr${basisNote} fits your ${shortMoney(prefs.maxBudget)} budget.`;
  } else {
    const over = (overBudgetAmount / prefs.maxBudget) * (fullNeedHelps ? 0.6 : 1);
    budgetScore = Math.max(5, 60 - 140 * over);
    cautions.push(`Est. net price ${money(estNetPrice)}/yr${basisNote} is ${money(overBudgetAmount)} over your budget.` +
      (fullNeedHelps ? ' It meets 100% of demonstrated need, so your real price could be lower.' : ''));
  }
  budgetScore = Math.round(clamp(budgetScore, 5, 99));

  // ── 4. Campus environment (10%) ──
  const regionScore = prefs.regions.length === 0 ? 85 : prefs.regions.includes(college.region) ? 100 : 30;
  const settingDist = orderDistance(SETTING_ORDER, college.setting, prefs.settings);
  const settingScore = prefs.settings.length === 0 ? 85 : [100, 62, 40, 25][settingDist];
  const sizeDist = orderDistance(SIZE_ORDER, college.sizeTier, prefs.sizeTiers);
  const isSizeMatch = prefs.sizeTiers.length === 0 || sizeDist === 0;
  const sizeScore = prefs.sizeTiers.length === 0 ? 85 : [100, 55, 20][sizeDist];
  const envScore = Math.round(regionScore * 0.25 + settingScore * 0.4 + sizeScore * 0.35);

  if (prefs.settings.length > 0 && settingDist === 0) {
    reasons.push(`${SETTING_LABELS[college.setting] || college.setting} campus in ${college.city}, like you wanted.`);
  }
  if (prefs.sizeTiers.length > 0 && isSizeMatch) {
    reasons.push(`A ${SIZE_LABELS[college.sizeTier]} school with ${fmt(college.undergradEnrollment)} undergraduates.`);
  } else if (!isSizeMatch) {
    cautions.push(`${fmt(college.undergradEnrollment)} undergraduates — ${SIZE_LABELS[college.sizeTier]}, not the size you picked.`);
  }

  // ── 5. Priority (10%) ──
  const priorityScore = Math.round(scorePriority(college, prefs.priority, estNetPrice));
  if (priorityScore >= 80) reasons.push(PRIORITY_REASONS[prefs.priority](college));

  // ── 6. Admission outlook (20%) ──
  const outlookScore = Math.round(outlookFromLikelihood(likelihood));

  // ── Overall ──
  // Fit (academics, major, cost, campus, priority) picks the colleges; the match score shown to the
  // student also weighs how realistic admission is, so long-shot reaches score below solid targets.
  const fitParts = academicScore * 0.35 + majorScore * 0.25 + budgetScore * 0.2 + envScore * 0.1 + priorityScore * 0.1;
  const matchParts = academicScore * 0.28 + majorScore * 0.21 + budgetScore * 0.17 + envScore * 0.08 + priorityScore * 0.06 + outlookScore * 0.2;
  let penalty = 0;

  // Explicit constraint violations cost extra, beyond their subscore.
  if (isOverBudget) {
    const over = (overBudgetAmount / prefs.maxBudget) * (fullNeedHelps ? 0.6 : 1);
    penalty += Math.min(22, 8 + over * 30);
  }
  if (!isSizeMatch) penalty += sizeDist === 1 ? 8 : 15;
  if (prefs.settings.length > 0 && settingDist >= 2) penalty += settingDist === 2 ? 4 : 7;

  // Stretch the raw score away from 100 so the list reads as a spread, not a wall of 90s.
  const preciseScore = clamp(100 - (100 - (matchParts - penalty)) * DISPLAY_STRETCH, 15, 99);
  const overallScore = Math.round(preciseScore);

  return {
    college,
    overallScore,
    preciseScore,
    fitScore: fitParts - penalty,
    subscores: {
      academic: academicScore,
      major: Math.round(majorScore),
      budget: budgetScore,
      environment: envScore,
      priority: priorityScore,
      outlook: outlookScore,
    },
    academicTier,
    likelihood,
    satPosition: position,
    academicNote,
    costNote,
    overqualified: !!zInfo && zInfo.z > 2.2,
    reasons: reasons.slice(0, 4),
    cautions: cautions.slice(0, 3),
    isOverBudget,
    overBudgetAmount,
    estNetPrice,
    priceBasis,
    isSizeMatch,
    programTier,
    specialMission: special ? special.label : null,
    teachingLanguage: language,
    testPolicy: policy,
  };
}

// ── List building ───────────────────────────────────────────────────────────

/** A reach is only worth listing if the student is in realistic range of the admitted class. */
function isRealisticReach(r: CollegeMatchResult, prefs: StudentPreferences): boolean {
  const zInfo = academicZ(
    { acceptanceRate: r.college.academics.acceptanceRate, sat25: r.college.academics.sat25, sat75: r.college.academics.sat75, avgGpa: r.college.academics.avgGpa },
    r.testPolicy === 'blind' ? null : prefs.sat,
    prefs.hasNoGpa ? null : prefs.gpa,
  );
  return !zInfo || zInfo.z >= -0.6 || r.likelihood >= 0.12;
}

/**
 * Build a balanced five-school list (reach / target / safety), then append the rest of the
 * pool in fit order for "show more". Strong students get two reaches; everyone else gets
 * two safeties.
 */
/**
 * Set the displayed match scores for a ranked list whose first `headline` entries are the picks:
 * widen small gaps below the best pick, then make sure the picks never show the same number.
 */
function setDisplayScores(list: CollegeMatchResult[], headline: number): CollegeMatchResult[] {
  if (list.length === 0) return list;
  const anchor = list[0].preciseScore;
  for (const r of list) {
    const gap = anchor - r.preciseScore;
    const widened = gap > 0 ? gap + GAP_WIDEN_MAX * (1 - Math.exp(-gap / GAP_WIDEN_SCALE)) : gap;
    r.overallScore = Math.round(clamp(anchor - widened, 15, 99));
  }
  // The picks' unrounded scores always differ, so a rounding tie is split: the lower one shows a point less.
  for (let i = 1; i < Math.min(headline, list.length); i++) {
    if (list[i].overallScore >= list[i - 1].overallScore) list[i].overallScore = Math.max(15, list[i - 1].overallScore - 1);
  }
  return list;
}

function assembleBalancedList(pool: CollegeMatchResult[], prefs: StudentPreferences): CollegeMatchResult[] {
  if (pool.length <= 5) return setDisplayScores([...pool].sort((x, y) => y.preciseScore - x.preciseScore), pool.length);

  const gpa = prefs.hasNoGpa ? null : prefs.gpa;
  const isStrong = (prefs.sat !== null && prefs.sat >= 1400) || (prefs.sat === null && gpa !== null && gpa >= 3.85);
  const plan: Array<[Tier, number]> = isStrong
    ? [['Target', 1], ['Reach', 1], ['Target', 1], ['Reach', 1], ['Safety', 1]]
    : [['Target', 1], ['Safety', 1], ['Target', 1], ['Reach', 1], ['Safety', 1]];

  // Non-English-taught universities only compete for headline slots when the student explicitly
  // asked for international options. A US-based student who left location open sees headline picks
  // abroad only from common degree destinations, and test-optional students never headline a college
  // that requires scores; everything else stays available under "show more".
  const wantsInternational = prefs.regions.includes('international');
  const livesInUs = !!prefs.homeState && prefs.homeState !== 'intl';
  const isOpenToStudent = (r: CollegeMatchResult) =>
    !r.specialMission &&
    !(r.testPolicy === 'required' && prefs.sat === null) &&
    (wantsInternational || !r.teachingLanguage) &&
    (wantsInternational || !livesInUs || r.college.country === 'United States' || COMMON_DEGREE_DESTINATIONS.has(r.college.country));
  const fitsConstraints = (r: CollegeMatchResult) => !r.isOverBudget && r.isSizeMatch && isOpenToStudent(r);
  const byTier = (tier: Tier) => pool.filter(r =>
    r.academicTier === tier && fitsConstraints(r) && (tier !== 'Reach' || isRealisticReach(r, prefs)));

  const selected: CollegeMatchResult[] = [];
  const ids = new Set<string>();
  const take = (r: CollegeMatchResult) => {
    if (ids.has(r.college.id) || selected.length >= 5) return false;
    selected.push(r);
    ids.add(r.college.id);
    return true;
  };

  for (const [tier, count] of plan) {
    let added = 0;
    for (const r of byTier(tier)) {
      if (added >= count) break;
      if (take(r)) added++;
    }
  }

  // Backfill in order of how well each candidate respects the student's constraints: budget and
  // size come first, then realism. Near-impossible reaches (under ~5%) only fill a slot when nothing
  // else is left, and when nothing fits the budget the least over-budget colleges go first.
  const realistic = (r: CollegeMatchResult) => r.academicTier !== 'Reach' || isRealisticReach(r, prefs);
  const notHopeless = (r: CollegeMatchResult) => r.academicTier !== 'Reach' || r.likelihood >= 0.05;
  const backfillPasses: Array<(r: CollegeMatchResult) => boolean> = [
    r => fitsConstraints(r) && realistic(r),
    r => fitsConstraints(r) && notHopeless(r),
    r => !r.isOverBudget && isOpenToStudent(r) && realistic(r),
    r => !r.isOverBudget && isOpenToStudent(r) && notHopeless(r),
    r => r.isSizeMatch && isOpenToStudent(r) && realistic(r),
    r => isOpenToStudent(r) && notHopeless(r),
    r => isOpenToStudent(r),
    () => true,
  ];
  const cheapestFirst = [...pool].sort((x, y) => x.overBudgetAmount - y.overBudgetAmount || y.overallScore - x.overallScore);
  for (const [i, pass] of backfillPasses.entries()) {
    for (const r of i >= 4 ? cheapestFirst : pool) {
      if (selected.length >= 5) break;
      if (pass(r)) take(r);
    }
  }

  // Show the picks, then everything else, in match-score order.
  selected.sort((x, y) => y.preciseScore - x.preciseScore);
  const remainder = pool.filter(r => !ids.has(r.college.id)).sort((x, y) => y.preciseScore - x.preciseScore);
  return setDisplayScores([...selected, ...remainder], selected.length);
}

/**
 * Rank colleges against student preferences. Regions act as a filter: the list only
 * leaves the chosen regions when they cannot supply enough matches.
 */
export function rankColleges(
  prefs: StudentPreferences,
  colleges: College[],
  minResults: number = 5,
): { results: CollegeMatchResult[]; meta: MatchMetadata } {
  const scored = colleges.map(college => calculateCollegeMatch(college, prefs));
  // Candidates are considered in fit order (without the admission outlook), so the best-fitting reach —
  // MIT for an elite CS student, say — still makes the list, just with a lower match score.
  const byScore = (x: CollegeMatchResult, y: CollegeMatchResult) => y.fitScore - x.fitScore;

  if (prefs.regions.length === 0) {
    scored.sort(byScore);
    return { results: assembleBalancedList(scored, prefs), meta: { regionNotice: null } };
  }

  const inRegion = scored.filter(r => prefs.regions.includes(r.college.region)).sort(byScore);
  if (inRegion.length >= minResults) {
    return { results: assembleBalancedList(inRegion, prefs), meta: { regionNotice: null } };
  }

  const outRegion = scored.filter(r => !prefs.regions.includes(r.college.region)).sort(byScore);
  outRegion.forEach(r => {
    r.regionFiltered = true;
    r.cautions = ['Outside the regions you picked.', ...r.cautions].slice(0, 3);
  });
  const regionStr = prefs.regions.map(r => REGION_LABELS[r] || r).join(' / ');
  const regionNotice = inRegion.length === 0
    ? `We couldn't find matches in ${regionStr} for your profile, so these come from all regions.`
    : `Only ${inRegion.length} match${inRegion.length === 1 ? '' : 'es'} in ${regionStr}; the rest of your list comes from other regions.`;

  return { results: assembleBalancedList([...inRegion, ...outRegion], prefs), meta: { regionNotice } };
}
