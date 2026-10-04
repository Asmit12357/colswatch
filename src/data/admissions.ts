// admissions.ts - Shared, dependency-free admissions math used by the quiz, the
// directory's "Where do I stand?" tool, college profile pages, and the homepage chart.
// Keep this file free of dataset imports so client bundles stay small.

export type Tier = 'Reach' | 'Target' | 'Safety';

/** The minimal academic profile every college record exposes (directory JSON and full records). */
export interface AcademicProfile {
  acceptanceRate: number; // percent, e.g. 45 for 45%
  sat25: number; // 0 when the college publishes no SAT range
  sat75: number;
  avgGpa: number; // 0 when unknown
}

/** Colleges admitting fewer than this share of applicants are a reach for everyone. */
export const ALWAYS_REACH_BELOW = 25;
/** Colleges admitting fewer than this share are never labelled a safety. */
export const NEVER_SAFETY_BELOW = 50;

const SAT_SPREAD_FLOOR = 40; // guards against unrealistically narrow published ranges
const GPA_SD = 0.3; // approximate spread of admitted students' unweighted GPAs
const WEIGHTED_GPA_GAP = 0.3; // typical gap between admitted students' weighted and unweighted GPAs

/**
 * Students enter an unweighted GPA, but some colleges (UC, Florida and South Carolina
 * publics, William & Mary) only publish a weighted average above 4.0. Convert those to an
 * unweighted estimate so a 4.0 student isn't treated as below average.
 */
export function unweightedAvgGpa(avgGpa: number): number {
  return avgGpa > 4 ? Math.min(3.95, avgGpa - WEIGHTED_GPA_GAP) : avgGpa;
}

export function hasSatRange(p: Pick<AcademicProfile, 'sat25' | 'sat75'>): boolean {
  return p.sat25 > 0 && p.sat75 > 0 && p.sat75 >= p.sat25;
}

/**
 * Where a student sits relative to a college's admitted class, in standard deviations.
 * The middle 50% of a normal distribution spans ±0.674 SD, so the published
 * 25th–75th percentile range gives us a usable spread estimate.
 * Returns null when there is nothing to compare (no scores on either side).
 */
export function academicZ(
  p: AcademicProfile,
  sat: number | null,
  gpa: number | null,
): { z: number; zSat: number | null; zGpa: number | null } | null {
  let zSat: number | null = null;
  let zGpa: number | null = null;

  if (sat !== null && hasSatRange(p)) {
    const mid = (p.sat25 + p.sat75) / 2;
    const sd = Math.max(p.sat75 - p.sat25, SAT_SPREAD_FLOOR) / 1.349;
    zSat = clamp((sat - mid) / sd, -4, 4);
  }

  if (gpa !== null && p.avgGpa > 0) {
    zGpa = clamp((gpa - unweightedAvgGpa(p.avgGpa)) / GPA_SD, -4, 4);
  }

  if (zSat === null && zGpa === null) return null;
  // Grades weigh as much as scores: most colleges rank GPA and course rigor as their top factor.
  const z = zSat !== null && zGpa !== null ? zSat * 0.5 + zGpa * 0.5 : (zSat ?? zGpa)!;
  return { z, zSat, zGpa };
}

/**
 * A rough admission likelihood used only to sort colleges into tiers — never shown as a
 * percentage. Starts from the published admit rate and shifts it by how far the student's
 * scores sit from the admitted class (a logistic adjustment of one log-odd per SD).
 */
export function admitLikelihood(acceptanceRate: number, z: number | null): number {
  const base = clamp(acceptanceRate, 1, 99) / 100;
  const logit = Math.log(base / (1 - base)) + (z === null ? 0 : 0.25 + z);
  return 1 / (1 + Math.exp(-logit));
}

/** Map a likelihood to a tier, applying the selectivity guard rails. */
export function tierFromLikelihood(acceptanceRate: number, likelihood: number): Tier {
  if (acceptanceRate < ALWAYS_REACH_BELOW) return 'Reach';
  if (likelihood < 0.3) return 'Reach';
  if (likelihood >= 0.75 && acceptanceRate >= NEVER_SAFETY_BELOW) return 'Safety';
  return 'Target';
}

/** One-call helper: classify a college for a student's SAT and/or GPA. */
export function classifyTier(p: AcademicProfile, sat: number | null, gpa: number | null = null): Tier {
  const zInfo = academicZ(p, sat, gpa);
  return tierFromLikelihood(p.acceptanceRate, admitLikelihood(p.acceptanceRate, zInfo ? zInfo.z : null));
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
export function testPolicy(c: { id: string; state: string; type: string; country: string }): TestPolicy {
  if (TEST_REQUIRED.has(c.id)) return 'required';
  if (c.country === 'United States' && c.state === 'CA' && c.type === 'public') return 'blind';
  return null;
}

export type SatPosition = 'below' | 'lower-half' | 'upper-half' | 'above';

/** Plain-language position of an SAT score against a college's middle-50% range. */
export function satPosition(sat: number, p: Pick<AcademicProfile, 'sat25' | 'sat75'>): SatPosition | null {
  if (!hasSatRange(p)) return null;
  if (sat < p.sat25) return 'below';
  if (sat > p.sat75) return 'above';
  return sat < (p.sat25 + p.sat75) / 2 ? 'lower-half' : 'upper-half';
}

// Official 2018 ACT/SAT concordance (ACT composite → SAT total).
const ACT_TO_SAT: Record<number, number> = {
  36: 1590, 35: 1540, 34: 1500, 33: 1460, 32: 1430, 31: 1400, 30: 1370, 29: 1340,
  28: 1310, 27: 1280, 26: 1240, 25: 1210, 24: 1180, 23: 1140, 22: 1110, 21: 1080,
  20: 1040, 19: 1010, 18: 970, 17: 930, 16: 890, 15: 850, 14: 800, 13: 760, 12: 710,
};

export function actToSat(act: number): number {
  const rounded = clamp(Math.round(act), 12, 36);
  return ACT_TO_SAT[rounded];
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
