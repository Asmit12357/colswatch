import { COLLEGES } from '../src/data/colleges.ts';
import { rankColleges, calculateCollegeMatch, type StudentPreferences } from '../src/data/matching.ts';

console.log(`Loaded ${COLLEGES.length} colleges for testing.`);

interface TestCase {
  name: string;
  prefs: StudentPreferences;
}

const testCases: TestCase[] = [
  {
    name: '1. Standard Competitive Student (CS, South, Suburban, Large, $25-45k, Career)',
    prefs: {
      gpa: 3.65,
      sat: 1320,
      major: 'cs',
      regions: ['south'],
      settings: ['suburban'],
      sizeTiers: ['large'],
      maxBudget: 45000,
      priority: 'career'
    }
  },
  {
    name: '2. High-Flyer Ivy/Top Tier (Engineering, Northeast, Urban, Medium, $65k+, Research)',
    prefs: {
      gpa: 3.98,
      sat: 1560,
      major: 'engineering',
      regions: ['northeast'],
      settings: ['urban'],
      sizeTiers: ['medium'],
      maxBudget: 95000,
      priority: 'research'
    }
  },
  {
    name: '3. Low-Budget Student (< $25k, Midwest, Public-seeking, Undecided, Value)',
    prefs: {
      gpa: 3.4,
      sat: 1180,
      major: 'undecided',
      regions: ['midwest'],
      settings: ['college-town', 'suburban'],
      sizeTiers: ['large', 'medium'],
      maxBudget: 25000,
      priority: 'value'
    }
  },
  {
    name: '4. Test-Optional Student (Pre-Med, West, Small campus, $45k, Diversity)',
    prefs: {
      gpa: 3.8,
      sat: null,
      major: 'pre-med',
      regions: ['west'],
      settings: ['urban', 'suburban'],
      sizeTiers: ['small'],
      maxBudget: 45000,
      priority: 'diversity'
    }
  },
  {
    name: '5. International Student with Indian CBSE 90% (Est. 3.9 GPA, Business, International region)',
    prefs: {
      gpa: 3.9,
      sat: 1440,
      hasNoGpa: false,
      internationalGradeType: 'percentage',
      internationalGradeVal: 90,
      major: 'business',
      regions: ['international'],
      settings: ['urban'],
      sizeTiers: ['large'],
      maxBudget: 65000,
      priority: 'career'
    }
  },
  {
    name: '6. International Student with No GPA / Holistic (Arts, Any region, $65k+)',
    prefs: {
      gpa: null,
      hasNoGpa: true,
      internationalGradeType: 'none',
      sat: null,
      major: 'arts',
      regions: [],
      settings: [],
      sizeTiers: [],
      maxBudget: 95000,
      priority: 'diversity'
    }
  },
  {
    name: '7. Edge Case: Minimum Stats (GPA 2.0, SAT 900, Budget < $25k, Sports)',
    prefs: {
      gpa: 2.0,
      sat: 900,
      major: 'social-sciences',
      regions: ['south'],
      settings: ['rural', 'college-town'],
      sizeTiers: ['small', 'medium'],
      maxBudget: 25000,
      priority: 'sports'
    }
  },
  {
    name: '8. Edge Case: Restrictive Preferences (Sparse region + setting + small size)',
    prefs: {
      gpa: 3.5,
      sat: 1250,
      major: 'humanities',
      regions: ['international'],
      settings: ['rural'],
      sizeTiers: ['small'],
      maxBudget: 25000,
      priority: 'value'
    }
  }
];

for (const tc of testCases) {
  console.log(`\n==================================================`);
  console.log(`TEST: ${tc.name}`);
  console.log(`Prefs: SAT=${tc.prefs.sat ?? 'Test-Opt'}, GPA=${tc.prefs.gpa ?? 'N/A'}, Major=${tc.prefs.major}, Budget=$${tc.prefs.maxBudget}`);
  
  const { results, meta } = rankColleges(tc.prefs, COLLEGES);
  console.log(`Region Notice: ${meta.regionNotice || 'None'}`);
  console.log(`Top 5 Results:`);
  
  const top5 = results.slice(0, 5);
  top5.forEach((r, idx) => {
    console.log(
      `  #${idx + 1}: ${r.college.name} (${r.college.id}) | Score: ${r.overallScore}% | Tier: ${r.academicTier} | ` +
      `Net: $${r.college.tuition.avgNetPrice} | OverBudget: ${r.isOverBudget ? 'YES(+$' + r.overBudgetAmount + ')' : 'No'} | ` +
      `Size: ${r.college.sizeTier} (Match: ${r.isSizeMatch !== false}) | Region: ${r.college.region} (Filtered: ${r.regionFiltered || false})`
    );
    console.log(`     Subscores: Acad=${r.subscores.academic}, Maj=${r.subscores.major}, Bud=${r.subscores.budget}, Env=${r.subscores.environment}, Prio=${r.subscores.priority}`);
    console.log(`     Reasons: ${r.reasons[0]}`);
  });

  // Verification checks:
  // 1. Must return at least 5 results
  if (results.length < 5) {
    console.error(`  ❌ ERROR: Less than 5 results returned! (${results.length})`);
  }
  // 2. Score bounds 0-100
  const invalidScores = top5.filter(r => r.overallScore < 0 || r.overallScore > 100);
  if (invalidScores.length > 0) {
    console.error(`  ❌ ERROR: Invalid score outside 0-100:`, invalidScores);
  }
  // 3. Balance check: Reach/Target/Safety
  const tiers = top5.map(r => r.academicTier);
  console.log(`     Tier balance: ${tiers.join(', ')}`);
}
