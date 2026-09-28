import { COLLEGES, type College } from './colleges';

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

  // ── 1. Academic Fit (Weight: 30%) ────────────────────────────────────────
  let academicScore = 75;
  const academicTier = determineAcademicTier(college, prefs);

  const userGpa = prefs.hasNoGpa || prefs.gpa === null ? null : prefs.gpa;
  const gpaDiff = userGpa !== null ? userGpa - college.academics.avgGpa : 0;
  let satScore = 80;

  if (prefs.sat !== null) {
    if (prefs.sat >= college.academics.sat75) {
      satScore = 98;
      reasons.push(`Your SAT score (${prefs.sat}) is at or above the 75th percentile (${college.academics.sat75}).`);
    } else if (prefs.sat >= college.academics.sat25) {
      satScore = 88;
      reasons.push(`Your SAT score (${prefs.sat}) falls within the middle 50% range (${college.academics.sat25}–${college.academics.sat75}).`);
    } else {
      const satDeficit = college.academics.sat25 - prefs.sat;
      satScore = Math.max(40, 78 - Math.round(satDeficit / 12));
    }

    if (userGpa !== null) {
      academicScore = Math.round((satScore * 0.6) + ((100 + gpaDiff * 50) * 0.4));
    } else {
      // International / No GPA: rely on SAT and holistic evaluation
      academicScore = satScore;
      reasons.push('Holistic international review evaluating standardized testing and course rigor in national context.');
    }
  } else {
    if (userGpa !== null) {
      // Test-optional evaluation purely on GPA
      academicScore = Math.round(Math.min(95, Math.max(50, 82 + (gpaDiff * 35))));
      reasons.push(`GPA alignment (${userGpa.toFixed(2)}) evaluated under test-optional review.`);
    } else {
      // Test-optional + International transcript
      academicScore = 75;
      reasons.push('Holistic evaluation reviewing international marks and extracurricular profile.');
    }
  }
  academicScore = Math.min(99, Math.max(35, academicScore));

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
        majorScore = 92;
        reasons.push(`Top-10 nationally ranked program in ${matchedMajor.name}.`);
      } else if (matchedMajor.rankTier === 'top-15') {
        majorScore = 85;
        reasons.push(`Highly respected program in ${matchedMajor.name}.`);
      } else {
        majorScore = 74;
        reasons.push(`Solid department and resources in ${matchedMajor.name}.`);
      }
    } else {
      majorScore = 50;
    }
  }

  // ── 3. Budget & Financial Aid (Weight: 20%) ─────────────────────────────
  let budgetScore = 60;
  const targetCost = college.tuition.avgNetPrice;
  const ratio = targetCost / Math.max(prefs.maxBudget, 1);

  if (ratio <= 1.0) {
    // Meaningful spread based on affordability ratio
    if (ratio <= 0.25) {
      budgetScore = Math.round(98 - ratio * 16); // 94–98%
      reasons.push(`Exceptional affordability: Est. net price ($${targetCost.toLocaleString()}/yr) is well below your $${(prefs.maxBudget / 1000).toFixed(0)}k budget.`);
    } else if (ratio <= 0.55) {
      budgetScore = Math.round(94 - ((ratio - 0.25) / 0.30) * 12); // 82–94%
      reasons.push(`Comfortably within budget: Est. net price ($${targetCost.toLocaleString()}/yr for aided students). Out-of-state or international cost may differ.`);
    } else if (ratio <= 0.85) {
      budgetScore = Math.round(82 - ((ratio - 0.55) / 0.30) * 12); // 70–82%
      reasons.push(`Within budget: Est. net price ($${targetCost.toLocaleString()}/yr for aided students). Out-of-state or international cost may differ.`);
    } else {
      budgetScore = Math.round(70 - ((ratio - 0.85) / 0.15) * 10); // 60–70%
      reasons.push(`Near budget limit: Est. net price ($${targetCost.toLocaleString()}/yr for aided students). Out-of-state or international cost may differ.`);
    }
  } else if (college.financialAid.meetsFullNeed) {
    const overagePct = (targetCost - prefs.maxBudget) / prefs.maxBudget;
    budgetScore = Math.max(50, Math.round(80 - overagePct * 35));
    reasons.push('Exceeds direct budget, but meets 100% of demonstrated financial need with institutional grants.');
  } else {
    const overagePct = (targetCost - prefs.maxBudget) / prefs.maxBudget;
    budgetScore = Math.max(25, Math.round(55 - overagePct * 50));
  }

  // ── 4. Environment & Setting (Weight: 15%) ──────────────────────────────
  // Each sub-factor scores independently, then averages
  let regionPts = 50; // neutral default
  let settingPts = 50;
  let sizePts = 50;

  // Region
  if (prefs.regions.length === 0) {
    regionPts = 60; // no preference = slight positive
  } else if (prefs.regions.includes(college.region)) {
    regionPts = 100;
    if (college.region === 'international') {
      reasons.push(`Top-ranked global university in ${college.country} accepting your SAT score.`);
    } else {
      const regionName = college.region.charAt(0).toUpperCase() + college.region.slice(1);
      reasons.push(`Located in your preferred ${regionName} region.`);
    }
  } else {
    regionPts = 15; // strong penalty for wrong region
  }

  // Setting
  if (prefs.settings.length === 0) {
    settingPts = 60;
  } else if (prefs.settings.includes(college.setting)) {
    settingPts = 100;
    reasons.push(`Offers your ideal ${college.setting.replace('-', ' ')} campus environment.`);
  } else {
    settingPts = 20;
  }

  // Size
  if (prefs.sizeTiers.length === 0) {
    sizePts = 60;
  } else if (prefs.sizeTiers.includes(college.sizeTier)) {
    sizePts = 100;
  } else {
    sizePts = 15; // strong penalty: user said Large, this is Small
  }

  const envScore = Math.round(regionPts * 0.40 + settingPts * 0.30 + sizePts * 0.30);

  // ── 5. Priority Match (Weight: 10%) ─────────────────────────────────────
  let priorityScore = 50; // no match = middling, not near-perfect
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
  const rawScore = (academicScore * 0.30) +
                   (majorScore * 0.25) +
                   (budgetScore * 0.20) +
                   (envScore * 0.15) +
                   (priorityScore * 0.10);

  const overallScore = Math.round(Math.min(99, Math.max(30, rawScore)));

  // Trim reasons to top 4 most impactful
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
  };
}

/**
 * Rank colleges against student preferences.
 *
 * Region handling: when the user selects regions, we FIRST try to fill results
 * from matching regions. If fewer than `minResults` colleges match, we backfill
 * from other regions and set a notice in the returned metadata.
 */
export function rankColleges(
  prefs: StudentPreferences,
  colleges: College[] = COLLEGES,
  minResults: number = 5,
): { results: CollegeMatchResult[]; meta: MatchMetadata } {
  const allScored = colleges.map(college => calculateCollegeMatch(college, prefs));

  let regionNotice: string | null = null;

  if (prefs.regions.length > 0) {
    // Split into in-region and out-of-region
    const inRegion = allScored.filter(r => prefs.regions.includes(r.college.region));
    const outRegion = allScored.filter(r => !prefs.regions.includes(r.college.region));

    inRegion.sort((a, b) => b.overallScore - a.overallScore);
    outRegion.sort((a, b) => b.overallScore - a.overallScore);

    if (inRegion.length >= minResults) {
      // Enough matches — return only in-region colleges
      return {
        results: inRegion,
        meta: { regionNotice: null },
      };
    } else {
      // Not enough in-region matches — backfill, but flag it
      const regionLabels = prefs.regions.map(r => r.charAt(0).toUpperCase() + r.slice(1));
      const regionStr = regionLabels.join(' / ');
      const inCount = inRegion.length;

      if (inCount === 0) {
        regionNotice = `No matches found in ${regionStr} for your profile. Showing best matches from all regions.`;
      } else {
        regionNotice = `Only ${inCount} match${inCount === 1 ? '' : 'es'} found in ${regionStr}. Filling remaining slots from other regions.`;
      }

      // Mark out-of-region colleges
      outRegion.forEach(r => { r.regionFiltered = true; });

      const combined = [...inRegion, ...outRegion];
      return {
        results: combined,
        meta: { regionNotice },
      };
    }
  }

  // No region preference — rank everything
  allScored.sort((a, b) => b.overallScore - a.overallScore);
  return {
    results: allScored,
    meta: { regionNotice: null },
  };
}
