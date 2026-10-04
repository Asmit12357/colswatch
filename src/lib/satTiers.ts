// satTiers.ts - SAT score brackets shared by /explore/sat/ and /explore/sat/[tier]/.
// Colleges are bracketed by the midpoint of their admitted middle-50% range — "where the
// typical admitted student scored" — so a student can find colleges where their score is typical.
import { COLLEGES, type College } from '../data/colleges';
import { testPolicy } from '../data/admissions';

export interface SatTier {
  id: string;
  title: string;
  range: string;
  description: string;
  colleges: College[];
}

const mid = (c: College) => (c.academics.sat25 + c.academics.sat75) / 2;
// Test-blind colleges (UC, Cal State) ignore the SAT, so they never go in a score bracket.
const hasSat = (c: College) => c.academics.sat25 > 0 && c.academics.sat75 > 0 && testPolicy(c) !== 'blind';

export const SAT_TIERS: SatTier[] = [
  {
    id: '1500-plus',
    title: 'Colleges for SAT scores of 1500+',
    range: '1500+',
    description: 'The most selective universities, where the typical admitted student scored 1500 or higher.',
    colleges: COLLEGES.filter(c => hasSat(c) && mid(c) >= 1500),
  },
  {
    id: '1400-1490',
    title: 'Colleges for SAT scores of 1400–1490',
    range: '1400–1490',
    description: 'Top public flagships and selective private colleges where the typical admitted student scored 1400–1490.',
    colleges: COLLEGES.filter(c => hasSat(c) && mid(c) >= 1400 && mid(c) < 1500),
  },
  {
    id: '1250-1390',
    title: 'Colleges for SAT scores of 1250–1390',
    range: '1250–1390',
    description: 'Strong flagships and respected private colleges where the typical admitted student scored 1250–1390.',
    colleges: COLLEGES.filter(c => hasSat(c) && mid(c) >= 1250 && mid(c) < 1400),
  },
  {
    id: '1000-1240',
    title: 'Colleges for SAT scores of 1000–1240',
    range: '1000–1240',
    description: 'Accessible public universities and private colleges where the typical admitted student scored 1000–1240.',
    colleges: COLLEGES.filter(c => hasSat(c) && mid(c) >= 1000 && mid(c) < 1250),
  },
  {
    id: 'test-optional',
    title: 'Colleges where test scores matter less',
    range: 'Scores matter less',
    description: 'US colleges that admit at least two-thirds of applicants, so a missing or modest SAT rarely decides your application, plus the UC and Cal State campuses, which ignore test scores entirely. Most are test-optional — confirm each college\'s current testing policy on its admissions site.',
    colleges: COLLEGES.filter(c => c.country === 'United States' && testPolicy(c) !== 'required' && (c.academics.acceptanceRate >= 66 || testPolicy(c) === 'blind')),
  },
];
