import { COLLEGES, type College } from './colleges';

export interface StudentPreferences {
  sat: number | null; // null = test-optional
  gpa: number; // 2.0 - 4.0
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
}


export function calculateCollegeMatch(college: College, prefs: StudentPreferences): CollegeMatchResult {
  const reasons: string[] = [];

  // 1. Academic Fit (Weight: 30%)
  let academicScore = 75;
  let academicTier: 'Reach' | 'Target' | 'Safety' = 'Target';

  const gpaDiff = prefs.gpa - college.academics.avgGpa;
  let satScore = 80;

  if (prefs.sat !== null) {
    if (prefs.sat >= college.academics.sat75) {
      satScore = 98;
      if (college.academics.acceptanceRate > 25) {
        academicTier = 'Safety';
      } else if (college.academics.acceptanceRate > 10) {
        academicTier = 'Target';
      } else {
        academicTier = 'Reach'; // Highly selective schools remain reaches
      }
      reasons.push(`Your SAT score (${prefs.sat}) is at or above the 75th percentile (${college.academics.sat75}).`);
    } else if (prefs.sat >= college.academics.sat25) {
      satScore = 90;
      academicTier = college.academics.acceptanceRate < 12 ? 'Reach' : 'Target';
      reasons.push(`Your SAT score (${prefs.sat}) falls comfortably within the middle 50% range (${college.academics.sat25}–${college.academics.sat75}).`);
    } else {
      const satDeficit = college.academics.sat25 - prefs.sat;
      satScore = Math.max(45, 80 - Math.round(satDeficit / 15));
      academicTier = 'Reach';
    }
    academicScore = Math.round((satScore * 0.6) + ((100 + gpaDiff * 50) * 0.4));
  } else {
    // Test-optional evaluation purely on GPA
    academicScore = Math.round(Math.min(98, Math.max(50, 85 + (gpaDiff * 40))));
    academicTier = college.academics.acceptanceRate < 15 ? 'Reach' : 'Target';
    reasons.push(`Strong GPA alignment (${prefs.gpa.toFixed(2)}) for their test-optional applicant pool.`);
  }
  academicScore = Math.min(99, Math.max(40, academicScore));

  // 2. Major Alignment (Weight: 25%)
  let majorScore = 75;
  if (prefs.major === 'undecided') {
    majorScore = 88;
    reasons.push('Outstanding breadth across 100+ academic majors and interdisciplinary exploratory programs.');
  } else {
    const matchedMajor = college.popularMajors.find(m => m.category === prefs.major);
    if (matchedMajor) {
      if (matchedMajor.rankTier === 'top-5') {
        majorScore = 98;
        reasons.push(`Nationally acclaimed ${matchedMajor.name} program ranked in the top 5 nationwide.`);
      } else if (matchedMajor.rankTier === 'top-10') {
        majorScore = 95;
        reasons.push(`Premier, top-10 nationally ranked program in ${matchedMajor.name}.`);
      } else if (matchedMajor.rankTier === 'top-15') {
        majorScore = 92;
        reasons.push(`Highly respected curriculum and faculty in ${matchedMajor.name}.`);
      } else {
        majorScore = 84;
        reasons.push(`Well-established department and resources in ${matchedMajor.name}.`);
      }
    } else {
      majorScore = 65;
    }
  }

  // 3. Budget & Financial Aid (Weight: 20%)
  let budgetScore = 70;
  const targetCost = college.tuition.avgNetPrice;

  if (targetCost <= prefs.maxBudget) {
    budgetScore = 96;
    reasons.push(`Within your estimated annual budget ($${targetCost.toLocaleString()} est. net price vs $${prefs.maxBudget.toLocaleString()} limit).`);
  } else if (college.financialAid.meetsFullNeed) {
    budgetScore = 90;
    reasons.push('Meets 100% of demonstrated financial need with generous institutional grant funding.');
  } else {
    const overage = targetCost - prefs.maxBudget;
    budgetScore = Math.max(45, Math.round(90 - (overage / 1500)));
  }

  // 4. Environment & Setting (Weight: 15%)
  let envScore = 70;
  let envPoints = 0;

  // Region
  if (prefs.regions.length === 0 || prefs.regions.includes(college.region)) {
    envPoints += 40;
    if (prefs.regions.includes(college.region)) {
      if (college.region === 'international') {
        reasons.push(`Top-ranked global university in ${college.country} accepting your SAT score.`);
      } else {
        const regionName = college.region.charAt(0).toUpperCase() + college.region.slice(1);
        reasons.push(`Located in your preferred ${regionName} region.`);
      }
    }
  } else {
    envPoints += 15;
  }

  // Setting
  if (prefs.settings.length === 0 || prefs.settings.includes(college.setting)) {
    envPoints += 30;
    if (prefs.settings.includes(college.setting)) {
      reasons.push(`Offers your ideal ${college.setting.replace('-', ' ')} campus environment.`);
    }
  } else {
    envPoints += 10;
  }

  // Size
  if (prefs.sizeTiers.length === 0 || prefs.sizeTiers.includes(college.sizeTier)) {
    envPoints += 30;
  } else {
    envPoints += 10;
  }
  envScore = Math.min(100, envPoints);

  // 5. Priority Match (Weight: 10%)
  let priorityScore = 65;
  if (college.strengths.includes(prefs.priority)) {
    priorityScore = 98;
    const priorityLabels: Record<string, string> = {
      career: 'Exceptional career recruitment, paid co-ops, and alumni hiring networks',
      research: 'Vast undergraduate research expenditures and direct lab mentorship',
      sports: 'Unrivaled athletic traditions, championship spirit, and electric game days',
      diversity: 'Inclusive, globally diverse campus community with hundreds of student groups',
      value: 'High return on investment (ROI) with minimal average graduate debt',
    };
    reasons.push(`Matches your #1 priority: ${priorityLabels[prefs.priority] || prefs.priority}.`);
  }

  // Overall Weighted Score
  const rawScore = (academicScore * 0.30) +
                   (majorScore * 0.25) +
                   (budgetScore * 0.20) +
                   (envScore * 0.15) +
                   (priorityScore * 0.10);

  const overallScore = Math.round(Math.min(99, Math.max(50, rawScore)));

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

export function rankColleges(prefs: StudentPreferences, colleges: College[] = COLLEGES): CollegeMatchResult[] {
  return colleges
    .map(college => calculateCollegeMatch(college, prefs))
    .sort((a, b) => b.overallScore - a.overallScore);
}
