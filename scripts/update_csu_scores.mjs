import fs from 'fs';
import { COLLEGES, MAJOR_CATEGORIES, REGIONS, SETTINGS, SIZE_TIERS, PRIORITIES } from '../src/data/colleges.ts';

const csuScores = {
  'cal-poly-humboldt': { sat25: 980, sat75: 1200, act25: 19, act75: 25 },
  'chico-state': { sat25: 1010, sat75: 1210, act25: 19, act75: 24 },
  'fresno-state': { sat25: 930, sat75: 1140, act25: 16, act75: 22 },
  'sonoma-state': { sat25: 990, sat75: 1190, act25: 18, act75: 24 }
};

for (const c of COLLEGES) {
  if (csuScores[c.id]) {
    c.academics.sat25 = csuScores[c.id].sat25;
    c.academics.sat75 = csuScores[c.id].sat75;
    c.academics.act25 = csuScores[c.id].act25;
    c.academics.act75 = csuScores[c.id].act75;
  }
}

const prefix = `export interface College {
  id: string;
  name: string;
  shortName: string;
  slug: string;
  city: string;
  state: string;
  country: string;
  region: 'northeast' | 'west' | 'south' | 'midwest' | 'mid-atlantic' | 'international';
  setting: 'urban' | 'suburban' | 'college-town' | 'rural';
  type: 'public' | 'private';
  undergradEnrollment: number;
  sizeTier: 'small' | 'medium' | 'large'; // small: <5k, medium: 5k-15k, large: 15k+
  tuition: {
    inState: number;
    outOfState: number;
    avgNetPrice: number;
    tuitionNote?: string;
  };
  financialAid: {
    meetsFullNeed: boolean;
    needBlind: boolean;
    pctReceivingAid: number;
  };
  academics: {
    acceptanceRate: number; // percentage, e.g. 4 for 4%
    sat25: number;
    sat75: number;
    act25: number;
    act75: number;
    avgGpa: number;
  };
  popularMajors: Array<{
    name: string;
    category: 'cs' | 'engineering' | 'business' | 'pre-med' | 'humanities' | 'social-sciences' | 'natural-sciences' | 'arts';
    rankTier: 'top-5' | 'top-10' | 'top-15' | 'strong';
  }>;
  strengths: Array<'career' | 'research' | 'sports' | 'diversity' | 'value'>;
  highlights: string[];
  description: string;
  website: string;
  founded: number;
}

export const COLLEGES: College[] = ${JSON.stringify(COLLEGES, null, 2)};

export const MAJOR_CATEGORIES = ${JSON.stringify(MAJOR_CATEGORIES, null, 2)} as const;

export const REGIONS = ${JSON.stringify(REGIONS, null, 2)} as const;

export const SETTINGS = ${JSON.stringify(SETTINGS, null, 2)} as const;

export const SIZE_TIERS = ${JSON.stringify(SIZE_TIERS, null, 2)} as const;

export const PRIORITIES = ${JSON.stringify(PRIORITIES, null, 2)} as const;
`;

fs.writeFileSync('src/data/colleges.ts', prefix, 'utf8');
console.log('Updated CSU SAT scores successfully!');
