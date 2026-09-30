import { COLLEGES, type College } from './colleges.ts';

export interface StudentPreferences {
  sat: number | null; // null = test-optional
  gpa: number | null; // 2.0 - 4.0, or null if international transcript / no US GPA
  hasNoGpa?: boolean;
  internationalGradeType?: 'percentage' | 'cgpa' | 'none';
  internationalGradeVal?: number;
  major: string; // 'cs', 'business', 'pre-med', etc. or 'undecided'
  regions: string[]; // ['northeast', 'west'], etc. empty = any
  settings: string[]; // ['urban', 'college-town'], etc. empty = any
  sizeTiers: string[]; // ['small', 'medium', 'large'], empty = any
  maxBudget: number; // 25000, 45000, 65000, 100000
  needAid?: boolean;
  priority: 'career' | 'research' | 'sports' | 'diversity' | 'value';
}

export interface MatchSubscores {
  academic: number;
  major: number;
  budget: number;
  environment: number;
  priority: number;
}

export interface CollegeMatchResult {
  college: College;
  overallScore: number; // 0 - 100%
  subscores: MatchSubscores;
  academicTier: 'Reach' | 'Target' | 'Safety';
  reasons: string[];
  regionFiltered?: boolean; // true if this college was outside the user's region preference
  isOverBudget?: boolean; // true if this college exceeds the student's max budget
  overBudgetAmount?: number; // dollar amount over budget
  isSizeMatch?: boolean; // false if user specified size preferences and this college does not match
}

/** Result metadata returned alongside the ranked list */
export interface MatchMetadata {
  regionNotice: string | null; // Non-null when region had to be relaxed
}


// ── Academic Tier Determination ─────────────────────────────────────────────
// Uses acceptance rate as the PRIMARY signal, with SAT range as secondary.
// Rule: any school that admits under ~25% is ALWAYS a Reach.
function determineAcademicTier(
  college: College,
  prefs: StudentPreferences
): 'Reach' | 'Target' | 'Safety' {
  const { acceptanceRate } = college.academics;

  // Selective cutoff (<25%): ALWAYS a Reach regardless of SAT/GPA
  if (acceptanceRate < 25) {
    return 'Reach';
  }

  // Competitive Flagships & Selective (25–50%, e.g. UW-Madison 49%):
  // Target by default; Reach if SAT is below 25th percentile;
  // Safety only if acceptance rate is at least 40% AND SAT is far above 75th percentile (+60).
  if (acceptanceRate < 50) {
    if (prefs.sat !== null) {
      if (prefs.sat < college.academics.sat25) return 'Reach';
      if (acceptanceRate >= 40 && prefs.sat >= college.academics.sat75 + 60) return 'Safety';
      return 'Target';
    }
    // Test-optional
    if (prefs.gpa !== null && prefs.gpa < college.academics.avgGpa - 0.2) return 'Reach';
    return 'Target';
  }

  // Moderate Selectivity (50–75%):
  // Safety if SAT is at or above 75th percentile; Target if within range; Reach if below 25th.
  if (acceptanceRate < 75) {
    if (prefs.sat !== null) {
      if (prefs.sat >= college.academics.sat75) return 'Safety';
      if (prefs.sat >= college.academics.sat25) return 'Target';
      return 'Reach';
    }
    // Test-optional
    if (prefs.gpa !== null && prefs.gpa >= college.academics.avgGpa + 0.15) return 'Safety';
    return 'Target';
  }

  // Open-access / High-acceptance (≥75%, e.g. Iowa State 90%):
  // Safety for most applicants, unless SAT is severely below the 25th percentile.
  if (prefs.sat !== null && prefs.sat < college.academics.sat25 - 80) {
    return 'Target';
  }
  return 'Safety';
}


export function calculateCollegeMatch(college: College, prefs: StudentPreferences): CollegeMatchResult {
  const reasons: string[] = [];

  // ── 1. Academic Fit (Weight: 35%) ────────────────────────────────────────
  let academicScore = 75;
  const academicTier = determineAcademicTier(college, prefs);

  const userGpa = prefs.hasNoGpa || prefs.gpa === null ? null : prefs.gpa;
  const gpaDiff = userGpa !== null ? userGpa - college.academics.avgGpa : 0;
  let satScore = 80;

  if (prefs.sat !== null) {
    if (college.academics.sat25 > 0 && college.academics.sat75 > 0) {
      const { sat25, sat75 } = college.academics;
      if (prefs.sat >= sat25 && prefs.sat <= sat75) {
        satScore = 93;
        reasons.push(`Your SAT score (${prefs.sat}) falls directly in the competitive middle 50% range (${sat25}–${sat75}).`);
      } else if (prefs.sat > sat75) {
        if (prefs.sat <= sat75 + 100) {
          satScore = 97;
          reasons.push(`Your SAT score (${prefs.sat}) is at or above the 75th percentile (${sat75}).`);
        } else {
          satScore = 88;
          reasons.push(`Your SAT score (${prefs.sat}) significantly exceeds typical admissions averages.`);
        }
      } else {
        const satDeficit = sat25 - prefs.sat;
        satScore = Math.max(25, 84 - Math.round(satDeficit / 12));
        if (userGpa !== null && gpaDiff >= 0) {
          reasons.push(`Aspirational reach program where your GPA (${userGpa.toFixed(2)}) strengthens your application.`);
        } else {
          reasons.push(`Aspirational reach program where essays, extracurricular profile, and distinctive talents are decisive.`);
        }
      }
    } else {
      satScore = 85;
      if (college.region === 'international' || (college.country && college.country !== 'United States')) {
        reasons.push(`Evaluates your academic profile (${prefs.sat} SAT) holistically in international context without published SAT cutoffs.`);
      } else {
        reasons.push('Holistic test-optional review evaluating your complete academic profile.');
      }
    }

    if (userGpa !== null) {
      const gpaScore = Math.round(Math.min(98, Math.max(25, 90 + (gpaDiff * 30))));
      academicScore = Math.round((satScore * 0.6) + (gpaScore * 0.4));
    } else {
      academicScore = satScore;
      reasons.push('Holistic international review evaluating standardized testing and course rigor in national context.');
    }
  } else {
    if (userGpa !== null) {
      academicScore = Math.round(Math.min(95, Math.max(25, 85 + (gpaDiff * 30))));
      reasons.push(`GPA alignment (${userGpa.toFixed(2)}) evaluated under test-optional review.`);
    } else {
      academicScore = 75;
      reasons.push('Holistic evaluation reviewing international marks and extracurricular profile.');
    }
  }
  academicScore = Math.min(99, Math.max(25, academicScore));

  // ── 2. Major Alignment (Weight: 25%) ────────────────────────────────────
  let majorScore = 70;
  if (prefs.major === 'undecided') {
    majorScore = 82;
    reasons.push('Broad selection of 100+ academic majors and interdisciplinary exploratory programs.');
  } else {
    const matchedMajor = college.popularMajors.find(m => m.category === prefs.major);
    if (matchedMajor) {
      if (matchedMajor.rankTier === 'top-5') {
        majorScore = 98;
        reasons.push(`Nationally acclaimed ${matchedMajor.name} program, ranked among the top 5.`);
      } else if (matchedMajor.rankTier === 'top-10') {
        majorScore = 94;
        reasons.push(`Top-10 nationally ranked program in ${matchedMajor.name}.`);
      } else if (matchedMajor.rankTier === 'top-15') {
        majorScore = 88;
        reasons.push(`Highly respected program in ${matchedMajor.name}.`);
      } else {
        majorScore = 78;
        reasons.push(`Solid department and resources in ${matchedMajor.name}.`);
      }
    } else {
      majorScore = 35;
    }
  }

  // ── 3. Budget & Financial Aid (Weight: 15%) ─────────────────────────────
  let budgetScore = 60;
  const targetCost = college.tuition.avgNetPrice;
  const isBudgetConstrained = prefs.maxBudget < 95000;
  const isOverBudget = isBudgetConstrained && targetCost > prefs.maxBudget;
  const overBudgetAmount = isOverBudget ? targetCost - prefs.maxBudget : 0;
  const ratio = targetCost / Math.max(prefs.maxBudget, 1);

  if (!isBudgetConstrained) {
    budgetScore = 95;
    reasons.push(`Net price: Est. $${targetCost.toLocaleString()}/yr.`);
  } else if (!isOverBudget) {
    budgetScore = Math.round(98 - ratio * 12); // 86–98% for all within-budget schools
    reasons.push(`Within budget: Est. net price ($${targetCost.toLocaleString()}/yr for aided students).`);
  } else {
    // Over budget: substantial budget score penalty
    const overagePct = overBudgetAmount / prefs.maxBudget;
    if (college.financialAid.meetsFullNeed) {
      budgetScore = Math.max(15, Math.round(50 - overagePct * 35));
      reasons.push(`Over budget: Est. net price ($${targetCost.toLocaleString()}/yr) exceeds your $${prefs.maxBudget.toLocaleString()}/yr budget by $${overBudgetAmount.toLocaleString()}/yr (meets 100% of demonstrated need with institutional aid).`);
    } else {
      budgetScore = Math.max(5, Math.round(35 - overagePct * 45));
      reasons.push(`Over budget: Est. net price ($${targetCost.toLocaleString()}/yr) exceeds your $${prefs.maxBudget.toLocaleString()}/yr budget by $${overBudgetAmount.toLocaleString()}/yr.`);
    }
  }

  // ── 4. Environment & Setting (Weight: 15%) ──────────────────────────────
  let regionPts = 50;
  let settingPts = 50;
  let sizePts = 50;

  // Region
  if (prefs.regions.length === 0) {
    regionPts = 85;
  } else if (prefs.regions.includes(college.region)) {
    regionPts = 100;
    if (college.region === 'international') {
      reasons.push(`Top-ranked global university in ${college.country} evaluating holistic international credentials.`);
    } else {
      const regionName = college.region.charAt(0).toUpperCase() + college.region.slice(1);
      reasons.push(`Located in ${college.city}, ${college.state}, in your preferred ${regionName} region.`);
    }
  } else {
    regionPts = 15;
  }

  // Setting
  if (prefs.settings.length === 0) {
    settingPts = 85;
  } else if (prefs.settings.includes(college.setting)) {
    settingPts = 100;
    reasons.push(`Features a ${college.setting.replace('-', ' ')} campus in ${college.city}.`);
  } else {
    settingPts = 20;
  }

  // Size
  const hasSizePref = prefs.sizeTiers && prefs.sizeTiers.length > 0;
  const isSizeMatch = !hasSizePref || prefs.sizeTiers.includes(college.sizeTier);

  if (!hasSizePref) {
    sizePts = 85;
  } else if (isSizeMatch) {
    sizePts = 100;
    const sizeLabels: Record<string, string> = {
      small: 'Small (<5,000)',
      medium: 'Medium (5,000–15,000)',
      large: 'Large (15,000+)',
    };
    reasons.push(`Campus size fit: ${sizeLabels[college.sizeTier] || college.sizeTier} campus with ${college.undergradEnrollment.toLocaleString()} undergraduates.`);
  } else {
    const tierOrder: Record<string, number> = { small: 1, medium: 2, large: 3 };
    const collegeTierNum = tierOrder[college.sizeTier] || 2;
    const distances = prefs.sizeTiers.map(t => Math.abs(collegeTierNum - (tierOrder[t] || 2)));
    const minDistance = Math.min(...distances);
    // Severe drop in size points for mismatch
    sizePts = minDistance === 1 ? 10 : 0;
    reasons.push(`Campus size note: ${college.undergradEnrollment.toLocaleString()} undergraduates (${college.sizeTier} campus) differs from your preferred ${prefs.sizeTiers.join('/')} size.`);
  }

  const envScore = Math.round(regionPts * 0.40 + settingPts * 0.30 + sizePts * 0.30);

  // ── 5. Priority Match (Weight: 10%) ─────────────────────────────────────
  let priorityScore = 50;
  if (college.strengths.includes(prefs.priority)) {
    priorityScore = 95;
    const priorityLabels: Record<string, string> = {
      career: 'Exceptional career recruitment, co-ops, and alumni hiring networks',
      research: 'Strong undergraduate research expenditures and lab mentorship',
      sports: 'Robust athletic traditions, championship spirit, and energetic game days',
      diversity: 'Inclusive, globally diverse campus community with hundreds of student groups',
      value: 'High return on investment (ROI) with minimal average graduate debt',
    };
    reasons.push(`Matches your #1 priority: ${priorityLabels[prefs.priority] || prefs.priority}.`);
  }

  // ── Overall Weighted Score ──────────────────────────────────────────────
  let rawScore = (academicScore * 0.35) +
                 (majorScore * 0.25) +
                 (budgetScore * 0.15) +
                 (envScore * 0.15) +
                 (priorityScore * 0.10);

  // Direct score deductions for explicit student constraint violations:
  if (isOverBudget) {
    const overagePct = overBudgetAmount / prefs.maxBudget;
    const penalty = Math.min(25, Math.round(10 + overagePct * 15));
    rawScore -= penalty;
  }

  if (hasSizePref && !isSizeMatch) {
    const sizePenalty = sizePts === 0 ? 18 : 12;
    rawScore -= sizePenalty;
  }

  const overallScore = Math.round(Math.min(99, Math.max(25, rawScore)));
  const topReasons = reasons.slice(0, 4);

  return {
    college,
    overallScore,
    subscores: {
      academic: academicScore,
      major: majorScore,
      budget: budgetScore,
      environment: envScore,
      priority: priorityScore,
    },
    academicTier,
    reasons: topReasons,
    isOverBudget,
    overBudgetAmount,
    isSizeMatch,
  };
}

/**
 * Build a balanced top-5 portfolio mixing Reach, Target, and Safety schools
 */
function assembleBalancedTop5(pool: CollegeMatchResult[], prefs: StudentPreferences): CollegeMatchResult[] {
  if (pool.length <= 5) return pool;

  let reaches = pool.filter(r => r.academicTier === 'Reach');
  const targets = pool.filter(r => r.academicTier === 'Target');
  const safeties = pool.filter(r => r.academicTier === 'Safety');

  const userSat = prefs.sat || 0;
  const userGpa = prefs.gpa || 3.0;
  const isHighStats = userSat >= 1350 || userGpa >= 3.75;
  const isLowStats = (prefs.sat !== null && userSat < 1050) || (userGpa < 2.8);

  // For students with below-average stats, prioritize attainable reaches (25%-50% admit rate)
  // over sub-15% hyper-selective institutions that represent an unrealistic match
  if (isLowStats) {
    reaches = [...reaches].sort((a, b) => {
      const aHyper = a.college.academics.acceptanceRate < 15;
      const bHyper = b.college.academics.acceptanceRate < 15;
      if (aHyper !== bHyper) return aHyper ? 1 : -1;
      return b.overallScore - a.overallScore;
    });
  }

  const selected: CollegeMatchResult[] = [];
  const selectedIds = new Set<string>();

  // Add candidates prioritizing within-budget and size-matched colleges first
  const addFrom = (list: CollegeMatchResult[], count: number) => {
    let added = 0;
    const tryAdd = (item: CollegeMatchResult) => {
      if (added >= count) return false;
      if (!selectedIds.has(item.college.id)) {
        selected.push(item);
        selectedIds.add(item.college.id);
        added++;
        return true;
      }
      return false;
    };

    // Pass 1: Matches both budget and size preferences
    for (const item of list) {
      if (added >= count) break;
      if (!item.isOverBudget && item.isSizeMatch !== false) tryAdd(item);
    }
  };

  if (isHighStats) {
    // For strong students: 2 Reach, 2 Target, 1 Safety
    addFrom(targets, 1);
    addFrom(reaches, 1);
    addFrom(targets, 1);
    addFrom(reaches, 1);
    addFrom(safeties, 1);
  } else {
    // For average / moderate students: 1 Reach, 2 Target, 2 Safety
    addFrom(targets, 1);
    addFrom(safeties, 1);
    addFrom(targets, 1);
    addFrom(reaches, 1);
    addFrom(safeties, 1);
  }

  // Backfill priority 1: Candidates from pool matching BOTH budget and size preferences
  if (selected.length < 5) {
    for (const item of pool) {
      if (!selectedIds.has(item.college.id) && !item.isOverBudget && item.isSizeMatch !== false) {
        selected.push(item);
        selectedIds.add(item.college.id);
        if (selected.length === 5) break;
      }
    }
  }

  // Backfill priority 2: Candidates from pool matching budget preference
  if (selected.length < 5) {
    for (const item of pool) {
      if (!selectedIds.has(item.college.id) && !item.isOverBudget) {
        selected.push(item);
        selectedIds.add(item.college.id);
        if (selected.length === 5) break;
      }
    }
  }

  // Backfill priority 3: Candidates from pool matching size preference
  if (selected.length < 5) {
    for (const item of pool) {
      if (!selectedIds.has(item.college.id) && item.isSizeMatch !== false) {
        selected.push(item);
        selectedIds.add(item.college.id);
        if (selected.length === 5) break;
      }
    }
  }

  // Backfill priority 4: Remaining candidates in ranked order
  if (selected.length < 5) {
    for (const item of pool) {
      if (!selectedIds.has(item.college.id)) {
        selected.push(item);
        selectedIds.add(item.college.id);
        if (selected.length === 5) break;
      }
    }
  }

  // Sort the final 5 selected colleges by overall fit score descending so that Card #1
  // is strictly the highest fit score among the balanced portfolio, matching the "Highest Fit Score" label
  selected.sort((a, b) => b.overallScore - a.overallScore);

  // Append remainder of pool in descending order of score
  const remainder = pool.filter(item => !selectedIds.has(item.college.id));
  return [...selected, ...remainder];
}

/**
 * Rank colleges against student preferences.
 */
export function rankColleges(
  prefs: StudentPreferences,
  colleges: College[] = COLLEGES,
  minResults: number = 5,
): { results: CollegeMatchResult[]; meta: MatchMetadata } {
  const allScored = colleges.map(college => calculateCollegeMatch(college, prefs));

  let regionNotice: string | null = null;

  if (prefs.regions.length > 0) {
    const inRegion = allScored.filter(r => prefs.regions.includes(r.college.region));
    const outRegion = allScored.filter(r => !prefs.regions.includes(r.college.region));

    inRegion.sort((a, b) => b.overallScore - a.overallScore);
    outRegion.sort((a, b) => b.overallScore - a.overallScore);

    if (inRegion.length >= minResults) {
      const balanced = assembleBalancedTop5(inRegion, prefs);
      return {
        results: balanced,
        meta: { regionNotice: null },
      };
    } else {
      const regionLabels = prefs.regions.map(r => r.charAt(0).toUpperCase() + r.slice(1));
      const regionStr = regionLabels.join(' / ');
      const inCount = inRegion.length;

      if (inCount === 0) {
        regionNotice = `No matches found in ${regionStr} for your profile. Showing best matches from all regions.`;
      } else {
        regionNotice = `Only ${inCount} match${inCount === 1 ? '' : 'es'} found in ${regionStr}. Filling remaining slots from other regions.`;
      }

      outRegion.forEach(r => { r.regionFiltered = true; });
      const combined = [...inRegion, ...outRegion];
      const balanced = assembleBalancedTop5(combined, prefs);
      return {
        results: balanced,
        meta: { regionNotice },
      };
    }
  }

  allScored.sort((a, b) => b.overallScore - a.overallScore);
  const balanced = assembleBalancedTop5(allScored, prefs);
  return {
    results: balanced,
    meta: { regionNotice: null },
  };
}
