export interface College {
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
    rankTier: 'top-5' | 'top-15' | 'strong';
  }>;
  strengths: Array<'career' | 'research' | 'sports' | 'diversity' | 'value'>;
  highlights: string[];
  description: string;
  website: string;
  founded: number;
}

export const COLLEGES: College[] = [
  {
    "id": "mit",
    "name": "Massachusetts Institute of Technology",
    "shortName": "MIT",
    "slug": "mit",
    "city": "Cambridge",
    "state": "MA",
    "region": "northeast",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 4638,
    "sizeTier": "small",
    "tuition": {
      "inState": 60156,
      "outOfState": 60156,
      "avgNetPrice": 20232
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 60
    },
    "academics": {
      "acceptanceRate": 4,
      "sat25": 1520,
      "sat75": 1580,
      "act25": 35,
      "act75": 36,
      "avgGpa": 4
    },
    "popularMajors": [
      {
        "name": "Computer Science & AI",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Mechanical Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Electrical Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Physics & Quantum",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Bioengineering",
        "category": "pre-med",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "research",
      "career",
      "value"
    ],
    "highlights": [
      "Global #1 in STEM & Engineering",
      "Undergraduate Research Opportunities (UROP)",
      "Need-blind admissions with full need met"
    ],
    "description": "A global powerhouse in science, technology, mathematics, and entrepreneurship, renowned for rigorous problem-solving and maker culture.",
    "website": "https://mit.edu",
    "founded": 1861,
    "country": "United States"
  },
  {
    "id": "stanford",
    "name": "Stanford University",
    "shortName": "Stanford",
    "slug": "stanford",
    "city": "Stanford",
    "state": "CA",
    "region": "west",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 7841,
    "sizeTier": "medium",
    "tuition": {
      "inState": 62484,
      "outOfState": 62484,
      "avgNetPrice": 18279
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 68
    },
    "academics": {
      "acceptanceRate": 3.7,
      "sat25": 1500,
      "sat75": 1580,
      "act25": 34,
      "act75": 36,
      "avgGpa": 3.96
    },
    "popularMajors": [
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Management Science & Engineering",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Human Biology / Pre-Med",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Symbolic Systems",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "career",
      "research",
      "sports",
      "diversity",
      "value"
    ],
    "highlights": [
      "Silicon Valley epicenter & venture network",
      "Legendary Pac-12 / ACC athletic tradition",
      "Zero parent contribution for families making under $100k"
    ],
    "description": "Located in the heart of Silicon Valley, Stanford blends cutting-edge technology innovation with liberal arts breadth and top-tier athletics.",
    "website": "https://stanford.edu",
    "founded": 1885,
    "country": "United States"
  },
  {
    "id": "harvard",
    "name": "Harvard University",
    "shortName": "Harvard",
    "slug": "harvard",
    "city": "Cambridge",
    "state": "MA",
    "region": "northeast",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 7153,
    "sizeTier": "medium",
    "tuition": {
      "inState": 59076,
      "outOfState": 59076,
      "avgNetPrice": 19500
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 70
    },
    "academics": {
      "acceptanceRate": 3.4,
      "sat25": 1490,
      "sat75": 1580,
      "act25": 34,
      "act75": 36,
      "avgGpa": 4
    },
    "popularMajors": [
      {
        "name": "Economics & Finance",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Government & Public Policy",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Applied Mathematics & CS",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Molecular & Cellular Biology",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "History & Literature",
        "category": "humanities",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "career",
      "research",
      "diversity",
      "value"
    ],
    "highlights": [
      "Unrivaled alumni network and global endowment",
      "Historic residential college house system",
      "Free tuition for families with income < $85k"
    ],
    "description": "The oldest higher learning institution in the US, known for shaping world leaders, pioneering research, and transformative liberal arts education.",
    "website": "https://harvard.edu",
    "founded": 1636,
    "country": "United States"
  },
  {
    "id": "uc-berkeley",
    "name": "University of California, Berkeley",
    "shortName": "UC Berkeley",
    "slug": "uc-berkeley",
    "city": "Berkeley",
    "state": "CA",
    "region": "west",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 32831,
    "sizeTier": "large",
    "tuition": {
      "inState": 14796,
      "outOfState": 44562,
      "avgNetPrice": 19329
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": false,
      "pctReceivingAid": 58
    },
    "academics": {
      "acceptanceRate": 11.4,
      "sat25": 1410,
      "sat75": 1540,
      "act25": 31,
      "act75": 35,
      "avgGpa": 3.92
    },
    "popularMajors": [
      {
        "name": "EECS & Computer Science",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Haas Business Administration",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Data Science",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Integrative Biology / Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "research",
      "career",
      "diversity",
      "value"
    ],
    "highlights": [
      "Ranked #1 public university in the nation",
      "260+ Nobel Laureate associations",
      "Unmatched startup founder alumni production"
    ],
    "description": "The flagship UC campus is renowned for academic excellence, social activism, Nobel-prize research, and Silicon Valley career pipelines.",
    "website": "https://berkeley.edu",
    "founded": 1868,
    "country": "United States"
  },
  {
    "id": "ucla",
    "name": "University of California, Los Angeles",
    "shortName": "UCLA",
    "slug": "ucla",
    "city": "Los Angeles",
    "state": "CA",
    "region": "west",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 32423,
    "sizeTier": "large",
    "tuition": {
      "inState": 14478,
      "outOfState": 44244,
      "avgNetPrice": 16999
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": false,
      "pctReceivingAid": 61
    },
    "academics": {
      "acceptanceRate": 8.6,
      "sat25": 1390,
      "sat75": 1530,
      "act25": 30,
      "act75": 34,
      "avgGpa": 3.93
    },
    "popularMajors": [
      {
        "name": "Biology & Life Sciences",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Business Economics",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Film, TV & Digital Media",
        "category": "arts",
        "rankTier": "top-5"
      },
      {
        "name": "Psychology",
        "category": "social-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "sports",
      "research",
      "career",
      "diversity",
      "value"
    ],
    "highlights": [
      "#1 most applied-to university in the US",
      "120+ NCAA national championships",
      "World-class David Geffen medical center & film industry ties"
    ],
    "description": "Set in sunny Westwood, UCLA balances world-class research, renowned film and medical schools, and championship sports spirit.",
    "website": "https://ucla.edu",
    "founded": 1919,
    "country": "United States"
  },
  {
    "id": "michigan",
    "name": "University of Michigan",
    "shortName": "UMich",
    "slug": "university-of-michigan",
    "city": "Ann Arbor",
    "state": "MI",
    "region": "midwest",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 32282,
    "sizeTier": "large",
    "tuition": {
      "inState": 16736,
      "outOfState": 55334,
      "avgNetPrice": 17832
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 55
    },
    "academics": {
      "acceptanceRate": 17.7,
      "sat25": 1350,
      "sat75": 1530,
      "act25": 31,
      "act75": 34,
      "avgGpa": 3.9
    },
    "popularMajors": [
      {
        "name": "Ross Business Administration",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & Engineering",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Mechanical & Aerospace Eng.",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Biomedical Sciences / Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Political Science",
        "category": "social-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "sports",
      "research",
      "career",
      "value"
    ],
    "highlights": [
      "Quintessential American college town",
      "Ross School of Business & top 10 engineering",
      "The Big House: legendary 107k-seat football spirit"
    ],
    "description": "One of the greatest public research universities in the world, combining relentless school spirit with elite academics across 250+ fields.",
    "website": "https://umich.edu",
    "founded": 1817,
    "country": "United States"
  },
  {
    "id": "georgia-tech",
    "name": "Georgia Institute of Technology",
    "shortName": "Georgia Tech",
    "slug": "georgia-tech",
    "city": "Atlanta",
    "state": "GA",
    "region": "south",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 18415,
    "sizeTier": "large",
    "tuition": {
      "inState": 12852,
      "outOfState": 33964,
      "avgNetPrice": 17418
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 73
    },
    "academics": {
      "acceptanceRate": 16,
      "sat25": 1370,
      "sat75": 1530,
      "act25": 31,
      "act75": 35,
      "avgGpa": 3.9
    },
    "popularMajors": [
      {
        "name": "Industrial & Systems Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science (Threads)",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Mechanical Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Biomedical Engineering",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Scheller Business Analytics",
        "category": "business",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "value",
      "research"
    ],
    "highlights": [
      "Top 3 ROI among all US public universities",
      "Innovative \"Threads\" CS curriculum",
      "Massive co-op and Atlanta corporate internship ecosystem"
    ],
    "description": "An urban STEM powerhouse in Midtown Atlanta known for unmatched engineering value, high mid-career starting salaries, and cooperative education.",
    "website": "https://gatech.edu",
    "founded": 1885,
    "country": "United States"
  },
  {
    "id": "carnegie-mellon",
    "name": "Carnegie Mellon University",
    "shortName": "CMU",
    "slug": "carnegie-mellon",
    "city": "Pittsburgh",
    "state": "PA",
    "region": "mid-atlantic",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 7365,
    "sizeTier": "medium",
    "tuition": {
      "inState": 62260,
      "outOfState": 62260,
      "avgNetPrice": 33499
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 58
    },
    "academics": {
      "acceptanceRate": 11,
      "sat25": 1500,
      "sat75": 1570,
      "act25": 34,
      "act75": 36,
      "avgGpa": 3.91
    },
    "popularMajors": [
      {
        "name": "School of Computer Science",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Robotics & AI",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Electrical & Computer Eng.",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Tepper Business Administration",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Drama & Fine Arts",
        "category": "arts",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "career",
      "research"
    ],
    "highlights": [
      "#1 School of Computer Science & Robotics",
      "Unique bridge between high tech and top-tier drama/design",
      "Astronomical software engineering starting salaries"
    ],
    "description": "A global pioneer in computing, artificial intelligence, robotics, and creative arts where technical rigor meets interdisciplinary design.",
    "website": "https://cmu.edu",
    "founded": 1900,
    "country": "United States"
  },
  {
    "id": "princeton",
    "name": "Princeton University",
    "shortName": "Princeton",
    "slug": "princeton",
    "city": "Princeton",
    "state": "NJ",
    "region": "northeast",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 5548,
    "sizeTier": "medium",
    "tuition": {
      "inState": 59710,
      "outOfState": 59710,
      "avgNetPrice": 11140
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 65
    },
    "academics": {
      "acceptanceRate": 4.4,
      "sat25": 1500,
      "sat75": 1580,
      "act25": 34,
      "act75": 36,
      "avgGpa": 3.98
    },
    "popularMajors": [
      {
        "name": "Public & International Affairs",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Economics",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Operations Research & Financial Eng.",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Molecular Biology",
        "category": "pre-med",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "value",
      "career"
    ],
    "highlights": [
      "#1 National University (US News) for over a decade",
      "Senior thesis requirement ensures 1-on-1 faculty research",
      "No loans financial aid package (100% grants)"
    ],
    "description": "A world-leading Ivy League institution with an intense focus on undergraduate teaching, iconic Gothic architecture, and the most generous financial aid in the world.",
    "website": "https://princeton.edu",
    "founded": 1746,
    "country": "United States"
  },
  {
    "id": "ut-austin",
    "name": "University of Texas at Austin",
    "shortName": "UT Austin",
    "slug": "ut-austin",
    "city": "Austin",
    "state": "TX",
    "region": "south",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 41309,
    "sizeTier": "large",
    "tuition": {
      "inState": 11698,
      "outOfState": 41070,
      "avgNetPrice": 17286
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 64
    },
    "academics": {
      "acceptanceRate": 28.7,
      "sat25": 1240,
      "sat75": 1470,
      "act25": 28,
      "act75": 34,
      "avgGpa": 3.84
    },
    "popularMajors": [
      {
        "name": "McCombs School of Business",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Cockrell School of Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Turing Scholars Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Advertising & Public Relations",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Biology / Health Professions",
        "category": "pre-med",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "value",
      "diversity"
    ],
    "highlights": [
      "Epicenter of the Austin Silicon Hills tech boom",
      "McCombs Business & Cockrell Engineering prestige",
      "Longhorn pride & live music capital of the world"
    ],
    "description": "A vibrant flagship university nestled in booming Austin, famous for top business and engineering schools, SEC athletics, and incredible live music culture.",
    "website": "https://utexas.edu",
    "founded": 1883,
    "country": "United States"
  },
  {
    "id": "uiuc",
    "name": "University of Illinois Urbana-Champaign",
    "shortName": "UIUC",
    "slug": "uiuc",
    "city": "Urbana",
    "state": "IL",
    "region": "midwest",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 35120,
    "sizeTier": "large",
    "tuition": {
      "inState": 17572,
      "outOfState": 36068,
      "avgNetPrice": 14553
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 67
    },
    "academics": {
      "acceptanceRate": 44.8,
      "sat25": 1340,
      "sat75": 1530,
      "act25": 30,
      "act75": 34,
      "avgGpa": 3.78
    },
    "popularMajors": [
      {
        "name": "Computer Science (Siebel School)",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Electrical & Civil Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Gies College of Business",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Agricultural & Consumer Economics",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Molecular & Integrative Physiology",
        "category": "pre-med",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "research",
      "career",
      "value"
    ],
    "highlights": [
      "Top 5 Computer Science and Engineering nationwide",
      "Birthplace of the modern web browser (Mosaic) and YouTube founders",
      "Extremely strong alumni recruiting across Chicago and Silicon Valley"
    ],
    "description": "A Midwestern giant renowned for elite engineering, pioneering computing history, and a spirited campus community in a true college-town setting.",
    "website": "https://illinois.edu",
    "founded": 1867,
    "country": "United States"
  },
  {
    "id": "nyu",
    "name": "New York University",
    "shortName": "NYU",
    "slug": "nyu",
    "city": "New York",
    "state": "NY",
    "region": "northeast",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 29700,
    "sizeTier": "large",
    "tuition": {
      "inState": 60438,
      "outOfState": 60438,
      "avgNetPrice": 38640
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 51
    },
    "academics": {
      "acceptanceRate": 12,
      "sat25": 1470,
      "sat75": 1560,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.82
    },
    "popularMajors": [
      {
        "name": "Stern School of Business",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Tisch School of the Arts / Film",
        "category": "arts",
        "rankTier": "top-5"
      },
      {
        "name": "Economics & Media Studies",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science (Courant)",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Global Public Health",
        "category": "pre-med",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "diversity"
    ],
    "highlights": [
      "Wall Street & Broadway at your doorstep in Greenwich Village",
      "Stern School of Business high finance placement",
      "Most international campus in the world"
    ],
    "description": "An open-campus university intertwined with Greenwich Village and Manhattan, offering direct immersion into global finance, media, arts, and tech.",
    "website": "https://nyu.edu",
    "founded": 1831,
    "country": "United States"
  },
  {
    "id": "purdue",
    "name": "Purdue University",
    "shortName": "Purdue",
    "slug": "purdue",
    "city": "West Lafayette",
    "state": "IN",
    "region": "midwest",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 37949,
    "sizeTier": "large",
    "tuition": {
      "inState": 9992,
      "outOfState": 28794,
      "avgNetPrice": 12297
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 65
    },
    "academics": {
      "acceptanceRate": 52.7,
      "sat25": 1210,
      "sat75": 1450,
      "act25": 27,
      "act75": 34,
      "avgGpa": 3.74
    },
    "popularMajors": [
      {
        "name": "Aerospace & Aviation Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Mechanical & Civil Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science & Cyber",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Krannert Daniels Business",
        "category": "business",
        "rankTier": "strong"
      },
      {
        "name": "Pharmacy & Pharmaceutical Sci.",
        "category": "pre-med",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "value",
      "career",
      "sports"
    ],
    "highlights": [
      "Tuition frozen for 13+ consecutive years",
      "\"Cradle of Astronauts\" (Neil Armstrong & 26 others)",
      "Elite Big Ten basketball & engineering prowess"
    ],
    "description": "Renowned for world-class engineering, aviation, and computing, Purdue pairs rigorous STEM programs with an unbeatable 13-year tuition freeze.",
    "website": "https://purdue.edu",
    "founded": 1869,
    "country": "United States"
  },
  {
    "id": "unc-chapel-hill",
    "name": "University of North Carolina at Chapel Hill",
    "shortName": "UNC",
    "slug": "unc-chapel-hill",
    "city": "Chapel Hill",
    "state": "NC",
    "region": "south",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 20029,
    "sizeTier": "large",
    "tuition": {
      "inState": 8998,
      "outOfState": 39338,
      "avgNetPrice": 10614
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 64
    },
    "academics": {
      "acceptanceRate": 16.8,
      "sat25": 1330,
      "sat75": 1500,
      "act25": 29,
      "act75": 34,
      "avgGpa": 3.86
    },
    "popularMajors": [
      {
        "name": "Kenan-Flagler Business",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Public Health & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Journalism & Media",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      },
      {
        "name": "Political Science",
        "category": "social-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "sports",
      "value",
      "research",
      "career"
    ],
    "highlights": [
      "First public university in the US",
      "Carolina Covenant: graduate debt-free for low income",
      "Legendary Tar Heels basketball and Franklin Street culture"
    ],
    "description": "A picture-perfect Southern college town offering an elite Public Ivy education, nationally acclaimed business and public health schools, and deep athletic traditions.",
    "website": "https://unc.edu",
    "founded": 1789,
    "country": "United States"
  },
  {
    "id": "uva",
    "name": "University of Virginia",
    "shortName": "UVA",
    "slug": "uva",
    "city": "Charlottesville",
    "state": "VA",
    "region": "mid-atlantic",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 17296,
    "sizeTier": "large",
    "tuition": {
      "inState": 21381,
      "outOfState": 56837,
      "avgNetPrice": 19469
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 48
    },
    "academics": {
      "acceptanceRate": 18.7,
      "sat25": 1400,
      "sat75": 1540,
      "act25": 32,
      "act75": 35,
      "avgGpa": 3.9
    },
    "popularMajors": [
      {
        "name": "McIntire School of Commerce",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Batten Leadership & Public Policy",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Biomedical & Systems Eng.",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Economics & History",
        "category": "humanities",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "research",
      "value"
    ],
    "highlights": [
      "UNESCO World Heritage Lawn & Rotunda",
      "McIntire Commerce #2 undergrad business",
      "Student-run honor system & tight community"
    ],
    "description": "Founded by Thomas Jefferson, UVA pairs historical splendor with an extraordinary business school, high four-year graduation rate, and rich campus traditions.",
    "website": "https://virginia.edu",
    "founded": 1819,
    "country": "United States"
  },
  {
    "id": "columbia",
    "name": "Columbia University",
    "shortName": "Columbia",
    "slug": "columbia",
    "city": "New York",
    "state": "NY",
    "region": "northeast",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 8832,
    "sizeTier": "medium",
    "tuition": {
      "inState": 65524,
      "outOfState": 65524,
      "avgNetPrice": 22824
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 58
    },
    "academics": {
      "acceptanceRate": 3.9,
      "sat25": 1510,
      "sat75": 1570,
      "act25": 34,
      "act75": 36,
      "avgGpa": 3.97
    },
    "popularMajors": [
      {
        "name": "The Core Curriculum & Humanities",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Economics & Financial Engineering",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science (SEAS)",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Biochemistry & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Political Science & IR",
        "category": "social-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "career",
      "research",
      "diversity"
    ],
    "highlights": [
      "World-renowned Core Curriculum",
      "Morningside Heights campus in NYC",
      "Direct pipeline to Wall Street, publishing, and global diplomacy"
    ],
    "description": "An Ivy League jewel in upper Manhattan combining a foundational great-books Core Curriculum with world-class engineering, finance, and journalism pipelines.",
    "website": "https://columbia.edu",
    "founded": 1754,
    "country": "United States"
  },
  {
    "id": "florida",
    "name": "University of Florida",
    "shortName": "UF",
    "slug": "university-of-florida",
    "city": "Gainesville",
    "state": "FL",
    "region": "south",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 34881,
    "sizeTier": "large",
    "tuition": {
      "inState": 6380,
      "outOfState": 28658,
      "avgNetPrice": 9800
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 85
    },
    "academics": {
      "acceptanceRate": 23.3,
      "sat25": 1300,
      "sat75": 1470,
      "act25": 29,
      "act75": 33,
      "avgGpa": 3.88
    },
    "popularMajors": [
      {
        "name": "Health Science & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Warrington College of Business",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Herbert Wertheim Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Computer & Information Sciences",
        "category": "cs",
        "rankTier": "strong"
      },
      {
        "name": "Agricultural & Life Sciences",
        "category": "natural-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "value",
      "sports",
      "research"
    ],
    "highlights": [
      "Top 5 national public university",
      "Incredible $6,380 in-state tuition",
      "HiPerGator supercomputer & powerhouse SEC athletics"
    ],
    "description": "A top-ranked national public research university in sunny Gainesville offering unmatched affordability, pioneering AI computing, and Gator Nation pride.",
    "website": "https://ufl.edu",
    "founded": 1853,
    "country": "United States"
  },
  {
    "id": "williams",
    "name": "Williams College",
    "shortName": "Williams",
    "slug": "williams-college",
    "city": "Williamstown",
    "state": "MA",
    "region": "northeast",
    "setting": "rural",
    "type": "private",
    "undergradEnrollment": 2171,
    "sizeTier": "small",
    "tuition": {
      "inState": 64540,
      "outOfState": 64540,
      "avgNetPrice": 20965
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 54
    },
    "academics": {
      "acceptanceRate": 8.5,
      "sat25": 1490,
      "sat75": 1560,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.94
    },
    "popularMajors": [
      {
        "name": "Economics & Econometrics",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Mathematics & Statistics",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Art History & Studio Art",
        "category": "arts",
        "rankTier": "top-5"
      },
      {
        "name": "Biology & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "value",
      "career",
      "research"
    ],
    "highlights": [
      "#1 National Liberal Arts College",
      "Oxford-style tutorial system (2 students + 1 professor)",
      "All-grant financial aid including free textbooks"
    ],
    "description": "Nestled in the Berkshire mountains, Williams offers the gold standard in undergraduate liberal arts with intimate Oxford tutorials and massive research grants.",
    "website": "https://williams.edu",
    "founded": 1793,
    "country": "United States"
  },
  {
    "id": "amherst",
    "name": "Amherst College",
    "shortName": "Amherst",
    "slug": "amherst-college",
    "city": "Amherst",
    "state": "MA",
    "region": "northeast",
    "setting": "college-town",
    "type": "private",
    "undergradEnrollment": 1898,
    "sizeTier": "small",
    "tuition": {
      "inState": 66650,
      "outOfState": 66650,
      "avgNetPrice": 21367
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 60
    },
    "academics": {
      "acceptanceRate": 7.3,
      "sat25": 1470,
      "sat75": 1560,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.93
    },
    "popularMajors": [
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "English & Creative Writing",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Mathematics & Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Neuroscience & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Political Science & Law",
        "category": "social-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "diversity",
      "value",
      "research"
    ],
    "highlights": [
      "Open curriculum: no distribution requirements",
      "Member of Five College Consortium",
      "Need-blind for all students including international"
    ],
    "description": "A preeminent liberal arts college with an entirely open curriculum, empowering students to tailor their intellectual journey supported by exceptional faculty.",
    "website": "https://amherst.edu",
    "founded": 1821,
    "country": "United States"
  },
  {
    "id": "northeastern",
    "name": "Northeastern University",
    "shortName": "Northeastern",
    "slug": "northeastern-university",
    "city": "Boston",
    "state": "MA",
    "region": "northeast",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 16302,
    "sizeTier": "large",
    "tuition": {
      "inState": 62412,
      "outOfState": 62412,
      "avgNetPrice": 35500
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 75
    },
    "academics": {
      "acceptanceRate": 5.6,
      "sat25": 1450,
      "sat75": 1540,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.91
    },
    "popularMajors": [
      {
        "name": "Computer Science & Software",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Khoury Cybersecurity",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "D’Amore-McKim Business",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Bioengineering & Health",
        "category": "pre-med",
        "rankTier": "strong"
      },
      {
        "name": "Mechanical & Civil Engineering",
        "category": "engineering",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "diversity"
    ],
    "highlights": [
      "#1 Co-op & Internship program in the US",
      "Students graduate with 12-18 months of full-time paid work",
      "Urban Boston campus with global mobility"
    ],
    "description": "The world leader in experiential cooperative education, pairing classroom study with full-time professional employment across 3,000 global partners.",
    "website": "https://northeastern.edu",
    "founded": 1898,
    "country": "United States"
  },
  {
    "id": "georgetown",
    "name": "Georgetown University",
    "shortName": "Georgetown",
    "slug": "georgetown-university",
    "city": "Washington",
    "state": "DC",
    "region": "mid-atlantic",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 7900,
    "sizeTier": "medium",
    "tuition": {
      "inState": 62052,
      "outOfState": 62052,
      "avgNetPrice": 31200
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 45
    },
    "academics": {
      "acceptanceRate": 12.2,
      "sat25": 1410,
      "sat75": 1540,
      "act25": 32,
      "act75": 35,
      "avgGpa": 3.9
    },
    "popularMajors": [
      {
        "name": "Walsh International Affairs",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "McDonough School of Business",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Government & Political Science",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Human Science & Pre-Med",
        "category": "pre-med",
        "rankTier": "strong"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "diversity"
    ],
    "highlights": [
      "#1 School of Foreign Service in the world",
      "Invaluable DC internship access to Capitol Hill & embassies",
      "Jesuit philosophy of \"cura personalis\" (care for the whole person)"
    ],
    "description": "Overlooking the Potomac in Washington, D.C., Georgetown is the premier American hub for international relations, politics, business, and public policy.",
    "website": "https://georgetown.edu",
    "founded": 1789,
    "country": "United States"
  },
  {
    "id": "johns-hopkins",
    "name": "Johns Hopkins University",
    "shortName": "JHU",
    "slug": "johns-hopkins",
    "city": "Baltimore",
    "state": "MD",
    "region": "mid-atlantic",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 6132,
    "sizeTier": "medium",
    "tuition": {
      "inState": 62840,
      "outOfState": 62840,
      "avgNetPrice": 24000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 65
    },
    "academics": {
      "acceptanceRate": 6.2,
      "sat25": 1510,
      "sat75": 1570,
      "act25": 34,
      "act75": 36,
      "avgGpa": 3.95
    },
    "popularMajors": [
      {
        "name": "Biomedical Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Public Health & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Neuroscience & Cellular Bio",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "International Studies",
        "category": "social-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "career",
      "value"
    ],
    "highlights": [
      "#1 Biomedical Engineering & Pre-Med destination",
      "#1 US research expenditure ($3+ billion annually)",
      "$1.8 billion Bloomberg gift enables loan-free packages"
    ],
    "description": "America’s first research university and undisputed leader in medicine, public health, and biomedical engineering, driven by massive federal and private research funding.",
    "website": "https://jhu.edu",
    "founded": 1876,
    "country": "United States"
  },
  {
    "id": "uw-seattle",
    "name": "University of Washington",
    "shortName": "UW Seattle",
    "slug": "university-of-washington",
    "city": "Seattle",
    "state": "WA",
    "region": "west",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 36298,
    "sizeTier": "large",
    "tuition": {
      "inState": 12242,
      "outOfState": 40740,
      "avgNetPrice": 15100
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 58
    },
    "academics": {
      "acceptanceRate": 48,
      "sat25": 1220,
      "sat75": 1470,
      "act25": 28,
      "act75": 34,
      "avgGpa": 3.8
    },
    "popularMajors": [
      {
        "name": "Paul G. Allen School of CS",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Biochemistry & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Foster School of Business",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Bioengineering & Nursing",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Environmental Science",
        "category": "natural-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "research",
      "career",
      "value"
    ],
    "highlights": [
      "Paul G. Allen School of Computer Science & Engineering",
      "Massive federal research funding with UW Medicine",
      "Direct hiring pipelines into Amazon, Microsoft, and Google"
    ],
    "description": "Surrounded by the Pacific Northwest’s tech and biomedical titans, UW combines spectacular cherry blossoms and mountain views with top-tier STEM and medical research.",
    "website": "https://washington.edu",
    "founded": 1861,
    "country": "United States"
  },
  {
    "id": "texas-am",
    "name": "Texas A&M University",
    "shortName": "Texas A&M",
    "slug": "texas-am",
    "city": "College Station",
    "state": "TX",
    "region": "south",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 57512,
    "sizeTier": "large",
    "tuition": {
      "inState": 13239,
      "outOfState": 40139,
      "avgNetPrice": 19900
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 70
    },
    "academics": {
      "acceptanceRate": 63.3,
      "sat25": 1160,
      "sat75": 1390,
      "act25": 25,
      "act75": 31,
      "avgGpa": 3.7
    },
    "popularMajors": [
      {
        "name": "Petroleum & Mechanical Eng.",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Mays Business School",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      },
      {
        "name": "Veterinary / Animal Science",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Biomedical Sciences",
        "category": "pre-med",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "value"
    ],
    "highlights": [
      "Aggie Ring network: legendary alumni loyalty",
      "One of the largest student bodies and engineering colleges in the US",
      "Fierce SEC traditions and Midnight Yell"
    ],
    "description": "A colossal institution with fierce traditions, unmatched alumni loyalty, top engineering and agricultural credentials, and an extraordinary sense of camaraderie.",
    "website": "https://tamu.edu",
    "founded": 1876,
    "country": "United States"
  },
  {
    "id": "vanderbilt",
    "name": "Vanderbilt University",
    "shortName": "Vanderbilt",
    "slug": "vanderbilt",
    "city": "Nashville",
    "state": "TN",
    "region": "south",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 7151,
    "sizeTier": "medium",
    "tuition": {
      "inState": 63946,
      "outOfState": 63946,
      "avgNetPrice": 25000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 65
    },
    "academics": {
      "acceptanceRate": 5.6,
      "sat25": 1490,
      "sat75": 1570,
      "act25": 34,
      "act75": 36,
      "avgGpa": 3.92
    },
    "popularMajors": [
      {
        "name": "Peabody Education & Human Org.",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Economics & Financial Markets",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Biomedical Engineering & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Music Performance (Blair)",
        "category": "arts",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "sports",
      "career",
      "value",
      "diversity"
    ],
    "highlights": [
      "Opportunity Vanderbilt: 100% need met without loans",
      "Happiest students in the nation ranking",
      "Set in vibrant Music City (Nashville)"
    ],
    "description": "An elite Southern university combining rigorous academics, stellar pre-med and education schools, SEC sports, and vibrant Nashville culture.",
    "website": "https://vanderbilt.edu",
    "founded": 1873,
    "country": "United States"
  },
  {
    "id": "rice",
    "name": "Rice University",
    "shortName": "Rice",
    "slug": "rice-university",
    "city": "Houston",
    "state": "TX",
    "region": "south",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 4494,
    "sizeTier": "small",
    "tuition": {
      "inState": 57210,
      "outOfState": 57210,
      "avgNetPrice": 19200
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 68
    },
    "academics": {
      "acceptanceRate": 7.7,
      "sat25": 1500,
      "sat75": 1560,
      "act25": 34,
      "act75": 36,
      "avgGpa": 3.94
    },
    "popularMajors": [
      {
        "name": "Bioengineering & Materials Science",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Economics & Sport Management",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Biochemistry & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Architecture",
        "category": "arts",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "research",
      "value",
      "career"
    ],
    "highlights": [
      "6:1 student-to-faculty ratio",
      "The Rice Investment: full tuition covered for families under $140k",
      "Directly adjacent to Texas Medical Center (largest in world)"
    ],
    "description": "Often called the \"Ivy of the South,\" Rice features intimate residential colleges, exceptional STEM and architecture programs, and generous financial aid.",
    "website": "https://rice.edu",
    "founded": 1912,
    "country": "United States"
  },
  {
    "id": "northwestern",
    "name": "Northwestern University",
    "shortName": "Northwestern",
    "slug": "northwestern",
    "city": "Evanston",
    "state": "IL",
    "region": "midwest",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 8816,
    "sizeTier": "medium",
    "tuition": {
      "inState": 64887,
      "outOfState": 64887,
      "avgNetPrice": 26000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 61
    },
    "academics": {
      "acceptanceRate": 7,
      "sat25": 1490,
      "sat75": 1560,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.92
    },
    "popularMajors": [
      {
        "name": "Medill Journalism & Media",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Kellogg Certificate in Financial Econ",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Theatre & Communication",
        "category": "arts",
        "rankTier": "top-5"
      },
      {
        "name": "Biomedical Engineering & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "research",
      "diversity"
    ],
    "highlights": [
      "Medill #1 journalism school in the world",
      "Scenic Lake Michigan beach on campus, 30 min from Chicago",
      "Big Ten sports with elite private university academics"
    ],
    "description": "Situated on the shores of Lake Michigan just north of Chicago, Northwestern excels in journalism, theater, engineering, and economics with Big Ten athletics.",
    "website": "https://northwestern.edu",
    "founded": 1851,
    "country": "United States"
  },
  {
    "id": "caltech",
    "name": "California Institute of Technology",
    "shortName": "Caltech",
    "slug": "caltech",
    "city": "Pasadena",
    "state": "CA",
    "region": "west",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 987,
    "sizeTier": "small",
    "tuition": {
      "inState": 63255,
      "outOfState": 63255,
      "avgNetPrice": 24700
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 55
    },
    "academics": {
      "acceptanceRate": 3.1,
      "sat25": 1530,
      "sat75": 1580,
      "act25": 35,
      "act75": 36,
      "avgGpa": 4
    },
    "popularMajors": [
      {
        "name": "Physics & Astrophysics",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Mechanical & Aerospace Eng.",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Bioengineering",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Chemistry",
        "category": "natural-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "research",
      "career",
      "value"
    ],
    "highlights": [
      "Highest concentration of Nobel Laureates per capita",
      "Manages NASA’s Jet Propulsion Laboratory (JPL)",
      "3:1 student-to-faculty ratio with 100% research participation"
    ],
    "description": "An elite, small scientific community in Pasadena dedicated to fundamental research in pure science and engineering with unparalleled access to NASA JPL.",
    "website": "https://caltech.edu",
    "founded": 1891,
    "country": "United States"
  },
  {
    "id": "duke",
    "name": "Duke University",
    "shortName": "Duke",
    "slug": "duke-university",
    "city": "Durham",
    "state": "NC",
    "region": "south",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 6542,
    "sizeTier": "medium",
    "tuition": {
      "inState": 65268,
      "outOfState": 65268,
      "avgNetPrice": 23600
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 52
    },
    "academics": {
      "acceptanceRate": 5.9,
      "sat25": 1500,
      "sat75": 1570,
      "act25": 34,
      "act75": 36,
      "avgGpa": 3.94
    },
    "popularMajors": [
      {
        "name": "Biomedical Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Biology & Pre-Med Track",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Public Policy Studies (Sanford)",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Economics & Finance",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "sports",
      "research",
      "career"
    ],
    "highlights": [
      "Cameron Crazies basketball mania in Cameron Indoor",
      "Top 5 pre-med & medical research facilities",
      "Neo-Gothic chapel and 8,000-acre Duke Forest"
    ],
    "description": "Combining Gothic architecture, world-class medical and engineering programs, and fanatical Cameron Crazies basketball spirit in the Research Triangle.",
    "website": "https://duke.edu",
    "founded": 1838,
    "country": "United States"
  },
  {
    "id": "ohio-state",
    "name": "Ohio State University",
    "shortName": "Ohio State",
    "slug": "ohio-state",
    "city": "Columbus",
    "state": "OH",
    "region": "midwest",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 46820,
    "sizeTier": "large",
    "tuition": {
      "inState": 12485,
      "outOfState": 36722,
      "avgNetPrice": 18880
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 76
    },
    "academics": {
      "acceptanceRate": 52.2,
      "sat25": 1230,
      "sat75": 1430,
      "act25": 26,
      "act75": 32,
      "avgGpa": 3.76
    },
    "popularMajors": [
      {
        "name": "Fisher College of Business",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Engineering Disciplines",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Pre-Med & Health Sciences",
        "category": "pre-med",
        "rankTier": "strong"
      },
      {
        "name": "Computer Science & Engineering",
        "category": "cs",
        "rankTier": "strong"
      },
      {
        "name": "Communications & Journalism",
        "category": "social-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "sports",
      "career",
      "value"
    ],
    "highlights": [
      "One of the largest and most connected alumni networks",
      "Fisher College of Business excellence",
      "Legendary Ohio Stadium \"Shoe\" and Buckeye pride"
    ],
    "description": "A massive Midwestern flagship institution located in bustling Columbus, offering hundreds of majors, immense research, and storied Big Ten athletics.",
    "website": "https://osu.edu",
    "founded": 1870,
    "country": "United States"
  },
  {
    "id": "swarthmore",
    "name": "Swarthmore College",
    "shortName": "Swarthmore",
    "slug": "swarthmore-college",
    "city": "Swarthmore",
    "state": "PA",
    "region": "mid-atlantic",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 1689,
    "sizeTier": "small",
    "tuition": {
      "inState": 62412,
      "outOfState": 62412,
      "avgNetPrice": 20100
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 57
    },
    "academics": {
      "acceptanceRate": 6.9,
      "sat25": 1460,
      "sat75": 1560,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.93
    },
    "popularMajors": [
      {
        "name": "Honors Program in Humanities & Sci",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Engineering (ABET accredited LAC)",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Biology & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "research",
      "diversity",
      "value"
    ],
    "highlights": [
      "Legendary Honors Program modeled on Oxford exams",
      "One of very few liberal arts colleges with ABET engineering",
      "Entire campus is an accredited 425-acre arboretum"
    ],
    "description": "An intellectually intense Quaker-founded liberal arts college near Philadelphia known for rigorous debate, rare LAC engineering, and botanical beauty.",
    "website": "https://swarthmore.edu",
    "founded": 1864,
    "country": "United States"
  },
  {
    "id": "pomona",
    "name": "Pomona College",
    "shortName": "Pomona",
    "slug": "pomona-college",
    "city": "Claremont",
    "state": "CA",
    "region": "west",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 1747,
    "sizeTier": "small",
    "tuition": {
      "inState": 61906,
      "outOfState": 61906,
      "avgNetPrice": 19800
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 58
    },
    "academics": {
      "acceptanceRate": 7,
      "sat25": 1470,
      "sat75": 1560,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.95
    },
    "popularMajors": [
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & AI",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Molecular Biology & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Math & Statistics",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Media Studies & Art",
        "category": "arts",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "diversity",
      "value",
      "career",
      "research"
    ],
    "highlights": [
      "Founding member of the Claremont Colleges (7Cs consortium)",
      "Access to 2,000+ courses across contiguous campuses",
      "Sunny Southern California climate and ski-to-beach proximity"
    ],
    "description": "The premier West Coast liberal arts college, blending the personal intimacy of a small college with the collective resources of the 7-institution Claremont Consortium.",
    "website": "https://pomona.edu",
    "founded": 1887,
    "country": "United States"
  },
  {
    "id": "maryland",
    "name": "University of Maryland, College Park",
    "shortName": "UMD",
    "slug": "university-of-maryland",
    "city": "College Park",
    "state": "MD",
    "region": "mid-atlantic",
    "setting": "suburban",
    "type": "public",
    "undergradEnrollment": 30875,
    "sizeTier": "large",
    "tuition": {
      "inState": 11505,
      "outOfState": 40306,
      "avgNetPrice": 16200
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 65
    },
    "academics": {
      "acceptanceRate": 44.6,
      "sat25": 1370,
      "sat75": 1530,
      "act25": 31,
      "act75": 34,
      "avgGpa": 3.84
    },
    "popularMajors": [
      {
        "name": "Computer Science & Quantum",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Clark School of Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Smith School of Business",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Criminology & Criminal Justice",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Biological Sciences / Pre-Med",
        "category": "pre-med",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "research",
      "value"
    ],
    "highlights": [
      "Top 10 Computer Science program with Iribe Center",
      "Unrivaled federal agency access (NASA Goddard, NSA, NIH)",
      "Metro connection straight into Washington D.C."
    ],
    "description": "A major public research university right outside Washington, D.C., with top computer science, aerospace engineering, and federal cybersecurity connections.",
    "website": "https://umd.edu",
    "founded": 1856,
    "country": "United States"
  },
  {
    "id": "nc-state",
    "name": "North Carolina State University",
    "shortName": "NC State",
    "slug": "nc-state",
    "city": "Raleigh",
    "state": "NC",
    "region": "south",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 26823,
    "sizeTier": "large",
    "tuition": {
      "inState": 9101,
      "outOfState": 31976,
      "avgNetPrice": 14700
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 68
    },
    "academics": {
      "acceptanceRate": 47.2,
      "sat25": 1280,
      "sat75": 1440,
      "act25": 27,
      "act75": 32,
      "avgGpa": 3.82
    },
    "popularMajors": [
      {
        "name": "College of Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      },
      {
        "name": "Veterinary / Animal Science",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Poole College of Management",
        "category": "business",
        "rankTier": "strong"
      },
      {
        "name": "Graphic & Industrial Design",
        "category": "arts",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "value",
      "career",
      "research"
    ],
    "highlights": [
      "Centennial Campus: corporate co-location research hub",
      "Heart of the thriving Research Triangle Park (RTP)",
      "Top tier engineering ROI and low in-state cost"
    ],
    "description": "A STEM powerhouse in booming Raleigh, NC, known for top engineering, veterinary medicine, design, and direct industry co-development on its Centennial Campus.",
    "website": "https://ncsu.edu",
    "founded": 1887,
    "country": "United States"
  },
  {
    "id": "usc",
    "name": "University of Southern California",
    "shortName": "USC",
    "slug": "usc",
    "city": "Los Angeles",
    "state": "CA",
    "region": "west",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 20790,
    "sizeTier": "large",
    "tuition": {
      "inState": 66640,
      "outOfState": 66640,
      "avgNetPrice": 36800
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 66
    },
    "academics": {
      "acceptanceRate": 9.9,
      "sat25": 1440,
      "sat75": 1540,
      "act25": 32,
      "act75": 35,
      "avgGpa": 3.88
    },
    "popularMajors": [
      {
        "name": "Cinematic Arts / Film & TV",
        "category": "arts",
        "rankTier": "top-5"
      },
      {
        "name": "Marshall School of Business",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Viterbi School of Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Game Design & Interactive Media",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Annenberg Communication & Journalism",
        "category": "social-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "diversity"
    ],
    "highlights": [
      "Trojan Family alumni network: legendary career loyalty",
      "#1 School of Cinematic Arts in the world",
      "Vibrant LA location and storied athletic heritage"
    ],
    "description": "A high-energy private university in central Los Angeles celebrated for cinema, business, game design, engineering, and the fierce devotion of the Trojan network.",
    "website": "https://usc.edu",
    "founded": 1880,
    "country": "United States"
  },
  {
    "id": "wisconsin",
    "name": "University of Wisconsin–Madison",
    "shortName": "UW Madison",
    "slug": "uw-madison",
    "city": "Madison",
    "state": "WI",
    "region": "midwest",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 35500,
    "sizeTier": "large",
    "tuition": {
      "inState": 10796,
      "outOfState": 39427,
      "avgNetPrice": 16100
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 56
    },
    "academics": {
      "acceptanceRate": 49.1,
      "sat25": 1300,
      "sat75": 1480,
      "act25": 28,
      "act75": 33,
      "avgGpa": 3.86
    },
    "popularMajors": [
      {
        "name": "Computer Sciences & Data",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "College of Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Wisconsin School of Business",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Biology & Pre-Med Genetics",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Economics & Political Science",
        "category": "social-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "sports",
      "value",
      "career"
    ],
    "highlights": [
      "Set on an isthmus between two picturesque lakes",
      "Birthplace of embryonic stem cell research",
      "Unbeatable Badger school spirit and terrace sunsets"
    ],
    "description": "A world-class research university in one of America’s finest college towns, balancing major scientific discoveries with iconic lakefront student life and Big Ten energy.",
    "website": "https://wisc.edu",
    "founded": 1848,
    "country": "United States"
  },
  {
    "id": "boston-university",
    "name": "Boston University",
    "shortName": "BU",
    "slug": "boston-university",
    "city": "Boston",
    "state": "MA",
    "region": "northeast",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 17700,
    "sizeTier": "large",
    "tuition": {
      "inState": 63798,
      "outOfState": 63798,
      "avgNetPrice": 33700
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 52
    },
    "academics": {
      "acceptanceRate": 10.7,
      "sat25": 1410,
      "sat75": 1510,
      "act25": 32,
      "act75": 34,
      "avgGpa": 3.81
    },
    "popularMajors": [
      {
        "name": "Questrom School of Business",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Biomedical Engineering & Health",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "College of Communication",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Center for Computing & Data Sciences",
        "category": "cs",
        "rankTier": "strong"
      },
      {
        "name": "Pre-Med Biology & Chemistry",
        "category": "pre-med",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "diversity"
    ],
    "highlights": [
      "Iconic \"Jenga building\" Center for Computing & Data Science",
      "Situated right along Commonwealth Avenue in heart of Boston",
      "Top study-abroad program participation"
    ],
    "description": "A global research university sprawling through Boston alongside the Charles River, offering world-class programs in data science, business, communications, and health.",
    "website": "https://bu.edu",
    "founded": 1839,
    "country": "United States"
  },
  {
    "id": "emory",
    "name": "Emory University",
    "shortName": "Emory",
    "slug": "emory-university",
    "city": "Atlanta",
    "state": "GA",
    "region": "south",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 7130,
    "sizeTier": "medium",
    "tuition": {
      "inState": 59920,
      "outOfState": 59920,
      "avgNetPrice": 26500
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 58
    },
    "academics": {
      "acceptanceRate": 11.4,
      "sat25": 1450,
      "sat75": 1530,
      "act25": 32,
      "act75": 34,
      "avgGpa": 3.9
    },
    "popularMajors": [
      {
        "name": "Goizueta Business School",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Biology & Neuroscience (Pre-Med)",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Nursing & Healthcare",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Quantitative Sciences (QTM)",
        "category": "cs",
        "rankTier": "strong"
      },
      {
        "name": "Creative Writing & English",
        "category": "humanities",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "career",
      "diversity",
      "value"
    ],
    "highlights": [
      "Directly partners with Centers for Disease Control (CDC)",
      "Goizueta Business high Wall Street and consulting placement",
      "Beautiful Italian marble architecture and leafy campus"
    ],
    "description": "An elite private university in suburban Atlanta celebrated for stellar pre-med preparation, healthcare partnerships with the CDC, and the Goizueta Business School.",
    "website": "https://emory.edu",
    "founded": 1836,
    "country": "United States"
  },
  {
    "id": "arizona-state",
    "name": "Arizona State University",
    "shortName": "ASU",
    "slug": "arizona-state",
    "city": "Tempe",
    "state": "AZ",
    "region": "west",
    "setting": "suburban",
    "type": "public",
    "undergradEnrollment": 65490,
    "sizeTier": "large",
    "tuition": {
      "inState": 11308,
      "outOfState": 29438,
      "avgNetPrice": 14800
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 88
    },
    "academics": {
      "acceptanceRate": 89.8,
      "sat25": 1120,
      "sat75": 1360,
      "act25": 22,
      "act75": 29,
      "avgGpa": 3.54
    },
    "popularMajors": [
      {
        "name": "Fulton Schools of Engineering",
        "category": "engineering",
        "rankTier": "strong"
      },
      {
        "name": "W. P. Carey School of Business",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Walter Cronkite Journalism",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & Software",
        "category": "cs",
        "rankTier": "strong"
      },
      {
        "name": "Sustainability & Earth Future",
        "category": "natural-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "value",
      "career",
      "diversity"
    ],
    "highlights": [
      "#1 in Innovation ahead of MIT/Stanford for 9 straight years",
      "One of the most accessible and transfer-friendly universities",
      "Barrett, The Honors College offers an elite LAC experience inside a mega-university"
    ],
    "description": "A vanguard of higher education innovation in metropolitan Phoenix, offering cutting-edge sustainability programs, expansive engineering, and Barrett Honors College.",
    "website": "https://asu.edu",
    "founded": 1885,
    "country": "United States"
  },
  {
    "id": "minnesota",
    "name": "University of Minnesota Twin Cities",
    "shortName": "UMN",
    "slug": "university-of-minnesota",
    "city": "Minneapolis",
    "state": "MN",
    "region": "midwest",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 38700,
    "sizeTier": "large",
    "tuition": {
      "inState": 15368,
      "outOfState": 35348,
      "avgNetPrice": 17200
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 70
    },
    "academics": {
      "acceptanceRate": 75,
      "sat25": 1260,
      "sat75": 1470,
      "act25": 26,
      "act75": 32,
      "avgGpa": 3.7
    },
    "popularMajors": [
      {
        "name": "Chemical Engineering & Materials",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Carlson School of Management",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      },
      {
        "name": "Biological Sciences & Pre-Med",
        "category": "pre-med",
        "rankTier": "strong"
      },
      {
        "name": "Psychology",
        "category": "social-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "value",
      "career",
      "research"
    ],
    "highlights": [
      "Twin Cities metro offers 16 Fortune 500 headquarters",
      "Top 5 Chemical Engineering department in the world",
      "Invention hub for the pacemaker and flight recorder"
    ],
    "description": "A major Midwestern research titan spanned across the Mississippi River in Minneapolis-St. Paul, offering direct ties to 16 Fortune 500 corporations.",
    "website": "https://umn.edu",
    "founded": 1851,
    "country": "United States"
  },
  {
    "id": "case-western",
    "name": "Case Western Reserve University",
    "shortName": "CWRU",
    "slug": "case-western",
    "city": "Cleveland",
    "state": "OH",
    "region": "midwest",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 5792,
    "sizeTier": "medium",
    "tuition": {
      "inState": 62234,
      "outOfState": 62234,
      "avgNetPrice": 36000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 80
    },
    "academics": {
      "acceptanceRate": 27,
      "sat25": 1420,
      "sat75": 1530,
      "act25": 32,
      "act75": 35,
      "avgGpa": 3.86
    },
    "popularMajors": [
      {
        "name": "Biomedical Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Pre-Med & Pre-Health Tracks",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Nursing (Frances Payne Bolton)",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Computer & Data Science",
        "category": "cs",
        "rankTier": "strong"
      },
      {
        "name": "Mechanical & Materials Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "career",
      "value"
    ],
    "highlights": [
      "Adjacent to the world-renowned Cleveland Clinic",
      "Exceptional clinical shadowing hours for undergraduates",
      "Sears think[box] 7-story public innovation and prototyping center"
    ],
    "description": "An elite research institution in Cleveland’s cultural district, revered as a pre-med and biomedical powerhouse with unprecedented hospital clinical access.",
    "website": "https://case.edu",
    "founded": 1826,
    "country": "United States"
  },
  {
    "id": "colorado-boulder",
    "name": "University of Colorado Boulder",
    "shortName": "CU Boulder",
    "slug": "cu-boulder",
    "city": "Boulder",
    "state": "CO",
    "region": "west",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 30800,
    "sizeTier": "large",
    "tuition": {
      "inState": 13106,
      "outOfState": 40356,
      "avgNetPrice": 21900
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 62
    },
    "academics": {
      "acceptanceRate": 79.7,
      "sat25": 1180,
      "sat75": 1380,
      "act25": 25,
      "act75": 31,
      "avgGpa": 3.68
    },
    "popularMajors": [
      {
        "name": "Aerospace Engineering & Space Sci.",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Environmental & Earth Sciences",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Leeds School of Business",
        "category": "business",
        "rankTier": "strong"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      },
      {
        "name": "Physics & Quantum Mechanics",
        "category": "natural-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "sports",
      "career"
    ],
    "highlights": [
      "#1 public university recipient of NASA research funding",
      "Unrivaled Rocky Mountain scenery and outdoor recreation",
      "Thriving Boulder technology and venture startup ecosystem"
    ],
    "description": "Framed by the iconic Flatiron mountains, CU Boulder is a world capital for aerospace engineering, climate sciences, and outdoor mountain culture.",
    "website": "https://colorado.edu",
    "founded": 1876,
    "country": "United States"
  },
  {
    "id": "notre-dame",
    "name": "University of Notre Dame",
    "shortName": "Notre Dame",
    "slug": "notre-dame",
    "city": "Notre Dame",
    "state": "IN",
    "region": "midwest",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 8973,
    "sizeTier": "medium",
    "tuition": {
      "inState": 62693,
      "outOfState": 62693,
      "avgNetPrice": 28000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 68
    },
    "academics": {
      "acceptanceRate": 12,
      "sat25": 1450,
      "sat75": 1550,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.92
    },
    "popularMajors": [
      {
        "name": "Mendoza College of Business (Finance)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Pre-Professional Studies / Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Mechanical & Civil Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Political Science & Philosophy",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & AI",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "sports",
      "career",
      "value"
    ],
    "highlights": [
      "The Golden Dome & historic Fighting Irish football tradition",
      "Mendoza College of Business ethical leadership focus",
      "Fiercely tight residential community and alumni brotherhood"
    ],
    "description": "A prestigious Catholic university renowned for undergraduate loyalty, Mendoza business excellence, moral philosophy, and iconic Fighting Irish tradition.",
    "website": "https://nd.edu",
    "founded": 1842,
    "country": "United States"
  },
  {
    "id": "bowdoin",
    "name": "Bowdoin College",
    "shortName": "Bowdoin",
    "slug": "bowdoin-college",
    "city": "Brunswick",
    "state": "ME",
    "region": "northeast",
    "setting": "college-town",
    "type": "private",
    "undergradEnrollment": 1915,
    "sizeTier": "small",
    "tuition": {
      "inState": 64300,
      "outOfState": 64300,
      "avgNetPrice": 23200
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 53
    },
    "academics": {
      "acceptanceRate": 7.7,
      "sat25": 1440,
      "sat75": 1540,
      "act25": 32,
      "act75": 35,
      "avgGpa": 3.92
    },
    "popularMajors": [
      {
        "name": "Government & Legal Studies",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Marine & Coastal Biology",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Environmental Studies",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Neuroscience & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "value",
      "career",
      "research"
    ],
    "highlights": [
      "First college in US to go test-optional (since 1969)",
      "Consistently ranked #1 for best college food in America",
      "The \"Common Good\" philosophy and coastal research station"
    ],
    "description": "A historic Maine coastal college emphasizing service for the Common Good, test-optional accessibility, stellar marine research, and award-winning dining.",
    "website": "https://bowdoin.edu",
    "founded": 1794,
    "country": "United States"
  },
  {
    "id": "carleton",
    "name": "Carleton College",
    "shortName": "Carleton",
    "slug": "carleton-college",
    "city": "Northfield",
    "state": "MN",
    "region": "midwest",
    "setting": "college-town",
    "type": "private",
    "undergradEnrollment": 2045,
    "sizeTier": "small",
    "tuition": {
      "inState": 65457,
      "outOfState": 65457,
      "avgNetPrice": 28000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 59
    },
    "academics": {
      "acceptanceRate": 16.6,
      "sat25": 1430,
      "sat75": 1540,
      "act25": 32,
      "act75": 35,
      "avgGpa": 3.91
    },
    "popularMajors": [
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Biology & Biochemistry",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Geology & Earth Sciences",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Economics & Statistics",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "History & International Relations",
        "category": "humanities",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "value"
    ],
    "highlights": [
      "Produces more future PhDs per capita than almost any college",
      "Quirky, collaborative, unpretentious intellectual culture",
      "880-acre Cowling Arboretum adjoining campus"
    ],
    "description": "A high-spirited Midwestern liberal arts haven in Northfield, Minnesota, famed for sending disproportionate numbers of graduates to earn doctoral degrees.",
    "website": "https://carleton.edu",
    "founded": 1866,
    "country": "United States"
  },
  {
    "id": "yale",
    "name": "Yale University",
    "shortName": "Yale",
    "slug": "yale",
    "city": "New Haven",
    "state": "CT",
    "region": "northeast",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 6590,
    "sizeTier": "medium",
    "tuition": {
      "inState": 64700,
      "outOfState": 64700,
      "avgNetPrice": 18700
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 64
    },
    "academics": {
      "acceptanceRate": 4.4,
      "sat25": 1500,
      "sat75": 1580,
      "act25": 34,
      "act75": 36,
      "avgGpa": 3.97
    },
    "popularMajors": [
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Political Science & Global Affairs",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "History & Humanities",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Molecular Biophysics & Biochemistry",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "research",
      "diversity",
      "value"
    ],
    "highlights": [
      "World-renowned residential college system",
      "Undergraduate-focused Ivy League education",
      "Need-blind admissions with zero parental contribution for families under $75k"
    ],
    "description": "An elite Ivy League institution in New Haven, Connecticut, celebrated for undergraduate teaching, unmatched debate and political networks, and historic collegiate architecture.",
    "website": "https://yale.edu",
    "founded": 1701,
    "country": "United States"
  },
  {
    "id": "upenn",
    "name": "University of Pennsylvania",
    "shortName": "Penn",
    "slug": "upenn",
    "city": "Philadelphia",
    "state": "PA",
    "region": "mid-atlantic",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 10400,
    "sizeTier": "medium",
    "tuition": {
      "inState": 66104,
      "outOfState": 66104,
      "avgNetPrice": 24100
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 53
    },
    "academics": {
      "acceptanceRate": 5.8,
      "sat25": 1510,
      "sat75": 1570,
      "act25": 34,
      "act75": 36,
      "avgGpa": 3.95
    },
    "popularMajors": [
      {
        "name": "Finance (Wharton)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Nursing & Healthcare",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & Bioengineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Philosophy, Politics & Economics (PPE)",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Management & Technology",
        "category": "business",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "career",
      "research",
      "value"
    ],
    "highlights": [
      "Home to the world-famous Wharton School of Business",
      "One Health campus linking medicine, veterinary, and undergraduate schools",
      "High starting median salary across all Ivy League peers"
    ],
    "description": "Founded by Benjamin Franklin, Penn seamlessly integrates pre-professional mastery with liberal arts in West Philadelphia, anchoring students directly to Wall Street, healthcare, and tech.",
    "website": "https://upenn.edu",
    "founded": 1740,
    "country": "United States"
  },
  {
    "id": "brown",
    "name": "Brown University",
    "shortName": "Brown",
    "slug": "brown",
    "city": "Providence",
    "state": "RI",
    "region": "northeast",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 7220,
    "sizeTier": "medium",
    "tuition": {
      "inState": 65656,
      "outOfState": 65656,
      "avgNetPrice": 26700
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 50
    },
    "academics": {
      "acceptanceRate": 5.1,
      "sat25": 1500,
      "sat75": 1570,
      "act25": 34,
      "act75": 36,
      "avgGpa": 3.94
    },
    "popularMajors": [
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Applied Mathematics",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "International and Public Affairs",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Biology & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Literary Arts & Writing",
        "category": "humanities",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "diversity",
      "research",
      "career",
      "value"
    ],
    "highlights": [
      "Legendary Open Curriculum with no core requirements",
      "Collaborative, low-stress intellectual culture without GPA curve",
      "Program in Liberal Medical Education (PLME) direct med school link"
    ],
    "description": "An Ivy League university on historic College Hill in Providence, renowned for empowering students as architects of their own education through its flexible Open Curriculum.",
    "website": "https://brown.edu",
    "founded": 1764,
    "country": "United States"
  },
  {
    "id": "dartmouth",
    "name": "Dartmouth College",
    "shortName": "Dartmouth",
    "slug": "dartmouth",
    "city": "Hanover",
    "state": "NH",
    "region": "northeast",
    "setting": "rural",
    "type": "private",
    "undergradEnrollment": 4450,
    "sizeTier": "small",
    "tuition": {
      "inState": 63684,
      "outOfState": 63684,
      "avgNetPrice": 24500
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 59
    },
    "academics": {
      "acceptanceRate": 6.2,
      "sat25": 1490,
      "sat75": 1570,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.93
    },
    "popularMajors": [
      {
        "name": "Economics & Quantitative Social Science",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Engineering Sciences (Thayer)",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Government & Public Policy",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Environmental Studies",
        "category": "natural-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "career",
      "research",
      "value"
    ],
    "highlights": [
      "Year-round \"D-Plan\" quarter calendar for flexible internships",
      "Unrivaled alumni loyalty and Wall Street / Consulting pipeline",
      "SAT/ACT scores formally required for admissions"
    ],
    "description": "A close-knit Ivy League institution nestled in the scenic Upper Valley of New Hampshire, pairing world-class undergraduate teaching with passionate outdoor culture and powerhouse alumni networks.",
    "website": "https://dartmouth.edu",
    "founded": 1769,
    "country": "United States"
  },
  {
    "id": "cornell",
    "name": "Cornell University",
    "shortName": "Cornell",
    "slug": "cornell",
    "city": "Ithaca",
    "state": "NY",
    "region": "northeast",
    "setting": "college-town",
    "type": "private",
    "undergradEnrollment": 15700,
    "sizeTier": "large",
    "tuition": {
      "inState": 65204,
      "outOfState": 65204,
      "avgNetPrice": 28500
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 54
    },
    "academics": {
      "acceptanceRate": 7.3,
      "sat25": 1470,
      "sat75": 1560,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.92
    },
    "popularMajors": [
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Engineering (Mechanical, Electrical, Bio)",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Hotel Administration & Real Estate",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Applied Economics & Management (Dyson)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Biological Sciences & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "career",
      "research",
      "diversity"
    ],
    "highlights": [
      "\"Any person, any study\" motto with 8 distinct undergraduate colleges",
      "World-leading engineering, agriculture, architecture, and hotel administration",
      "Breathtaking Ithaca gorges and active student life"
    ],
    "description": "The federal land-grant Ivy League university in the Finger Lakes region of New York, blending Ivy prestige with immense breadth across cutting-edge engineering, business, and sciences.",
    "website": "https://cornell.edu",
    "founded": 1865,
    "country": "United States"
  },
  {
    "id": "uchicago",
    "name": "University of Chicago",
    "shortName": "UChicago",
    "slug": "uchicago",
    "city": "Chicago",
    "state": "IL",
    "region": "midwest",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 7550,
    "sizeTier": "medium",
    "tuition": {
      "inState": 65619,
      "outOfState": 65619,
      "avgNetPrice": 28100
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 61
    },
    "academics": {
      "acceptanceRate": 4.8,
      "sat25": 1510,
      "sat75": 1580,
      "act25": 34,
      "act75": 36,
      "avgGpa": 3.95
    },
    "popularMajors": [
      {
        "name": "Economics (Chicago School of Economics)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Mathematics & Statistics",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Public Policy Studies",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & Data Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Biological Sciences",
        "category": "pre-med",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "career",
      "value"
    ],
    "highlights": [
      "Storied Common Core curriculum focused on primary texts",
      "Nearly 100 Nobel laureates affiliated with faculty and alumni",
      "Vibrant Hyde Park neighborhood with immediate access to Chicago Loop"
    ],
    "description": "Renowned as the intellectual epicenter of modern economics and sociology, UChicago champions fearless inquiry, rigorous discussion, and uncompromising academic depth.",
    "website": "https://uchicago.edu",
    "founded": 1890,
    "country": "United States"
  },
  {
    "id": "washu",
    "name": "Washington University in St. Louis",
    "shortName": "WashU",
    "slug": "washu",
    "city": "St. Louis",
    "state": "MO",
    "region": "midwest",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 8100,
    "sizeTier": "medium",
    "tuition": {
      "inState": 62982,
      "outOfState": 62982,
      "avgNetPrice": 27200
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 58
    },
    "academics": {
      "acceptanceRate": 11,
      "sat25": 1500,
      "sat75": 1570,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.94
    },
    "popularMajors": [
      {
        "name": "Biology & Pre-Medicine",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Biomedical Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Finance & Business (Olin)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Psychology & Neuroscience",
        "category": "natural-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "career",
      "value"
    ],
    "highlights": [
      "Consistently ranked #1 in best college dorms and campus food in America",
      "Elite medical school proximity and undergraduate shadowing",
      "Need-blind admissions with \"No Loan\" guarantee for all admitted students"
    ],
    "description": "A preeminent private research university in St. Louis, Missouri, celebrated for unmatched pre-med placement, welcoming community, and collegiate Gothic architecture across Forest Park.",
    "website": "https://wustl.edu",
    "founded": 1853,
    "country": "United States"
  },
  {
    "id": "tufts",
    "name": "Tufts University",
    "shortName": "Tufts",
    "slug": "tufts",
    "city": "Medford",
    "state": "MA",
    "region": "northeast",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 6670,
    "sizeTier": "medium",
    "tuition": {
      "inState": 66358,
      "outOfState": 66358,
      "avgNetPrice": 31000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 48
    },
    "academics": {
      "acceptanceRate": 9.7,
      "sat25": 1460,
      "sat75": 1540,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.91
    },
    "popularMajors": [
      {
        "name": "International Relations",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Biomedical Engineering & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Fine Arts (SMFA)",
        "category": "arts",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "research",
      "diversity"
    ],
    "highlights": [
      "Home to the Fletcher School of Law & Diplomacy",
      "Direct MBTA subway transit right to downtown Boston and Cambridge",
      "Global citizenship and active civic engagement culture"
    ],
    "description": "Located atop Walnut Hill overlooking Boston, Tufts pairs premier international relations, engineering, and medical sciences with an inquisitive, socially conscious student body.",
    "website": "https://tufts.edu",
    "founded": 1852,
    "country": "United States"
  },
  {
    "id": "boston-college",
    "name": "Boston College",
    "shortName": "BC",
    "slug": "boston-college",
    "city": "Chestnut Hill",
    "state": "MA",
    "region": "northeast",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 9950,
    "sizeTier": "medium",
    "tuition": {
      "inState": 67680,
      "outOfState": 67680,
      "avgNetPrice": 34000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 51
    },
    "academics": {
      "acceptanceRate": 15,
      "sat25": 1440,
      "sat75": 1530,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.9
    },
    "popularMajors": [
      {
        "name": "Finance & Accounting (Carroll)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Biology & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Political Science & Law",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science & Engineering",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "value"
    ],
    "highlights": [
      "Stunning Gothic \"Heights\" campus on the Boston Green Line",
      "Carroll School of Management Wall Street recruiting pipelines",
      "Passionate D1 sports tradition in ACC football and hockey"
    ],
    "description": "A prestigious Jesuit Catholic research university in Chestnut Hill, Massachusetts, known for academic excellence, ethical leadership, spirited athletics, and strong alumni loyalty.",
    "website": "https://bc.edu",
    "founded": 1863,
    "country": "United States"
  },
  {
    "id": "wake-forest",
    "name": "Wake Forest University",
    "shortName": "Wake Forest",
    "slug": "wake-forest",
    "city": "Winston-Salem",
    "state": "NC",
    "region": "south",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 5440,
    "sizeTier": "medium",
    "tuition": {
      "inState": 64758,
      "outOfState": 64758,
      "avgNetPrice": 28000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 49
    },
    "academics": {
      "acceptanceRate": 20,
      "sat25": 1380,
      "sat75": 1490,
      "act25": 31,
      "act75": 34,
      "avgGpa": 3.88
    },
    "popularMajors": [
      {
        "name": "Business Administration & Accounting",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Health & Exercise Science (Pre-Med)",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Communication & Media",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "value"
    ],
    "highlights": [
      "\"Pro Humanitate\" motto guiding service and community leadership",
      "Small college attention with ACC Division 1 athletics spirit",
      "Historic high CPA pass rate for undergraduate accounting graduates"
    ],
    "description": "A premier private university in North Carolina blending the personalized mentorship of a liberal arts college with the research resources and athletics of a major research university.",
    "website": "https://wfu.edu",
    "founded": 1834,
    "country": "United States"
  },
  {
    "id": "tulane",
    "name": "Tulane University",
    "shortName": "Tulane",
    "slug": "tulane",
    "city": "New Orleans",
    "state": "LA",
    "region": "south",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 7700,
    "sizeTier": "medium",
    "tuition": {
      "inState": 65538,
      "outOfState": 65538,
      "avgNetPrice": 37000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 75
    },
    "academics": {
      "acceptanceRate": 11.5,
      "sat25": 1390,
      "sat75": 1500,
      "act25": 31,
      "act75": 33,
      "avgGpa": 3.86
    },
    "popularMajors": [
      {
        "name": "Finance & Real Estate (Freeman)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Public Health & Tropical Medicine",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Cellular & Molecular Biology",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Political Economy",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Architecture",
        "category": "arts",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "diversity",
      "career",
      "research"
    ],
    "highlights": [
      "Nationally renowned service-learning graduation requirement",
      "Historic uptown New Orleans campus across from Audubon Park",
      "Top 5 undergraduate public health and pre-medical tracking"
    ],
    "description": "Located in vibrant uptown New Orleans, Tulane combines intense research and public service with unmatched cultural energy, music, and corporate recruitment across the Gulf South.",
    "website": "https://tulane.edu",
    "founded": 1834,
    "country": "United States"
  },
  {
    "id": "rochester",
    "name": "University of Rochester",
    "shortName": "URochester",
    "slug": "rochester",
    "city": "Rochester",
    "state": "NY",
    "region": "northeast",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 6520,
    "sizeTier": "medium",
    "tuition": {
      "inState": 64384,
      "outOfState": 64384,
      "avgNetPrice": 32000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 67
    },
    "academics": {
      "acceptanceRate": 39,
      "sat25": 1390,
      "sat75": 1520,
      "act25": 31,
      "act75": 34,
      "avgGpa": 3.82
    },
    "popularMajors": [
      {
        "name": "Optics & Photonics",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Music & Performance (Eastman)",
        "category": "arts",
        "rankTier": "top-5"
      },
      {
        "name": "Biomedical Engineering & Pre-Med",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Brain & Cognitive Sciences",
        "category": "natural-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "value"
    ],
    "highlights": [
      "Birthplace of optics engineering in the United States",
      "Rochester Curriculum with zero required general education subjects outside the major",
      "Eastman School of Music conservatory affiliation"
    ],
    "description": "A Tier-1 research powerhouse on the Genesee River in upstate New York, famous for inventing optics engineering, world-class music, and student curriculum autonomy.",
    "website": "https://rochester.edu",
    "founded": 1850,
    "country": "United States"
  },
  {
    "id": "lehigh",
    "name": "Lehigh University",
    "shortName": "Lehigh",
    "slug": "lehigh",
    "city": "Bethlehem",
    "state": "PA",
    "region": "mid-atlantic",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 5600,
    "sizeTier": "medium",
    "tuition": {
      "inState": 62180,
      "outOfState": 62180,
      "avgNetPrice": 31000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 58
    },
    "academics": {
      "acceptanceRate": 37,
      "sat25": 1360,
      "sat75": 1490,
      "act25": 30,
      "act75": 33,
      "avgGpa": 3.85
    },
    "popularMajors": [
      {
        "name": "Mechanical & Chemical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Finance & Accounting",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Integrated Business & Engineering (IBE)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & Business (CSB)",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Bioengineering",
        "category": "engineering",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "value"
    ],
    "highlights": [
      "Unique dual-degree programs fusing Engineering with Business",
      "Top 10 national return-on-investment and graduate earnings",
      "Historic rivalry game with Lafayette College dating to 1884"
    ],
    "description": "Perched on South Mountain in Bethlehem, Pennsylvania, Lehigh is renowned for producing industrial leaders, hedge fund managers, and tech entrepreneurs through intense experiential learning.",
    "website": "https://lehigh.edu",
    "founded": 1865,
    "country": "United States"
  },
  {
    "id": "villanova",
    "name": "Villanova University",
    "shortName": "Villanova",
    "slug": "villanova",
    "city": "Villanova",
    "state": "PA",
    "region": "mid-atlantic",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 7000,
    "sizeTier": "medium",
    "tuition": {
      "inState": 64790,
      "outOfState": 64790,
      "avgNetPrice": 36000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 55
    },
    "academics": {
      "acceptanceRate": 23,
      "sat25": 1380,
      "sat75": 1490,
      "act25": 31,
      "act75": 34,
      "avgGpa": 3.9
    },
    "popularMajors": [
      {
        "name": "Finance (Villanova School of Business)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Nursing",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Civil & Environmental Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Mechanical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "value"
    ],
    "highlights": [
      "Top 5 national undergraduate nursing and business programs",
      "Storied NCAA basketball championship legacy and school spirit",
      "Prime location on Philadelphia Main Line commuter rail"
    ],
    "description": "A distinguished Augustinian Catholic university along Philadelphia Main Line, celebrated for high graduate job placement rates, exceptional nursing and business, and championship athletics.",
    "website": "https://villanova.edu",
    "founded": 1842,
    "country": "United States"
  },
  {
    "id": "smu",
    "name": "Southern Methodist University",
    "shortName": "SMU",
    "slug": "smu",
    "city": "Dallas",
    "state": "TX",
    "region": "south",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 7050,
    "sizeTier": "medium",
    "tuition": {
      "inState": 64460,
      "outOfState": 64460,
      "avgNetPrice": 42000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 65
    },
    "academics": {
      "acceptanceRate": 52,
      "sat25": 1370,
      "sat75": 1500,
      "act25": 31,
      "act75": 34,
      "avgGpa": 3.75
    },
    "popularMajors": [
      {
        "name": "Finance & Energy Commerce (Cox)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science (Guildhall Video Games)",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Advertising & Marketing",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Mechanical & Civil Engineering",
        "category": "engineering",
        "rankTier": "strong"
      },
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "sports"
    ],
    "highlights": [
      "Deep corporate ties to Fortune 500 headquarters in Dallas-Fort Worth",
      "Cox School of Business alternative asset management center",
      "Prestigious Guildhall video game development program"
    ],
    "description": "An influential private university in the Highland Park enclave of Dallas, Texas, offering students unbeatable executive networking, venture opportunities, and major conference athletics.",
    "website": "https://smu.edu",
    "founded": 1911,
    "country": "United States"
  },
  {
    "id": "univ-miami",
    "name": "University of Miami",
    "shortName": "Miami",
    "slug": "univ-miami",
    "city": "Coral Gables",
    "state": "FL",
    "region": "south",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 12500,
    "sizeTier": "medium",
    "tuition": {
      "inState": 59926,
      "outOfState": 59926,
      "avgNetPrice": 38000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 62
    },
    "academics": {
      "acceptanceRate": 19,
      "sat25": 1350,
      "sat75": 1480,
      "act25": 30,
      "act75": 33,
      "avgGpa": 3.82
    },
    "popularMajors": [
      {
        "name": "Marine Biology & Oceanography (Rosenstiel)",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Finance & Real Estate",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Nursing & Health Studies",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Music Industry & Production (Frost)",
        "category": "arts",
        "rankTier": "top-5"
      },
      {
        "name": "Biomedical Engineering",
        "category": "engineering",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "research",
      "sports",
      "diversity"
    ],
    "highlights": [
      "Top 3 Marine and Atmospheric research center in the nation",
      "Vibrant tropical campus in Coral Gables with lake view arboretum",
      "Storied \"The U\" athletic tradition and enthusiastic alumni network"
    ],
    "description": "A vibrant private research university in Coral Gables, Florida, distinguished by premier marine sciences, Latin American business connections, and renowned music programs.",
    "website": "https://miami.edu",
    "founded": 1925,
    "country": "United States"
  },
  {
    "id": "gwu",
    "name": "George Washington University",
    "shortName": "GWU",
    "slug": "gwu",
    "city": "Washington",
    "state": "DC",
    "region": "mid-atlantic",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 11500,
    "sizeTier": "medium",
    "tuition": {
      "inState": 64990,
      "outOfState": 64990,
      "avgNetPrice": 41000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 60
    },
    "academics": {
      "acceptanceRate": 49,
      "sat25": 1330,
      "sat75": 1470,
      "act25": 30,
      "act75": 33,
      "avgGpa": 3.8
    },
    "popularMajors": [
      {
        "name": "International Affairs (Elliott)",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Political Science & Government",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Public Health (Milken)",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Finance & Business",
        "category": "business",
        "rankTier": "strong"
      },
      {
        "name": "Journalism & Mass Media",
        "category": "social-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "diversity"
    ],
    "highlights": [
      "Blocks from the White House, State Department, and World Bank",
      "Ranked #1 for politically active students and Capitol Hill internships",
      "Elliott School of International Affairs global policymaking hub"
    ],
    "description": "Immersed in the Foggy Bottom neighborhood of the nation capital, GWU provides unmatched real-time internships, diplomacy seminars, and public service opportunities.",
    "website": "https://gwu.edu",
    "founded": 1821,
    "country": "United States"
  },
  {
    "id": "harvey-mudd",
    "name": "Harvey Mudd College",
    "shortName": "Harvey Mudd",
    "slug": "harvey-mudd",
    "city": "Claremont",
    "state": "CA",
    "region": "west",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 900,
    "sizeTier": "small",
    "tuition": {
      "inState": 66255,
      "outOfState": 66255,
      "avgNetPrice": 38000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 70
    },
    "academics": {
      "acceptanceRate": 13,
      "sat25": 1500,
      "sat75": 1570,
      "act25": 34,
      "act75": 36,
      "avgGpa": 3.96
    },
    "popularMajors": [
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "General Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Physics",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Mathematics & Computational Biology",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Chemistry",
        "category": "natural-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "research",
      "value"
    ],
    "highlights": [
      "Member of the elite 7-college Claremont Colleges consortium",
      "Consistently ranked #1 in median mid-career graduate earnings (PayScale)",
      "Required Clinic Program with corporate-sponsored senior design projects"
    ],
    "description": "A premier liberal arts college of engineering, science, and mathematics in Claremont, California, renowned for demanding coursework and producing top-earning technical leaders.",
    "website": "https://hmc.edu",
    "founded": 1955,
    "country": "United States"
  },
  {
    "id": "mines",
    "name": "Colorado School of Mines",
    "shortName": "Mines",
    "slug": "mines",
    "city": "Golden",
    "state": "CO",
    "region": "west",
    "setting": "suburban",
    "type": "public",
    "undergradEnrollment": 5400,
    "sizeTier": "medium",
    "tuition": {
      "inState": 20640,
      "outOfState": 42120,
      "avgNetPrice": 28000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 78
    },
    "academics": {
      "acceptanceRate": 58,
      "sat25": 1340,
      "sat75": 1480,
      "act25": 30,
      "act75": 33,
      "avgGpa": 3.84
    },
    "popularMajors": [
      {
        "name": "Mechanical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Petroleum & Mining Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Geological & Geophysical Engineering",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Chemical & Biological Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "research",
      "value"
    ],
    "highlights": [
      "Global benchmark in earth sciences, energy engineering, and robotics",
      "Top 5 public university for starting salaries ($80k+ median)",
      "Foothills of the Rocky Mountains location with outdoor adventure"
    ],
    "description": "A prestigious public engineering research university in Golden, Colorado, dedicated to energy, minerals, environment, and materials innovation.",
    "website": "https://mines.edu",
    "founded": 1874,
    "country": "United States"
  },
  {
    "id": "rpi",
    "name": "Rensselaer Polytechnic Institute",
    "shortName": "RPI",
    "slug": "rpi",
    "city": "Troy",
    "state": "NY",
    "region": "northeast",
    "setting": "college-town",
    "type": "private",
    "undergradEnrollment": 6200,
    "sizeTier": "medium",
    "tuition": {
      "inState": 62450,
      "outOfState": 62450,
      "avgNetPrice": 38000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 88
    },
    "academics": {
      "acceptanceRate": 65,
      "sat25": 1380,
      "sat75": 1510,
      "act25": 30,
      "act75": 34,
      "avgGpa": 3.88
    },
    "popularMajors": [
      {
        "name": "Mechanical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science & AI",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Aeronautical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Electronic Media, Arts & Communication",
        "category": "arts",
        "rankTier": "top-15"
      },
      {
        "name": "Biomedical Engineering",
        "category": "engineering",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "research"
    ],
    "highlights": [
      "America oldest technological research university (founded 1824)",
      "The Arch program for dedicated semester-away co-op and research",
      "Home to the first quantum computer on a university campus (IBM Quantum System One)"
    ],
    "description": "The oldest technological university in the English-speaking world, RPI in Troy, New York, is famed for relentless engineering rigor and patent generation.",
    "website": "https://rpi.edu",
    "founded": 1824,
    "country": "United States"
  },
  {
    "id": "wpi",
    "name": "Worcester Polytechnic Institute",
    "shortName": "WPI",
    "slug": "wpi",
    "city": "Worcester",
    "state": "MA",
    "region": "northeast",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 5000,
    "sizeTier": "medium",
    "tuition": {
      "inState": 58850,
      "outOfState": 58850,
      "avgNetPrice": 39000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 84
    },
    "academics": {
      "acceptanceRate": 57,
      "sat25": 1350,
      "sat75": 1480,
      "act25": 31,
      "act75": 34,
      "avgGpa": 3.86
    },
    "popularMajors": [
      {
        "name": "Robotics Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & Game Development",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Mechanical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Biomedical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Interactive Media & Game Development",
        "category": "arts",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "career",
      "research"
    ],
    "highlights": [
      "First university in the US to offer a Bachelor degree in Robotics Engineering",
      "Unique project-based \"WPI Plan\" with IQP and MQP requirements",
      "High international project center participation rates (over 70% study abroad)"
    ],
    "description": "A forward-looking technical institute in Worcester, Massachusetts, renowned for its project-based learning model, robotics pioneers, and hands-on maker culture.",
    "website": "https://wpi.edu",
    "founded": 1865,
    "country": "United States"
  },
  {
    "id": "stevens",
    "name": "Stevens Institute of Technology",
    "shortName": "Stevens",
    "slug": "stevens",
    "city": "Hoboken",
    "state": "NJ",
    "region": "mid-atlantic",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 4100,
    "sizeTier": "small",
    "tuition": {
      "inState": 60952,
      "outOfState": 60952,
      "avgNetPrice": 40000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 88
    },
    "academics": {
      "acceptanceRate": 46,
      "sat25": 1370,
      "sat75": 1490,
      "act25": 31,
      "act75": 34,
      "avgGpa": 3.85
    },
    "popularMajors": [
      {
        "name": "Quantitative Finance",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & Cybersecurity",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Mechanical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Civil & Naval Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Software Engineering",
        "category": "cs",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "value"
    ],
    "highlights": [
      "Spectacular Manhattan skyline views from Castle Point in Hoboken",
      "Top 15 national ROI with massive Wall Street and Silicon Alley recruiting",
      "Compulsory cooperative education option with major financial tech firms"
    ],
    "description": "Perched on the Hudson River directly facing Manhattan, Stevens provides technical firepower, cybersecurity prowess, and immediate access to New York City commerce.",
    "website": "https://stevens.edu",
    "founded": 1870,
    "country": "United States"
  },
  {
    "id": "wellesley",
    "name": "Wellesley College",
    "shortName": "Wellesley",
    "slug": "wellesley",
    "city": "Wellesley",
    "state": "MA",
    "region": "northeast",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 2400,
    "sizeTier": "small",
    "tuition": {
      "inState": 64340,
      "outOfState": 64340,
      "avgNetPrice": 22000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 60
    },
    "academics": {
      "acceptanceRate": 13,
      "sat25": 1440,
      "sat75": 1540,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.94
    },
    "popularMajors": [
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Biological Sciences & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Political Science",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Art History & Studio Art",
        "category": "arts",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "diversity",
      "career",
      "value"
    ],
    "highlights": [
      "Premier women college with cross-registration at MIT and Babson",
      "Powerful global alumnae network including Secretaries of State and CEOs",
      "Magnificent 500-acre arboretum and lake campus near Boston"
    ],
    "description": "One of the prestigious Seven Sisters colleges, Wellesley is dedicated to providing an exceptional liberal arts education for women who will make a difference in the world.",
    "website": "https://wellesley.edu",
    "founded": 1870,
    "country": "United States"
  },
  {
    "id": "middlebury",
    "name": "Middlebury College",
    "shortName": "Middlebury",
    "slug": "middlebury",
    "city": "Middlebury",
    "state": "VT",
    "region": "northeast",
    "setting": "rural",
    "type": "private",
    "undergradEnrollment": 2800,
    "sizeTier": "small",
    "tuition": {
      "inState": 64800,
      "outOfState": 64800,
      "avgNetPrice": 24000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 51
    },
    "academics": {
      "acceptanceRate": 12,
      "sat25": 1430,
      "sat75": 1530,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.92
    },
    "popularMajors": [
      {
        "name": "Environmental Studies",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "International Politics & Economics",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Foreign Languages & Linguistics",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Neuroscience & Biology",
        "category": "pre-med",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "value"
    ],
    "highlights": [
      "First college in America to achieve 100% carbon neutrality",
      "Renowned Middlebury Language Schools and Bread Loaf Writers Conference",
      "Owns its own ski mountain (Middlebury Snowbowl) for student use"
    ],
    "description": "Set against the backdrop of Vermont Green Mountains, Middlebury is a national leader in environmental stewardship, international affairs, and intensive foreign language acquisition.",
    "website": "https://middlebury.edu",
    "founded": 1800,
    "country": "United States"
  },
  {
    "id": "cmc",
    "name": "Claremont McKenna College",
    "shortName": "CMC",
    "slug": "claremont-mckenna",
    "city": "Claremont",
    "state": "CA",
    "region": "west",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 1400,
    "sizeTier": "small",
    "tuition": {
      "inState": 64325,
      "outOfState": 64325,
      "avgNetPrice": 27000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 54
    },
    "academics": {
      "acceptanceRate": 10,
      "sat25": 1470,
      "sat75": 1540,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.93
    },
    "popularMajors": [
      {
        "name": "Economics & Finance",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Government & Public Affairs",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Philosophy, Politics and Economics (PPE)",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & Data Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "International Relations",
        "category": "social-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "value"
    ],
    "highlights": [
      "Top 5 national college for finance, government, and leadership",
      "Member of the Claremont Consortium sharing dining, libraries, and cross-registration",
      "Silicon Valley Program semester internship immersion in tech"
    ],
    "description": "A preeminent liberal arts institution in Southern California, CMC educates future leaders in business, economics, and public affairs with pragmatic, real-world scholarship.",
    "website": "https://cmc.edu",
    "founded": 1946,
    "country": "United States"
  },
  {
    "id": "davidson",
    "name": "Davidson College",
    "shortName": "Davidson",
    "slug": "davidson",
    "city": "Davidson",
    "state": "NC",
    "region": "south",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 1900,
    "sizeTier": "small",
    "tuition": {
      "inState": 60050,
      "outOfState": 60050,
      "avgNetPrice": 25000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 52
    },
    "academics": {
      "acceptanceRate": 16,
      "sat25": 1370,
      "sat75": 1490,
      "act25": 31,
      "act75": 34,
      "avgGpa": 3.9
    },
    "popularMajors": [
      {
        "name": "Political Science",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Biology & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "English & Creative Writing",
        "category": "humanities",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "value",
      "sports"
    ],
    "highlights": [
      "The Davidson Trust: first national liberal arts college to eliminate loans entirely from financial aid packages",
      "Strict student-administered Honor Code allowing self-scheduled unproctored exams",
      "Division 1 athletics tradition in the Atlantic 10 conference (Steph Curry alma mater)"
    ],
    "description": "An elite Southern liberal arts college near Charlotte, North Carolina, known for unwavering academic integrity, zero-loan financial aid packages, and spirited NCAA sports.",
    "website": "https://davidson.edu",
    "founded": 1837,
    "country": "United States"
  },
  {
    "id": "haverford",
    "name": "Haverford College",
    "shortName": "Haverford",
    "slug": "haverford",
    "city": "Haverford",
    "state": "PA",
    "region": "mid-atlantic",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 1400,
    "sizeTier": "small",
    "tuition": {
      "inState": 65866,
      "outOfState": 65866,
      "avgNetPrice": 23000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 50
    },
    "academics": {
      "acceptanceRate": 13,
      "sat25": 1430,
      "sat75": 1530,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.92
    },
    "popularMajors": [
      {
        "name": "Chemistry & Biochemistry",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Mathematics",
        "category": "natural-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Physics & Astronomy",
        "category": "natural-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "History",
        "category": "humanities",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "value"
    ],
    "highlights": [
      "Every graduating senior completes a comprehensive faculty-mentored senior thesis",
      "Consortium partnership with Bryn Mawr, Swarthmore, and Penn",
      "Historic student-governed Honor Code shaping academic and residential life"
    ],
    "description": "A premier liberal arts institution on the Philadelphia Main Line, founded on Quaker principles of mutual respect, universal senior thesis research, and student trust.",
    "website": "https://haverford.edu",
    "founded": 1833,
    "country": "United States"
  },
  {
    "id": "penn-state",
    "name": "Pennsylvania State University",
    "shortName": "Penn State",
    "slug": "penn-state",
    "city": "University Park",
    "state": "PA",
    "region": "mid-atlantic",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 40000,
    "sizeTier": "large",
    "tuition": {
      "inState": 19835,
      "outOfState": 38651,
      "avgNetPrice": 26000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 68
    },
    "academics": {
      "acceptanceRate": 55,
      "sat25": 1220,
      "sat75": 1380,
      "act25": 27,
      "act75": 32,
      "avgGpa": 3.65
    },
    "popularMajors": [
      {
        "name": "Mechanical & Nuclear Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Supply Chain & Information Systems (Smeal)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Meteorology & Atmospheric Science",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Information Sciences & Cybersecurity",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Finance",
        "category": "business",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "research"
    ],
    "highlights": [
      "Largest active alumni association in the world (over 750,000 members)",
      "Beaver Stadium game day culture and White Out football traditions",
      "Penn State THON: largest student-run philanthropy in the world"
    ],
    "description": "A massive public research flagship in Happy Valley, Pennsylvania, celebrated for world-class supply chain and engineering programs, D1 athletics, and an unbeatable global alumni network.",
    "website": "https://psu.edu",
    "founded": 1855,
    "country": "United States"
  },
  {
    "id": "rutgers",
    "name": "Rutgers University–New Brunswick",
    "shortName": "Rutgers",
    "slug": "rutgers",
    "city": "New Brunswick",
    "state": "NJ",
    "region": "mid-atlantic",
    "setting": "suburban",
    "type": "public",
    "undergradEnrollment": 36000,
    "sizeTier": "large",
    "tuition": {
      "inState": 16263,
      "outOfState": 34101,
      "avgNetPrice": 18500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 72
    },
    "academics": {
      "acceptanceRate": 66,
      "sat25": 1270,
      "sat75": 1470,
      "act25": 28,
      "act75": 33,
      "avgGpa": 3.75
    },
    "popularMajors": [
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Pharmacy & Pharmaceutical Sciences",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Finance & Business Analytics",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Philosophy",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Biomedical & Mechanical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "diversity",
      "career",
      "value"
    ],
    "highlights": [
      "Chartered in 1766 as Queen College, one of only 9 colonial colleges in America",
      "Ranked #1 or #2 globally in philosophy faculty research",
      "Prime commuter rail corridor with direct 45-minute trains to Midtown Manhattan"
    ],
    "description": "The flagship public research university of New Jersey, Rutgers blends colonial heritage with powerhouse STEM research, medical centers, and exceptional NYC career pipelines.",
    "website": "https://rutgers.edu",
    "founded": 1766,
    "country": "United States"
  },
  {
    "id": "univ-georgia",
    "name": "University of Georgia",
    "shortName": "UGA",
    "slug": "univ-georgia",
    "city": "Athens",
    "state": "GA",
    "region": "south",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 30700,
    "sizeTier": "large",
    "tuition": {
      "inState": 12080,
      "outOfState": 31120,
      "avgNetPrice": 17500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 85
    },
    "academics": {
      "acceptanceRate": 42,
      "sat25": 1270,
      "sat75": 1430,
      "act25": 29,
      "act75": 33,
      "avgGpa": 4
    },
    "popularMajors": [
      {
        "name": "Finance & Real Estate (Terry)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Journalism & Public Relations (Grady)",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Biological Sciences & Ecology",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Veterinary / Animal Science",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Public Administration & Policy",
        "category": "social-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "sports",
      "career",
      "value"
    ],
    "highlights": [
      "Zell Miller and HOPE Scholarships cover full tuition for qualifying Georgia residents",
      "Athens consistently voted #1 college town and live music scene in America",
      "Back-to-back College Football National Champions with electric SEC game day atmosphere"
    ],
    "description": "The historic birthplace of public higher education in America, UGA in Athens combines premier business and journalism programs with legendary school spirit and college-town charm.",
    "website": "https://uga.edu",
    "founded": 1785,
    "country": "United States"
  },
  {
    "id": "fsu",
    "name": "Florida State University",
    "shortName": "FSU",
    "slug": "fsu",
    "city": "Tallahassee",
    "state": "FL",
    "region": "south",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 33000,
    "sizeTier": "large",
    "tuition": {
      "inState": 6516,
      "outOfState": 21683,
      "avgNetPrice": 13500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 88
    },
    "academics": {
      "acceptanceRate": 25,
      "sat25": 1230,
      "sat75": 1370,
      "act25": 27,
      "act75": 31,
      "avgGpa": 4.1
    },
    "popularMajors": [
      {
        "name": "Criminology & Criminal Justice",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Motion Picture Arts & Film",
        "category": "arts",
        "rankTier": "top-5"
      },
      {
        "name": "Business Administration & Risk Management",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Biological Science & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Meteorology & Physics",
        "category": "natural-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "sports",
      "value",
      "career"
    ],
    "highlights": [
      "Lowest in-state tuition among top national public universities ($6,516/yr)",
      "Home to the National High Magnetic Field Laboratory (MagLab)",
      "Top 5 undergraduate film school with 100% equipment funding for students"
    ],
    "description": "A rapidly ascending public research institution in Tallahassee, Florida, offering unparalleled value, acclaimed arts and sciences, and passionate ACC athletics tradition.",
    "website": "https://fsu.edu",
    "founded": 1851,
    "country": "United States"
  },
  {
    "id": "virginia-tech",
    "name": "Virginia Tech",
    "shortName": "Virginia Tech",
    "slug": "virginia-tech",
    "city": "Blacksburg",
    "state": "VA",
    "region": "south",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 30000,
    "sizeTier": "large",
    "tuition": {
      "inState": 15208,
      "outOfState": 34838,
      "avgNetPrice": 20500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 65
    },
    "academics": {
      "acceptanceRate": 57,
      "sat25": 1250,
      "sat75": 1430,
      "act25": 28,
      "act75": 33,
      "avgGpa": 3.98
    },
    "popularMajors": [
      {
        "name": "Mechanical & Aerospace Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Civil & Environmental Engineering",
        "category": "engineering",
        "rankTier": "top-10"
      },
      {
        "name": "Business Information Technology (Pamplin)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Architecture & Industrial Design",
        "category": "arts",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "research",
      "value"
    ],
    "highlights": [
      "\"Ut Prosim\" (That I May Serve) ethos woven into student culture",
      "Top 10 national undergraduate engineering and architecture programs",
      "Legendary \"Enter Sandman\" Lane Stadium entrance and passionate Hokie pride"
    ],
    "description": "A powerhouse STEM and polytechnic research university set in the Blue Ridge Mountains of Virginia, renowned for engineering innovation, top-ranked campus dining, and loyal community.",
    "website": "https://vt.edu",
    "founded": 1872,
    "country": "United States"
  },
  {
    "id": "clemson",
    "name": "Clemson University",
    "shortName": "Clemson",
    "slug": "clemson",
    "city": "Clemson",
    "state": "SC",
    "region": "south",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 22500,
    "sizeTier": "large",
    "tuition": {
      "inState": 15558,
      "outOfState": 39502,
      "avgNetPrice": 23500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 70
    },
    "academics": {
      "acceptanceRate": 38,
      "sat25": 1240,
      "sat75": 1400,
      "act25": 28,
      "act75": 32,
      "avgGpa": 4.1
    },
    "popularMajors": [
      {
        "name": "Engineering (Mechanical, Industrial, Civil)",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Automotive Engineering (CU-ICAR)",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Business Administration & Marketing",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Biological Sciences & Pre-Med",
        "category": "pre-med",
        "rankTier": "strong"
      },
      {
        "name": "Graphic Communications & Packaging",
        "category": "arts",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "sports",
      "career",
      "value"
    ],
    "highlights": [
      "Ranked #1 for happiest students and proudest alumni in national surveys",
      "CU-ICAR advanced automotive research partnership with BMW and Michelin",
      "Historic Death Valley football game days with \"Running Down the Hill\""
    ],
    "description": "Located on the shores of Lake Hartwell in South Carolina, Clemson marries top-tier engineering and automotive research with close-knit Southern hospitality and championship football.",
    "website": "https://clemson.edu",
    "founded": 1889,
    "country": "United States"
  },
  {
    "id": "indiana-univ",
    "name": "Indiana University Bloomington",
    "shortName": "Indiana",
    "slug": "indiana-univ",
    "city": "Bloomington",
    "state": "IN",
    "region": "midwest",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 34000,
    "sizeTier": "large",
    "tuition": {
      "inState": 11444,
      "outOfState": 39120,
      "avgNetPrice": 16000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 75
    },
    "academics": {
      "acceptanceRate": 82,
      "sat25": 1180,
      "sat75": 1380,
      "act25": 26,
      "act75": 32,
      "avgGpa": 3.75
    },
    "popularMajors": [
      {
        "name": "Finance & Accounting (Kelley)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Music & Opera (Jacobs)",
        "category": "arts",
        "rankTier": "top-5"
      },
      {
        "name": "Public Affairs & Environmental Policy (O'Neill)",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Informatics & Cybersecurity (Luddy)",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Psychology & Brain Sciences",
        "category": "natural-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "value"
    ],
    "highlights": [
      "Kelley School of Business ranked top 10 nationally with Wall Street workshops",
      "Jacobs School of Music is one of the premier music conservatories in the world",
      "Stunning limestone campus regularly ranked among America prettiest quads"
    ],
    "description": "The flagship campus of Indiana University in Bloomington is an artistic and economic powerhouse, famed for Kelley business dominance, world-class music, and classic Big Ten culture.",
    "website": "https://indiana.edu",
    "founded": 1820,
    "country": "United States"
  },
  {
    "id": "michigan-state",
    "name": "Michigan State University",
    "shortName": "MSU",
    "slug": "michigan-state",
    "city": "East Lansing",
    "state": "MI",
    "region": "midwest",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 39000,
    "sizeTier": "large",
    "tuition": {
      "inState": 15372,
      "outOfState": 41958,
      "avgNetPrice": 19000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 70
    },
    "academics": {
      "acceptanceRate": 88,
      "sat25": 1130,
      "sat75": 1340,
      "act25": 24,
      "act75": 30,
      "avgGpa": 3.75
    },
    "popularMajors": [
      {
        "name": "Supply Chain Management (Broad)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Education & Elementary Teaching",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Packaging Science",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Nuclear Physics & Astrophysics",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Veterinary Medicine & Agriculture",
        "category": "natural-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "research",
      "value"
    ],
    "highlights": [
      "Consistently ranked #1 in the nation for Supply Chain Management",
      "Home to the Facility for Rare Isotope Beams (FRIB), a $730M federal nuclear physics lab",
      "Sprawling 5,200-acre campus on the Red Cedar River with Big Ten athletics"
    ],
    "description": "The nation pioneer land-grant university in East Lansing, Michigan, leading the world in supply chain logistics, nuclear physics research, and agricultural innovation.",
    "website": "https://msu.edu",
    "founded": 1855,
    "country": "United States"
  },
  {
    "id": "pitt",
    "name": "University of Pittsburgh",
    "shortName": "Pitt",
    "slug": "pitt",
    "city": "Pittsburgh",
    "state": "PA",
    "region": "mid-atlantic",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 19900,
    "sizeTier": "large",
    "tuition": {
      "inState": 21080,
      "outOfState": 39890,
      "avgNetPrice": 24000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 65
    },
    "academics": {
      "acceptanceRate": 49,
      "sat25": 1260,
      "sat75": 1440,
      "act25": 28,
      "act75": 33,
      "avgGpa": 4
    },
    "popularMajors": [
      {
        "name": "Pre-Medicine & Health Sciences",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Bioengineering & Rehabilitation Tech",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Nursing",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & AI",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Finance & Accounting",
        "category": "business",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "career",
      "value"
    ],
    "highlights": [
      "Ranked top 5 nationally in National Institutes of Health (NIH) biomedical research funding",
      "The Cathedral of Learning: a 42-story Gothic skyscraper at center of campus",
      "Partnership with UPMC, one of the world leading medical enterprise networks"
    ],
    "description": "An elite public research powerhouse in the Oakland neighborhood of Pittsburgh, celebrated as a global leader in biomedical breakthroughs, nursing, and clinical healthcare access.",
    "website": "https://pitt.edu",
    "founded": 1787,
    "country": "United States"
  },
  {
    "id": "uconn",
    "name": "University of Connecticut",
    "shortName": "UConn",
    "slug": "uconn",
    "city": "Storrs",
    "state": "CT",
    "region": "northeast",
    "setting": "rural",
    "type": "public",
    "undergradEnrollment": 19000,
    "sizeTier": "large",
    "tuition": {
      "inState": 19436,
      "outOfState": 42104,
      "avgNetPrice": 21000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 75
    },
    "academics": {
      "acceptanceRate": 55,
      "sat25": 1240,
      "sat75": 1420,
      "act25": 27,
      "act75": 32,
      "avgGpa": 3.8
    },
    "popularMajors": [
      {
        "name": "Nursing & Healthcare Management",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Finance & Real Estate",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Mechanical & Biomedical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Psychology & Human Development",
        "category": "social-sciences",
        "rankTier": "strong"
      },
      {
        "name": "Computer Science & Engineering",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "sports",
      "career",
      "value"
    ],
    "highlights": [
      "Unrivaled collegiate basketball supremacy with historic men and women national titles",
      "Designated a tier-1 Research 1 institution with top New England agricultural labs",
      "Storrs Center mixed-use college town hub created directly adjacent to campus"
    ],
    "description": "The flagship public university of Connecticut in scenic Storrs, renowned for dominant basketball championships, stellar healthcare and nursing, and strong Northeastern career links.",
    "website": "https://uconn.edu",
    "founded": 1881,
    "country": "United States"
  },
  {
    "id": "umass-amherst",
    "name": "University of Massachusetts Amherst",
    "shortName": "UMass Amherst",
    "slug": "umass-amherst",
    "city": "Amherst",
    "state": "MA",
    "region": "northeast",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 24000,
    "sizeTier": "large",
    "tuition": {
      "inState": 16952,
      "outOfState": 39057,
      "avgNetPrice": 22000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 78
    },
    "academics": {
      "acceptanceRate": 63,
      "sat25": 1270,
      "sat75": 1450,
      "act25": 28,
      "act75": 33,
      "avgGpa": 3.9
    },
    "popularMajors": [
      {
        "name": "Computer Science & AI (Manning)",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Linguistics",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Finance & Operations (Isenberg)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Polymer Science & Chemical Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Psychology & Neuroscience",
        "category": "natural-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "research",
      "value"
    ],
    "highlights": [
      "Ranked #1 best campus dining in America for over 7 consecutive years",
      "Top 15 computer science and AI research institute in the world",
      "Member of the Five College Consortium (Amherst, Smith, Mount Holyoke, Hampshire)"
    ],
    "description": "The flagship campus of the University of Massachusetts in the picturesque Pioneer Valley, famed for top-tier computer science, award-winning food, and vibrant five-college collaboration.",
    "website": "https://umass.edu",
    "founded": 1863,
    "country": "United States"
  },
  {
    "id": "ucsd",
    "name": "University of California, San Diego",
    "shortName": "UC San Diego",
    "slug": "ucsd",
    "city": "La Jolla",
    "state": "CA",
    "region": "west",
    "setting": "suburban",
    "type": "public",
    "undergradEnrollment": 33000,
    "sizeTier": "large",
    "tuition": {
      "inState": 14906,
      "outOfState": 44984,
      "avgNetPrice": 16000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 65
    },
    "academics": {
      "acceptanceRate": 24,
      "sat25": 1340,
      "sat75": 1510,
      "act25": 30,
      "act75": 35,
      "avgGpa": 4.12
    },
    "popularMajors": [
      {
        "name": "Bioengineering & Biotechnology",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & Data Science",
        "category": "cs",
        "rankTier": "top-10"
      },
      {
        "name": "Biology & Neurobiology",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Oceanography (Scripps)",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "career",
      "value"
    ],
    "highlights": [
      "Cliffs of La Jolla overlooking the Pacific Ocean with world-class surf access",
      "Scripps Institution of Oceanography is a global climate research leader",
      "Innovative 8-college residential system modeled on Oxford and Cambridge"
    ],
    "description": "Perched above the Pacific Ocean in coastal La Jolla, UC San Diego is a global research juggernaut in biotechnology, computing, oceanography, and medicine.",
    "website": "https://ucsd.edu",
    "founded": 1960,
    "country": "United States"
  },
  {
    "id": "uc-davis",
    "name": "University of California, Davis",
    "shortName": "UC Davis",
    "slug": "uc-davis",
    "city": "Davis",
    "state": "CA",
    "region": "west",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 31500,
    "sizeTier": "large",
    "tuition": {
      "inState": 15346,
      "outOfState": 45424,
      "avgNetPrice": 16500
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 68
    },
    "academics": {
      "acceptanceRate": 37,
      "sat25": 1260,
      "sat75": 1460,
      "act25": 27,
      "act75": 33,
      "avgGpa": 4.05
    },
    "popularMajors": [
      {
        "name": "Veterinary & Animal Science",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Agricultural & Environmental Sciences",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Biological Sciences & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Viticulture & Enology (Wine Science)",
        "category": "natural-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "research",
      "value",
      "career"
    ],
    "highlights": [
      "Ranked #1 in the world for veterinary medicine and agriculture",
      "Known as the Bicycle Capital of America with dedicated campus bike roundabouts",
      "Proximity to Sacramento state capitol and San Francisco Bay Area tech"
    ],
    "description": "A world-class agricultural, veterinary, and biological research campus in northern California, offering students a bike-friendly community and exceptional pre-med training.",
    "website": "https://ucdavis.edu",
    "founded": 1905,
    "country": "United States"
  },
  {
    "id": "ucsb",
    "name": "University of California, Santa Barbara",
    "shortName": "UC Santa Barbara",
    "slug": "ucsb",
    "city": "Santa Barbara",
    "state": "CA",
    "region": "west",
    "setting": "suburban",
    "type": "public",
    "undergradEnrollment": 23400,
    "sizeTier": "large",
    "tuition": {
      "inState": 14997,
      "outOfState": 45075,
      "avgNetPrice": 17000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 64
    },
    "academics": {
      "acceptanceRate": 26,
      "sat25": 1310,
      "sat75": 1480,
      "act25": 29,
      "act75": 34,
      "avgGpa": 4.15
    },
    "popularMajors": [
      {
        "name": "Materials Science & Chemical Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Physics (Kavli Institute)",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Economics & Accounting",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Environmental Studies",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "value",
      "career"
    ],
    "highlights": [
      "Only university in America with its own dedicated beachfront on the Pacific Ocean",
      "6 Nobel Laureates on active faculty in Physics and Chemistry",
      "College of Creative Studies (CCS) offering accelerated graduate-level research for undergrads"
    ],
    "description": "Located directly on the Pacific cliffs in Santa Barbara, UCSB balances Nobel-caliber research in quantum physics and materials science with an unmatched coastal lifestyle.",
    "website": "https://ucsb.edu",
    "founded": 1891,
    "country": "United States"
  },
  {
    "id": "cal-poly-slo",
    "name": "California Polytechnic State University, San Luis Obispo",
    "shortName": "Cal Poly SLO",
    "slug": "cal-poly-slo",
    "city": "San Luis Obispo",
    "state": "CA",
    "region": "west",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 21000,
    "sizeTier": "large",
    "tuition": {
      "inState": 10437,
      "outOfState": 26277,
      "avgNetPrice": 19000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 58
    },
    "academics": {
      "acceptanceRate": 30,
      "sat25": 1280,
      "sat75": 1450,
      "act25": 27,
      "act75": 33,
      "avgGpa": 4.08
    },
    "popularMajors": [
      {
        "name": "Mechanical & Aerospace Engineering",
        "category": "engineering",
        "rankTier": "top-10"
      },
      {
        "name": "Architecture & Environmental Design",
        "category": "arts",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & Software Engineering",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Agricultural Business & Wine",
        "category": "business",
        "rankTier": "top-10"
      },
      {
        "name": "Civil & Environmental Engineering",
        "category": "engineering",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "career",
      "value"
    ],
    "highlights": [
      "Signature \"Learn by Doing\" hands-on philosophy across all undergraduate degrees",
      "Consistently ranked #1 public master-level university in the Western US",
      "Top feeder for Apple, Google, Boeing, Tesla, and Silicon Valley engineering teams"
    ],
    "description": "Nestled on the Central Coast of California, Cal Poly SLO is prized for its \"Learn by Doing\" curriculum, graduating job-ready engineers, architects, and business innovators.",
    "website": "https://calpoly.edu",
    "founded": 1901,
    "country": "United States"
  },
  {
    "id": "univ-utah",
    "name": "University of Utah",
    "shortName": "Utah",
    "slug": "univ-utah",
    "city": "Salt Lake City",
    "state": "UT",
    "region": "west",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 26000,
    "sizeTier": "large",
    "tuition": {
      "inState": 9896,
      "outOfState": 31750,
      "avgNetPrice": 14500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 70
    },
    "academics": {
      "acceptanceRate": 89,
      "sat25": 1190,
      "sat75": 1380,
      "act25": 23,
      "act75": 30,
      "avgGpa": 3.66
    },
    "popularMajors": [
      {
        "name": "Video Game Development (EAE)",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Biomedical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Business Administration (Eccles)",
        "category": "business",
        "rankTier": "strong"
      },
      {
        "name": "Mining & Metallurgical Engineering",
        "category": "engineering",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "research",
      "value"
    ],
    "highlights": [
      "Consistently ranked #1 or #2 nationally for video game design and entertainment arts",
      "Base of the Wasatch Mountain range with direct light-rail to 7 world-class ski resorts",
      "Member of the Association of American Universities (AAU) research elite"
    ],
    "description": "The state flagship in Salt Lake City, the University of Utah leads in video game engineering, medical invention, and tech spinouts, framed by the Wasatch Mountains.",
    "website": "https://utah.edu",
    "founded": 1850,
    "country": "United States"
  },
  {
    "id": "univ-oregon",
    "name": "University of Oregon",
    "shortName": "Oregon",
    "slug": "univ-oregon",
    "city": "Eugene",
    "state": "OR",
    "region": "west",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 19500,
    "sizeTier": "large",
    "tuition": {
      "inState": 15054,
      "outOfState": 41708,
      "avgNetPrice": 19000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 74
    },
    "academics": {
      "acceptanceRate": 86,
      "sat25": 1150,
      "sat75": 1340,
      "act25": 24,
      "act75": 30,
      "avgGpa": 3.65
    },
    "popularMajors": [
      {
        "name": "Sports Product Management & Marketing (Lundquist)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Journalism & Advertising",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Architecture & Environmental Design",
        "category": "arts",
        "rankTier": "top-15"
      },
      {
        "name": "Psychology & Neuroscience",
        "category": "natural-sciences",
        "rankTier": "strong"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "sports",
      "career",
      "value"
    ],
    "highlights": [
      "Birthplace of Nike and the world capital of track & field (Hayward Field)",
      "Knight Campus for Accelerating Scientific Impact $1B bioengineering initiative",
      "Vibrant Pacific Northwest college town with towering evergreen trees"
    ],
    "description": "The flagship university of Oregon in Eugene, famed for sports business leadership, Nike design innovation, green architecture, and passionate Duck athletic culture.",
    "website": "https://uoregon.edu",
    "founded": 1876,
    "country": "United States"
  },
  {
    "id": "howard-university",
    "name": "Howard University",
    "shortName": "Howard",
    "slug": "howard-university",
    "city": "Washington",
    "state": "DC",
    "region": "mid-atlantic",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 9600,
    "sizeTier": "medium",
    "tuition": {
      "inState": 31050,
      "outOfState": 31050,
      "avgNetPrice": 22000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 84
    },
    "academics": {
      "acceptanceRate": 35,
      "sat25": 1140,
      "sat75": 1300,
      "act25": 22,
      "act75": 27,
      "avgGpa": 3.65
    },
    "popularMajors": [
      {
        "name": "Political Science & Pre-Law",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Biology & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Communications & Journalism (Cathy Hughes)",
        "category": "social-sciences",
        "rankTier": "top-10"
      },
      {
        "name": "Business Administration (School of Business)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science & Cybersecurity",
        "category": "cs",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "diversity",
      "career",
      "research",
      "value"
    ],
    "highlights": [
      "Known as \"The Mecca\": premier historically Black university in America",
      "Produces more Black doctoral degree and medical school recipients than any US institution",
      "Alumni include Vice President Kamala Harris, Thurgood Marshall, and Chadwick Boseman"
    ],
    "description": "Located in Washington, D.C., Howard University is the historic pinnacle of Black excellence, renowned for producing groundbreaking civil rights leaders, physicians, and business pioneers.",
    "website": "https://howard.edu",
    "founded": 1867,
    "country": "United States"
  },
  {
    "id": "spelman-college",
    "name": "Spelman College",
    "shortName": "Spelman",
    "slug": "spelman-college",
    "city": "Atlanta",
    "state": "GA",
    "region": "south",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 2300,
    "sizeTier": "small",
    "tuition": {
      "inState": 31630,
      "outOfState": 31630,
      "avgNetPrice": 24000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 88
    },
    "academics": {
      "acceptanceRate": 28,
      "sat25": 1130,
      "sat75": 1280,
      "act25": 22,
      "act75": 27,
      "avgGpa": 3.75
    },
    "popularMajors": [
      {
        "name": "Biology & Pre-Medical Studies",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Psychology",
        "category": "social-sciences",
        "rankTier": "top-10"
      },
      {
        "name": "Political Science & International Relations",
        "category": "social-sciences",
        "rankTier": "top-10"
      },
      {
        "name": "Computer & Information Sciences",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Economics & Mathematics",
        "category": "social-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "diversity",
      "career",
      "value"
    ],
    "highlights": [
      "Consistently ranked #1 Historically Black College in the United States by U.S. News",
      "Top producer of Black women who earn PhDs in STEM fields nationwide",
      "Member of the Atlanta University Center (AUC) consortium with Morehouse and Clark Atlanta"
    ],
    "description": "A global leader in the education of women of African descent, Spelman College in Atlanta empowers scholars to lead change through academic excellence, sisterhood, and ethical leadership.",
    "website": "https://spelman.edu",
    "founded": 1881,
    "country": "United States"
  },
  {
    "id": "univ-alabama",
    "name": "University of Alabama",
    "shortName": "Alabama",
    "slug": "univ-alabama",
    "city": "Tuscaloosa",
    "state": "AL",
    "region": "south",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 32000,
    "sizeTier": "large",
    "tuition": {
      "inState": 11900,
      "outOfState": 32300,
      "avgNetPrice": 20500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 78
    },
    "academics": {
      "acceptanceRate": 80,
      "sat25": 1100,
      "sat75": 1330,
      "act25": 23,
      "act75": 31,
      "avgGpa": 3.77
    },
    "popularMajors": [
      {
        "name": "Finance & Economics (Culverhouse)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Mechanical & Aerospace Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Public Relations & Advertising",
        "category": "social-sciences",
        "rankTier": "top-10"
      },
      {
        "name": "Nursing",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "sports",
      "value",
      "career"
    ],
    "highlights": [
      "Leading national enrollment of National Merit Scholars",
      "Storied Crimson Tide football dominance and electric game day traditions",
      "Generous out-of-state merit scholarships based on SAT scores and GPA"
    ],
    "description": "The senior public university in Alabama, famous for its grand Southern campus, top-tier engineering and business scholarships, and legendary athletics.",
    "website": "https://ua.edu",
    "founded": 1831,
    "country": "United States"
  },
  {
    "id": "auburn",
    "name": "Auburn University",
    "shortName": "Auburn",
    "slug": "auburn",
    "city": "Auburn",
    "state": "AL",
    "region": "south",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 25500,
    "sizeTier": "large",
    "tuition": {
      "inState": 12176,
      "outOfState": 32960,
      "avgNetPrice": 24000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 70
    },
    "academics": {
      "acceptanceRate": 44,
      "sat25": 1170,
      "sat75": 1330,
      "act25": 24,
      "act75": 30,
      "avgGpa": 3.85
    },
    "popularMajors": [
      {
        "name": "Aerospace & Mechanical Engineering (Ginn)",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Supply Chain Management (Harbert)",
        "category": "business",
        "rankTier": "top-10"
      },
      {
        "name": "Veterinary & Animal Science",
        "category": "natural-sciences",
        "rankTier": "top-10"
      },
      {
        "name": "Architecture & Industrial Design",
        "category": "arts",
        "rankTier": "top-10"
      },
      {
        "name": "Biomedical Sciences & Pre-Med",
        "category": "pre-med",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "sports",
      "career",
      "value"
    ],
    "highlights": [
      "Historic NASA pipeline with more astronaut alumni than almost any public school",
      "Toomer Corner celebration traditions and \"War Eagle\" family spirit",
      "Consistently ranked #1 happiest students in Alabama"
    ],
    "description": "A beloved land-grant institution in Auburn, Alabama, celebrated for top aerospace engineering, aviation, supply chain business, and passionate SEC community.",
    "website": "https://auburn.edu",
    "founded": 1856,
    "country": "United States"
  },
  {
    "id": "lsu",
    "name": "Louisiana State University",
    "shortName": "LSU",
    "slug": "lsu",
    "city": "Baton Rouge",
    "state": "LA",
    "region": "south",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 28500,
    "sizeTier": "large",
    "tuition": {
      "inState": 11958,
      "outOfState": 28635,
      "avgNetPrice": 16500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 82
    },
    "academics": {
      "acceptanceRate": 76,
      "sat25": 1120,
      "sat75": 1310,
      "act25": 23,
      "act75": 29,
      "avgGpa": 3.55
    },
    "popularMajors": [
      {
        "name": "Petroleum Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Finance & Real Estate (Ourso)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Coast & Environment Marine Science",
        "category": "natural-sciences",
        "rankTier": "top-10"
      },
      {
        "name": "Biological Sciences & Pre-Med",
        "category": "pre-med",
        "rankTier": "strong"
      },
      {
        "name": "Mass Communication (Manship)",
        "category": "social-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "sports",
      "career",
      "value"
    ],
    "highlights": [
      "Only university with a full-scale petroleum research oil well facility on campus",
      "Saturday Night in Death Valley football atmosphere famed across collegiate sports",
      "Renowned coastal wetlands and environmental restoration institutes"
    ],
    "description": "The flagship public university of Louisiana in Baton Rouge, distinguished by world-class petroleum engineering, coastal sciences, rich Cajun-Creole culture, and athletic glory.",
    "website": "https://lsu.edu",
    "founded": 1860,
    "country": "United States"
  },
  {
    "id": "univ-oklahoma",
    "name": "University of Oklahoma",
    "shortName": "OU",
    "slug": "univ-oklahoma",
    "city": "Norman",
    "state": "OK",
    "region": "south",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 22000,
    "sizeTier": "large",
    "tuition": {
      "inState": 12260,
      "outOfState": 29750,
      "avgNetPrice": 21500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 80
    },
    "academics": {
      "acceptanceRate": 72,
      "sat25": 1150,
      "sat75": 1330,
      "act25": 23,
      "act75": 29,
      "avgGpa": 3.66
    },
    "popularMajors": [
      {
        "name": "Meteorology & Weather Radar (National Weather Center)",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Petroleum & Energy Management (Mewbourne)",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Aviation & Aerospace Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Accounting & Finance (Price)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Health & Exercise Science",
        "category": "pre-med",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "sports",
      "research",
      "career",
      "value"
    ],
    "highlights": [
      "Home to the National Weather Center, global leader in severe storms research",
      "Top 5 undergraduate petroleum engineering and commercial aviation programs",
      "Cherokee Gothic campus architecture with vibrant student traditions"
    ],
    "description": "Located in Norman, Oklahoma, OU is a major research university famous for weather forecasting supremacy, energy engineering, aviation, and SEC athletics.",
    "website": "https://ou.edu",
    "founded": 1890,
    "country": "United States"
  },
  {
    "id": "univ-tennessee",
    "name": "University of Tennessee, Knoxville",
    "shortName": "UTK",
    "slug": "univ-tennessee",
    "city": "Knoxville",
    "state": "TN",
    "region": "south",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 27000,
    "sizeTier": "large",
    "tuition": {
      "inState": 13244,
      "outOfState": 31664,
      "avgNetPrice": 21000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 84
    },
    "academics": {
      "acceptanceRate": 46,
      "sat25": 1190,
      "sat75": 1340,
      "act25": 25,
      "act75": 31,
      "avgGpa": 4
    },
    "popularMajors": [
      {
        "name": "Supply Chain Management (Haslam)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Nuclear Engineering (Tickle)",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Kinesiology & Pre-Physical Therapy",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Mechanical & Aerospace Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Business Analytics",
        "category": "business",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "research",
      "value"
    ],
    "highlights": [
      "Direct research co-management of Oak Ridge National Laboratory (ORNL)",
      "Top 5 undergraduate supply chain management program in North America",
      "Neyland Stadium along the Tennessee River with famous Volunteer Navy"
    ],
    "description": "The state flagship in Knoxville, Tennessee, pairing top-5 supply chain and nuclear engineering with direct federal research links to Oak Ridge National Lab and passionate SEC sports.",
    "website": "https://utk.edu",
    "founded": 1794,
    "country": "United States"
  },
  {
    "id": "univ-kentucky",
    "name": "University of Kentucky",
    "shortName": "Kentucky",
    "slug": "univ-kentucky",
    "city": "Lexington",
    "state": "KY",
    "region": "south",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 22800,
    "sizeTier": "large",
    "tuition": {
      "inState": 12859,
      "outOfState": 32276,
      "avgNetPrice": 19500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 86
    },
    "academics": {
      "acceptanceRate": 95,
      "sat25": 1090,
      "sat75": 1300,
      "act25": 22,
      "act75": 29,
      "avgGpa": 3.65
    },
    "popularMajors": [
      {
        "name": "Pharmacy & Pharmaceutical Sciences",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Equine Science & Agriculture",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Finance & Marketing (Gatton)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Mechanical & Biomedical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Nursing",
        "category": "pre-med",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "sports",
      "career",
      "value"
    ],
    "highlights": [
      "Horse Capital of the World setting in Lexington with premier equine programs",
      "Top 5 national college of pharmacy and comprehensive UK Healthcare hospital system",
      "Unmatched college basketball tradition and eight NCAA national championships"
    ],
    "description": "Kentucky flagship research institution in Lexington, blending medical and pharmaceutical excellence with equine science, thriving business, and legendary basketball.",
    "website": "https://uky.edu",
    "founded": 1865,
    "country": "United States"
  },
  {
    "id": "univ-south-carolina",
    "name": "University of South Carolina",
    "shortName": "South Carolina",
    "slug": "univ-south-carolina",
    "city": "Columbia",
    "state": "SC",
    "region": "south",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 27300,
    "sizeTier": "large",
    "tuition": {
      "inState": 12688,
      "outOfState": 33928,
      "avgNetPrice": 22000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 82
    },
    "academics": {
      "acceptanceRate": 64,
      "sat25": 1170,
      "sat75": 1340,
      "act25": 25,
      "act75": 31,
      "avgGpa": 4.15
    },
    "popularMajors": [
      {
        "name": "International Business (Moore)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Hospitality & Sports Management",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Nursing",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Exercise Science & Physical Therapy",
        "category": "pre-med",
        "rankTier": "top-10"
      },
      {
        "name": "Public Health",
        "category": "pre-med",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "value"
    ],
    "highlights": [
      "Ranked #1 in the United States for Undergraduate International Business for 25+ consecutive years",
      "Historic Horseshoe brick quad dating to the founding in 1801",
      "Electric Williams-Brice Stadium \"Sandstorm\" football tradition"
    ],
    "description": "The flagship university of South Carolina in downtown Columbia, celebrated for the nation #1 undergraduate international business school and vibrant SEC athletics.",
    "website": "https://sc.edu",
    "founded": 1801,
    "country": "United States"
  },
  {
    "id": "univ-arkansas",
    "name": "University of Arkansas",
    "shortName": "Arkansas",
    "slug": "univ-arkansas",
    "city": "Fayetteville",
    "state": "AR",
    "region": "south",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 25000,
    "sizeTier": "large",
    "tuition": {
      "inState": 9656,
      "outOfState": 27410,
      "avgNetPrice": 16500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 76
    },
    "academics": {
      "acceptanceRate": 79,
      "sat25": 1100,
      "sat75": 1290,
      "act25": 22,
      "act75": 29,
      "avgGpa": 3.75
    },
    "popularMajors": [
      {
        "name": "Supply Chain & Retail Marketing (Walton)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Poultry & Agricultural Science",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Mechanical & Biomedical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Nursing",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Finance & Accounting",
        "category": "business",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "value"
    ],
    "highlights": [
      "Deep corporate endowment by the Walton Family (Walmart global headquarters nearby)",
      "Top 5 national undergraduate supply chain management program",
      "Ozark Mountains natural beauty with world-class mountain biking trails"
    ],
    "description": "Nestled in the picturesque Ozarks in Fayetteville, Arkansas, U of A is an economic engine for Northwest Arkansas with premier retail, supply chain, and business programs.",
    "website": "https://uark.edu",
    "founded": 1871,
    "country": "United States"
  },
  {
    "id": "univ-iowa",
    "name": "University of Iowa",
    "shortName": "Iowa",
    "slug": "univ-iowa",
    "city": "Iowa City",
    "state": "IA",
    "region": "midwest",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 21600,
    "sizeTier": "large",
    "tuition": {
      "inState": 10353,
      "outOfState": 32316,
      "avgNetPrice": 17500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 74
    },
    "academics": {
      "acceptanceRate": 86,
      "sat25": 1140,
      "sat75": 1330,
      "act25": 22,
      "act75": 29,
      "avgGpa": 3.78
    },
    "popularMajors": [
      {
        "name": "Creative Writing & English (Writers' Workshop)",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Nursing",
        "category": "pre-med",
        "rankTier": "top-10"
      },
      {
        "name": "Finance & Business Analytics (Tippie)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Speech Pathology & Audiology",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Biomedical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "research",
      "value"
    ],
    "highlights": [
      "UNESCO City of Literature home to the world-famous Iowa Writers Workshop",
      "Heartwarming \"Kinnick Wave\" tradition to patients in the adjacent Children Hospital",
      "Top 10 national nursing and audiology programs"
    ],
    "description": "The state flagship in Iowa City, famed worldwide for the Iowa Writers Workshop, an elite university medical center, and Big Ten sports tradition.",
    "website": "https://uiowa.edu",
    "founded": 1847,
    "country": "United States"
  },
  {
    "id": "iowa-state",
    "name": "Iowa State University",
    "shortName": "Iowa State",
    "slug": "iowa-state",
    "city": "Ames",
    "state": "IA",
    "region": "midwest",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 25000,
    "sizeTier": "large",
    "tuition": {
      "inState": 10133,
      "outOfState": 26643,
      "avgNetPrice": 16000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 76
    },
    "academics": {
      "acceptanceRate": 90,
      "sat25": 1100,
      "sat75": 1330,
      "act25": 21,
      "act75": 28,
      "avgGpa": 3.7
    },
    "popularMajors": [
      {
        "name": "Aerospace & Mechanical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Agricultural Engineering & Agronomy",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Veterinary Medicine",
        "category": "natural-sciences",
        "rankTier": "top-10"
      },
      {
        "name": "Software Engineering & Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Architecture",
        "category": "arts",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "research",
      "value"
    ],
    "highlights": [
      "Birthplace of the electronic digital computer (the Atanasoff-Berry Computer, 1939)",
      "Home to Ames Laboratory, a US Department of Energy national laboratory",
      "Lush 1,900-acre central campus consistently named one of the nation most beautiful"
    ],
    "description": "A powerhouse STEM and agricultural research institution in Ames, Iowa, renowned for graduating in-demand engineers, computer scientists, and veterinary leaders.",
    "website": "https://iastate.edu",
    "founded": 1858,
    "country": "United States"
  },
  {
    "id": "univ-kansas",
    "name": "University of Kansas",
    "shortName": "KU",
    "slug": "univ-kansas",
    "city": "Lawrence",
    "state": "KS",
    "region": "midwest",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 19000,
    "sizeTier": "large",
    "tuition": {
      "inState": 11760,
      "outOfState": 29412,
      "avgNetPrice": 19000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 74
    },
    "academics": {
      "acceptanceRate": 88,
      "sat25": 1090,
      "sat75": 1310,
      "act25": 22,
      "act75": 29,
      "avgGpa": 3.66
    },
    "popularMajors": [
      {
        "name": "Pharmacy & Drug Design",
        "category": "pre-med",
        "rankTier": "top-10"
      },
      {
        "name": "Aerospace & Petroleum Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Journalism & Strategic Communication",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Finance & Accounting",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Special Education & Teaching",
        "category": "social-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "sports",
      "career",
      "value"
    ],
    "highlights": [
      "Birthplace of college basketball: founded by Dr. James Naismith in 1898",
      "Allen Fieldhouse: universally hailed as the loudest basketball arena in sports history",
      "Scenic Mount Oread hilltop campus in quintessential college town Lawrence"
    ],
    "description": "The flagship research university of Kansas in Lawrence, celebrated for collegiate basketball royalty, elite pharmaceutical research, and aerospace innovation.",
    "website": "https://ku.edu",
    "founded": 1865,
    "country": "United States"
  },
  {
    "id": "mizzou",
    "name": "University of Missouri",
    "shortName": "Mizzou",
    "slug": "mizzou",
    "city": "Columbia",
    "state": "MO",
    "region": "midwest",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 23600,
    "sizeTier": "large",
    "tuition": {
      "inState": 11956,
      "outOfState": 31732,
      "avgNetPrice": 17500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 80
    },
    "academics": {
      "acceptanceRate": 79,
      "sat25": 1120,
      "sat75": 1320,
      "act25": 23,
      "act75": 29,
      "avgGpa": 3.65
    },
    "popularMajors": [
      {
        "name": "Journalism (Missouri School of Journalism)",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Health Sciences & Nursing",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Accountancy (Trulaske)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Mechanical & Civil Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Agriculture & Plant Science",
        "category": "natural-sciences",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "value"
    ],
    "highlights": [
      "Home to the world first and most prestigious journalism school (founded 1908)",
      "Operates the highest-power university research reactor in the Western Hemisphere",
      "Historic quad with the iconic Columns remaining from Academic Hall fire in 1892"
    ],
    "description": "The flagship campus of Missouri in Columbia, globally celebrated for the Missouri Method of hands-on journalism, powerhouse healthcare, and SEC sports tradition.",
    "website": "https://missouri.edu",
    "founded": 1839,
    "country": "United States"
  },
  {
    "id": "univ-arizona",
    "name": "University of Arizona",
    "shortName": "UArizona",
    "slug": "univ-arizona",
    "city": "Tucson",
    "state": "AZ",
    "region": "west",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 39000,
    "sizeTier": "large",
    "tuition": {
      "inState": 13200,
      "outOfState": 39600,
      "avgNetPrice": 16500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 84
    },
    "academics": {
      "acceptanceRate": 87,
      "sat25": 1120,
      "sat75": 1340,
      "act25": 21,
      "act75": 29,
      "avgGpa": 3.6
    },
    "popularMajors": [
      {
        "name": "Astronomy & Astrophysics (Steward Observatory)",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Optical Sciences (Wyant College)",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Management Information Systems (Eller)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Planetary Sciences & Space Exploration",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Nursing & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "sports",
      "diversity",
      "value"
    ],
    "highlights": [
      "#1 public university recipient of NASA research grants in the nation",
      "Led NASA OSIRIS-REx asteroid sample return mission",
      "Eller MIS program ranked top 5 nationally for over 30 consecutive years"
    ],
    "description": "A major public research university in sunny Tucson, Arizona, recognized globally as the world capital of space astronomy, optical engineering, and planetary science.",
    "website": "https://arizona.edu",
    "founded": 1885,
    "country": "United States"
  },
  {
    "id": "oregon-state",
    "name": "Oregon State University",
    "shortName": "Oregon State",
    "slug": "oregon-state",
    "city": "Corvallis",
    "state": "OR",
    "region": "west",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 26000,
    "sizeTier": "large",
    "tuition": {
      "inState": 13191,
      "outOfState": 34386,
      "avgNetPrice": 20000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 75
    },
    "academics": {
      "acceptanceRate": 83,
      "sat25": 1110,
      "sat75": 1330,
      "act25": 21,
      "act75": 28,
      "avgGpa": 3.6
    },
    "popularMajors": [
      {
        "name": "Forestry & Wood Science",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Oceanography & Marine Biology",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & AI",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Robotics & Mechanical Engineering",
        "category": "engineering",
        "rankTier": "top-10"
      },
      {
        "name": "Agricultural Sciences",
        "category": "natural-sciences",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "research",
      "value",
      "career"
    ],
    "highlights": [
      "One of only three universities in America with Land, Sea, Space, and Sun Grant designations",
      "Top 3 forestry and marine conservation research program in the world",
      "Corvallis consistently ranked one of the safest and greenest college towns in the US"
    ],
    "description": "A premier public research powerhouse in the Willamette Valley of Oregon, leading global efforts in clean technology, forestry, oceanic science, and robotics.",
    "website": "https://oregonstate.edu",
    "founded": 1868,
    "country": "United States"
  },
  {
    "id": "wsu",
    "name": "Washington State University",
    "shortName": "WSU",
    "slug": "wsu",
    "city": "Pullman",
    "state": "WA",
    "region": "west",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 24000,
    "sizeTier": "large",
    "tuition": {
      "inState": 12701,
      "outOfState": 28437,
      "avgNetPrice": 17500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 77
    },
    "academics": {
      "acceptanceRate": 83,
      "sat25": 1040,
      "sat75": 1250,
      "act25": 20,
      "act75": 27,
      "avgGpa": 3.45
    },
    "popularMajors": [
      {
        "name": "Agricultural & Food Science",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Veterinary Medicine",
        "category": "natural-sciences",
        "rankTier": "top-10"
      },
      {
        "name": "Mechanical & Power Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Communications (Murrow College)",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Business Administration (Carson)",
        "category": "business",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "sports",
      "value",
      "career"
    ],
    "highlights": [
      "Edward R. Murrow College of Communication famed for broadcast journalism leadership",
      "Rolling hills of the Palouse offer a true self-contained residential college-town experience",
      "Fierce Cougar school spirit and lifelong alumni loyalty (\"Cougs Help Cougs\")"
    ],
    "description": "The land-grant university of Washington State in the Palouse region, renowned for agricultural breakthroughs, clean power engineering, broadcast journalism, and spirited alumni.",
    "website": "https://wsu.edu",
    "founded": 1890,
    "country": "United States"
  },
  {
    "id": "stony-brook",
    "name": "Stony Brook University (SUNY)",
    "shortName": "Stony Brook",
    "slug": "stony-brook",
    "city": "Stony Brook",
    "state": "NY",
    "region": "northeast",
    "setting": "suburban",
    "type": "public",
    "undergradEnrollment": 18000,
    "sizeTier": "large",
    "tuition": {
      "inState": 10560,
      "outOfState": 30350,
      "avgNetPrice": 15500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 79
    },
    "academics": {
      "acceptanceRate": 49,
      "sat25": 1320,
      "sat75": 1480,
      "act25": 29,
      "act75": 34,
      "avgGpa": 3.9
    },
    "popularMajors": [
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Applied Mathematics & Statistics",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Biochemistry & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-10"
      },
      {
        "name": "Physics & Astronomy",
        "category": "natural-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Marine & Atmospheric Sciences",
        "category": "natural-sciences",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "research",
      "value",
      "diversity",
      "career"
    ],
    "highlights": [
      "Flagship institution of the State University of New York (SUNY) system",
      "Co-manages Brookhaven National Laboratory for the US Department of Energy",
      "Inventor of magnetic resonance imaging (MRI) technology on campus"
    ],
    "description": "A premier public research powerhouse on Long Island North Shore, Stony Brook is a designated SUNY flagship celebrated for math, physics, computing, and social mobility.",
    "website": "https://stonybrook.edu",
    "founded": 1957,
    "country": "United States"
  },
  {
    "id": "binghamton",
    "name": "Binghamton University (SUNY)",
    "shortName": "Binghamton",
    "slug": "binghamton",
    "city": "Binghamton",
    "state": "NY",
    "region": "northeast",
    "setting": "suburban",
    "type": "public",
    "undergradEnrollment": 14400,
    "sizeTier": "medium",
    "tuition": {
      "inState": 10464,
      "outOfState": 29654,
      "avgNetPrice": 17000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 72
    },
    "academics": {
      "acceptanceRate": 42,
      "sat25": 1330,
      "sat75": 1480,
      "act25": 29,
      "act75": 33,
      "avgGpa": 3.92
    },
    "popularMajors": [
      {
        "name": "Accounting & Finance (School of Management)",
        "category": "business",
        "rankTier": "top-10"
      },
      {
        "name": "Computer Science & Software",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Integrative Neuroscience & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-10"
      },
      {
        "name": "Industrial & Systems Engineering (Watson)",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "value"
    ],
    "highlights": [
      "Widely hailed as the \"Premier Public Ivy of the Northeast\"",
      "#1 feeder public school to Big 4 accounting firms and NYC financial desks in New York",
      "Inventor of the lithium-ion battery (Nobel Laureate M. Stanley Whittingham on faculty)"
    ],
    "description": "A distinguished SUNY flagship in upstate New York, renowned for premier accounting and business, elite pre-med outcomes, and unbeatable public university value.",
    "website": "https://binghamton.edu",
    "founded": 1946,
    "country": "United States"
  },
  {
    "id": "hamilton",
    "name": "Hamilton College",
    "shortName": "Hamilton",
    "slug": "hamilton",
    "city": "Clinton",
    "state": "NY",
    "region": "northeast",
    "setting": "rural",
    "type": "private",
    "undergradEnrollment": 2000,
    "sizeTier": "small",
    "tuition": {
      "inState": 65110,
      "outOfState": 65110,
      "avgNetPrice": 24000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 51
    },
    "academics": {
      "acceptanceRate": 11.8,
      "sat25": 1430,
      "sat75": 1520,
      "act25": 32,
      "act75": 34,
      "avgGpa": 3.9
    },
    "popularMajors": [
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-10"
      },
      {
        "name": "Literature & Creative Writing",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Government & Public Policy",
        "category": "social-sciences",
        "rankTier": "top-10"
      },
      {
        "name": "Mathematics & Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Psychology & Neuroscience",
        "category": "natural-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "value",
      "research",
      "career"
    ],
    "highlights": [
      "Open curriculum with no distribution requirements: students choose every class",
      "Renowned \"Know Thyself\" focus on oral communication and clear analytical writing",
      "Need-blind admissions with full demonstrated need met without loans"
    ],
    "description": "Perched on College Hill in central New York, Hamilton is famous for its open curriculum, intensive writing and public speaking mastery, and loyal Wall Street alumni network.",
    "website": "https://hamilton.edu",
    "founded": 1793,
    "country": "United States"
  },
  {
    "id": "colgate",
    "name": "Colgate University",
    "shortName": "Colgate",
    "slug": "colgate",
    "city": "Hamilton",
    "state": "NY",
    "region": "northeast",
    "setting": "rural",
    "type": "private",
    "undergradEnrollment": 3200,
    "sizeTier": "small",
    "tuition": {
      "inState": 67024,
      "outOfState": 67024,
      "avgNetPrice": 25500
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 48
    },
    "academics": {
      "acceptanceRate": 12,
      "sat25": 1420,
      "sat75": 1520,
      "act25": 32,
      "act75": 34,
      "avgGpa": 3.92
    },
    "popularMajors": [
      {
        "name": "Economics & Finance",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Political Science & International Relations",
        "category": "social-sciences",
        "rankTier": "top-10"
      },
      {
        "name": "Biology & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "History & Art History",
        "category": "humanities",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "value"
    ],
    "highlights": [
      "Ranked #1 most beautiful campus in America by Princeton Review",
      "Rare liberal arts college competing in NCAA Division 1 athletics (Patriot League)",
      "Colgate Commitment: eliminates tuition for families earning under $80k"
    ],
    "description": "A picturesque liberal arts college in upstate New York, blending intense intellectual inquiry with Division 1 athletics, stunning scenery, and powerhouse executive alumni.",
    "website": "https://colgate.edu",
    "founded": 1819,
    "country": "United States"
  },
  {
    "id": "bates",
    "name": "Bates College",
    "shortName": "Bates",
    "slug": "bates",
    "city": "Lewiston",
    "state": "ME",
    "region": "northeast",
    "setting": "college-town",
    "type": "private",
    "undergradEnrollment": 1800,
    "sizeTier": "small",
    "tuition": {
      "inState": 63478,
      "outOfState": 63478,
      "avgNetPrice": 26000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 49
    },
    "academics": {
      "acceptanceRate": 13,
      "sat25": 1390,
      "sat75": 1500,
      "act25": 31,
      "act75": 34,
      "avgGpa": 3.88
    },
    "popularMajors": [
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Politics & Rhetoric",
        "category": "social-sciences",
        "rankTier": "top-10"
      },
      {
        "name": "Environmental Studies",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Biological Sciences & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Psychology & Neuroscience",
        "category": "natural-sciences",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "value"
    ],
    "highlights": [
      "First coeducational college in New England (founded by abolitionists in 1855)",
      "Every student completes a year-long senior thesis project",
      "Short Term month in May for immersive off-campus research and creative work"
    ],
    "description": "A historic, egalitarian liberal arts college in Lewiston, Maine, celebrated for senior thesis scholarship, a vibrant Short Term semester, and an unpretentious, outdoorsy community.",
    "website": "https://bates.edu",
    "founded": 1855,
    "country": "United States"
  },
  {
    "id": "colby",
    "name": "Colby College",
    "shortName": "Colby",
    "slug": "colby",
    "city": "Waterville",
    "state": "ME",
    "region": "northeast",
    "setting": "rural",
    "type": "private",
    "undergradEnrollment": 2300,
    "sizeTier": "small",
    "tuition": {
      "inState": 66000,
      "outOfState": 66000,
      "avgNetPrice": 20000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 52
    },
    "academics": {
      "acceptanceRate": 7,
      "sat25": 1420,
      "sat75": 1530,
      "act25": 32,
      "act75": 35,
      "avgGpa": 3.93
    },
    "popularMajors": [
      {
        "name": "Government & International Relations",
        "category": "social-sciences",
        "rankTier": "top-10"
      },
      {
        "name": "Economics & Financial Markets",
        "category": "business",
        "rankTier": "top-10"
      },
      {
        "name": "Computational Biology & AI (Davis Institute)",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Environmental Policy",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Art History & Museum Studies",
        "category": "arts",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "research",
      "value",
      "career"
    ],
    "highlights": [
      "First liberal arts college to establish a dedicated AI institute (Davis Institute for AI)",
      "Historic $750M+ investment in campus, arts center, and downtown revitalization",
      "Full financial aid meets 100% of demonstrated need with zero student loans"
    ],
    "description": "Set on Mayflower Hill in central Maine, Colby is one of the nation most dynamic liberal arts colleges, leading the way in undergraduate artificial intelligence, ecology, and zero-debt aid.",
    "website": "https://colby.edu",
    "founded": 1813,
    "country": "United States"
  },
  {
    "id": "wesleyan",
    "name": "Wesleyan University",
    "shortName": "Wesleyan",
    "slug": "wesleyan",
    "city": "Middletown",
    "state": "CT",
    "region": "northeast",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 3250,
    "sizeTier": "small",
    "tuition": {
      "inState": 66716,
      "outOfState": 66716,
      "avgNetPrice": 24000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 50
    },
    "academics": {
      "acceptanceRate": 14,
      "sat25": 1440,
      "sat75": 1530,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.91
    },
    "popularMajors": [
      {
        "name": "Film Studies & Cinema (Jeanine Basinger Center)",
        "category": "arts",
        "rankTier": "top-5"
      },
      {
        "name": "College of Social Studies (CSS)",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Neuroscience & Behavior",
        "category": "natural-sciences",
        "rankTier": "top-10"
      },
      {
        "name": "Molecular Biology & Biochemistry",
        "category": "pre-med",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "diversity",
      "career",
      "value"
    ],
    "highlights": [
      "Renowned film studies program producing Hollywood top directors, producers, and showrunners",
      "Member of the historic \"Little Three\" athletic and academic conference with Williams and Amherst",
      "Open curriculum allowing students to build interdisciplinary concentrations"
    ],
    "description": "A storied liberal arts powerhouse in Middletown, Connecticut, renowned for legendary film and theater, fearless progressive creativity, and rigorous intellectual independence.",
    "website": "https://wesleyan.edu",
    "founded": 1831,
    "country": "United States"
  },
  {
    "id": "kenyon",
    "name": "Kenyon College",
    "shortName": "Kenyon",
    "slug": "kenyon",
    "city": "Gambier",
    "state": "OH",
    "region": "midwest",
    "setting": "rural",
    "type": "private",
    "undergradEnrollment": 1900,
    "sizeTier": "small",
    "tuition": {
      "inState": 66490,
      "outOfState": 66490,
      "avgNetPrice": 32000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 58
    },
    "academics": {
      "acceptanceRate": 34,
      "sat25": 1370,
      "sat75": 1490,
      "act25": 31,
      "act75": 34,
      "avgGpa": 3.86
    },
    "popularMajors": [
      {
        "name": "English & Creative Writing (Kenyon Review)",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Political Science & Law",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Drama & Theater",
        "category": "arts",
        "rankTier": "top-5"
      },
      {
        "name": "Biology & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Psychology",
        "category": "natural-sciences",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "research",
      "value"
    ],
    "highlights": [
      "The Writers College: home to the internationally acclaimed Kenyon Review literary magazine",
      "Middle Path: famous central campus tree-lined gravel promenade connecting college life",
      "Unmatched NCAA Division 3 swimming dynasty with over 60 national championships"
    ],
    "description": "Perched on a forested hill in Gambier, Ohio, Kenyon is America premier college for writers, literary scholars, and creative thinkers, steeped in classic Midwestern warmth.",
    "website": "https://kenyon.edu",
    "founded": 1824,
    "country": "United States"
  },
  {
    "id": "barnard",
    "name": "Barnard College",
    "shortName": "Barnard",
    "slug": "barnard",
    "city": "New York",
    "state": "NY",
    "region": "northeast",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 3000,
    "sizeTier": "small",
    "tuition": {
      "inState": 64078,
      "outOfState": 64078,
      "avgNetPrice": 28000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 50
    },
    "academics": {
      "acceptanceRate": 8,
      "sat25": 1450,
      "sat75": 1540,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.93
    },
    "popularMajors": [
      {
        "name": "Economics & Political Science",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "English & Creative Writing",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Neuroscience & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-10"
      },
      {
        "name": "Computer Science (via Columbia)",
        "category": "cs",
        "rankTier": "top-10"
      },
      {
        "name": "Dance & Theater",
        "category": "arts",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "diversity",
      "career",
      "value"
    ],
    "highlights": [
      "Unique partnership with Columbia University: full cross-registration, clubs, and athletics",
      "Located in Morningside Heights in Manhattan with immediate subway access to all of NYC",
      "Distinguished women leadership institute with world-class faculty"
    ],
    "description": "A preeminent liberal arts college for women affiliated with Columbia University, offering the close-knit intimacy of a small college with the boundless resources of New York City.",
    "website": "https://barnard.edu",
    "founded": 1889,
    "country": "United States"
  },
  {
    "id": "richmond",
    "name": "University of Richmond",
    "shortName": "Richmond",
    "slug": "richmond",
    "city": "Richmond",
    "state": "VA",
    "region": "south",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 3150,
    "sizeTier": "small",
    "tuition": {
      "inState": 62600,
      "outOfState": 62600,
      "avgNetPrice": 24000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 65
    },
    "academics": {
      "acceptanceRate": 24,
      "sat25": 1370,
      "sat75": 1490,
      "act25": 31,
      "act75": 34,
      "avgGpa": 3.87
    },
    "popularMajors": [
      {
        "name": "Leadership Studies (Jepson)",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Finance & Marketing (Robins)",
        "category": "business",
        "rankTier": "top-10"
      },
      {
        "name": "Biology & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Political Science & Law",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "value",
      "sports"
    ],
    "highlights": [
      "The Richmond Guarantee: $4,000 summer fellowship for every student unpaid internship or research",
      "Jepson School of Leadership Studies: first school of leadership in the world",
      "Picturesque 350-acre red-brick collegiate Gothic campus around Westhampton Lake"
    ],
    "description": "A distinguished private university in Virginia capital, combining premier business and leadership schools with guaranteed internship funding and Division 1 athletics.",
    "website": "https://richmond.edu",
    "founded": 1830,
    "country": "United States"
  },
  {
    "id": "morehouse-college",
    "name": "Morehouse College",
    "shortName": "Morehouse",
    "slug": "morehouse-college",
    "city": "Atlanta",
    "state": "GA",
    "region": "south",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 2200,
    "sizeTier": "small",
    "tuition": {
      "inState": 29498,
      "outOfState": 29498,
      "avgNetPrice": 32000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 90
    },
    "academics": {
      "acceptanceRate": 60,
      "sat25": 1060,
      "sat75": 1220,
      "act25": 20,
      "act75": 26,
      "avgGpa": 3.5
    },
    "popularMajors": [
      {
        "name": "Business Administration & Finance",
        "category": "business",
        "rankTier": "top-10"
      },
      {
        "name": "Biology & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Political Science & Pre-Law",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & Software",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Psychology",
        "category": "social-sciences",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "diversity",
      "career",
      "value"
    ],
    "highlights": [
      "The only historically Black men liberal arts college in the United States",
      "Alma mater of Dr. Martin Luther King Jr., Spike Lee, and Samuel L. Jackson",
      "Top producer of Black male Rhodes Scholars and medical school enrollees"
    ],
    "description": "An iconic historically Black men liberal arts institution in Atlanta, Georgia, dedicated to developing men with disciplined minds for lives of leadership and service.",
    "website": "https://morehouse.edu",
    "founded": 1867,
    "country": "United States"
  },
  {
    "id": "hampton-university",
    "name": "Hampton University",
    "shortName": "Hampton",
    "slug": "hampton-university",
    "city": "Hampton",
    "state": "VA",
    "region": "south",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 3300,
    "sizeTier": "small",
    "tuition": {
      "inState": 29772,
      "outOfState": 29772,
      "avgNetPrice": 28000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 85
    },
    "academics": {
      "acceptanceRate": 74,
      "sat25": 1040,
      "sat75": 1200,
      "act25": 19,
      "act75": 25,
      "avgGpa": 3.4
    },
    "popularMajors": [
      {
        "name": "Nursing & Health Care Administration",
        "category": "pre-med",
        "rankTier": "top-10"
      },
      {
        "name": "Aviation & Flight Education",
        "category": "engineering",
        "rankTier": "top-10"
      },
      {
        "name": "Business Administration & Accounting",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Journalism & Mass Communications",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Atmospheric & Planetary Sciences",
        "category": "natural-sciences",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "diversity",
      "career",
      "research",
      "value"
    ],
    "highlights": [
      "Waterfront campus on the Hampton River with private flight training airport",
      "First HBCU to lead a 100% NASA satellite mission (AIM satellite)",
      "Home to the historic Emancipation Oak, site of first Southern reading of the Emancipation Proclamation"
    ],
    "description": "A prestigious waterfront HBCU in Hampton, Virginia, celebrated for aerospace research, flight training, exemplary nursing, and a proud heritage of Black achievement.",
    "website": "https://hamptonu.edu",
    "founded": 1868,
    "country": "United States"
  },
  {
    "id": "famu",
    "name": "Florida A&M University",
    "shortName": "FAMU",
    "slug": "famu",
    "city": "Tallahassee",
    "state": "FL",
    "region": "south",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 7400,
    "sizeTier": "medium",
    "tuition": {
      "inState": 5785,
      "outOfState": 17725,
      "avgNetPrice": 12000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 92
    },
    "academics": {
      "acceptanceRate": 33,
      "sat25": 1050,
      "sat75": 1180,
      "act25": 20,
      "act75": 25,
      "avgGpa": 3.7
    },
    "popularMajors": [
      {
        "name": "Pharmacy & Pharmaceutical Sciences",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Business Administration (SBI)",
        "category": "business",
        "rankTier": "top-10"
      },
      {
        "name": "Engineering (FAMU-FSU Joint College)",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Journalism & Graphic Communication",
        "category": "arts",
        "rankTier": "top-10"
      },
      {
        "name": "Biology & Pre-Medicine",
        "category": "pre-med",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "diversity",
      "value",
      "sports",
      "career"
    ],
    "highlights": [
      "Consistently ranked the #1 Public Historically Black University in America",
      "FAMU-FSU College of Engineering: unique joint engineering powerhouse with Tier-1 labs",
      "The legendary \"Marching 100\" band, globally recognized for musical spectacle"
    ],
    "description": "The highest-ranked public HBCU in the United States in Tallahassee, Florida, famous for producing top Black pharmacists and engineers, unmatched band culture, and extraordinary affordability.",
    "website": "https://famu.edu",
    "founded": 1887,
    "country": "United States"
  },
  {
    "id": "william-and-mary",
    "name": "College of William & Mary",
    "shortName": "William & Mary",
    "slug": "william-and-mary",
    "city": "Williamsburg",
    "state": "VA",
    "region": "south",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 6500,
    "sizeTier": "medium",
    "tuition": {
      "inState": 24500,
      "outOfState": 49500,
      "avgNetPrice": 21000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 62
    },
    "academics": {
      "acceptanceRate": 33,
      "sat25": 1370,
      "sat75": 1510,
      "act25": 31,
      "act75": 34,
      "avgGpa": 4.2
    },
    "popularMajors": [
      {
        "name": "Government & International Relations",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "History & American Studies",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Biology & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Finance & Business (Mason)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "research",
      "value",
      "career"
    ],
    "highlights": [
      "Second oldest institution of higher learning in America (chartered 1693)",
      "Alma mater of three US Presidents (Jefferson, Monroe, Tyler)",
      "Public Ivy with undergraduate research opportunities rivaling top private LACs"
    ],
    "description": "A historic Public Ivy in Williamsburg, Virginia, renowned for undergraduate research, government leadership, and centuries of intellectual excellence.",
    "website": "https://wm.edu",
    "founded": 1693,
    "country": "United States"
  },
  {
    "id": "miami-ohio",
    "name": "Miami University",
    "shortName": "Miami (OH)",
    "slug": "miami-ohio",
    "city": "Oxford",
    "state": "OH",
    "region": "midwest",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 16500,
    "sizeTier": "large",
    "tuition": {
      "inState": 17800,
      "outOfState": 40200,
      "avgNetPrice": 23000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 75
    },
    "academics": {
      "acceptanceRate": 74,
      "sat25": 1190,
      "sat75": 1390,
      "act25": 25,
      "act75": 31,
      "avgGpa": 3.85
    },
    "popularMajors": [
      {
        "name": "Finance & Accountancy (Farmer)",
        "category": "business",
        "rankTier": "top-10"
      },
      {
        "name": "Marketing & Supply Chain",
        "category": "business",
        "rankTier": "top-10"
      },
      {
        "name": "Mechanical & Biomedical Engineering",
        "category": "engineering",
        "rankTier": "strong"
      },
      {
        "name": "Interactive Media Studies & Games",
        "category": "arts",
        "rankTier": "top-15"
      },
      {
        "name": "Zoology & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "value"
    ],
    "highlights": [
      "Original \"Public Ivy\" recognized for world-class undergraduate teaching",
      "Farmer School of Business with high Wall Street and Chicago investment bank placement",
      "Idyllic red-brick Georgian campus in picturesque Oxford, Ohio"
    ],
    "description": "An acclaimed public university in southwest Ohio, celebrated for an undergraduate-first teaching focus, premier business school, and quintessential college town atmosphere.",
    "website": "https://miamioh.edu",
    "founded": 1809,
    "country": "United States"
  },
  {
    "id": "drexel",
    "name": "Drexel University",
    "shortName": "Drexel",
    "slug": "drexel",
    "city": "Philadelphia",
    "state": "PA",
    "region": "mid-atlantic",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 13500,
    "sizeTier": "medium",
    "tuition": {
      "inState": 58965,
      "outOfState": 58965,
      "avgNetPrice": 36000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 85
    },
    "academics": {
      "acceptanceRate": 77,
      "sat25": 1220,
      "sat75": 1410,
      "act25": 26,
      "act75": 32,
      "avgGpa": 3.75
    },
    "popularMajors": [
      {
        "name": "Nursing & Health Professions",
        "category": "pre-med",
        "rankTier": "top-10"
      },
      {
        "name": "Mechanical & Electrical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science & Software",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Finance & Business Analytics (LeBow)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Animation & Visual Effects (Westphal)",
        "category": "arts",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "career",
      "research"
    ],
    "highlights": [
      "Top 3 cooperative education program: up to 18 months of paid full-time industry work",
      "University City location adjacent to UPenn with direct Philadelphia center city access",
      "Westphal College ranked top 10 for game design, graphic design, and animation"
    ],
    "description": "A forward-thinking research university in Philadelphia, world-famous for its immersive 6-month paid co-op curriculum that launches graduates directly into corporate careers.",
    "website": "https://drexel.edu",
    "founded": 1891,
    "country": "United States"
  },
  {
    "id": "cincinnati",
    "name": "University of Cincinnati",
    "shortName": "Cincinnati",
    "slug": "cincinnati",
    "city": "Cincinnati",
    "state": "OH",
    "region": "midwest",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 30000,
    "sizeTier": "large",
    "tuition": {
      "inState": 13176,
      "outOfState": 28510,
      "avgNetPrice": 19500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 78
    },
    "academics": {
      "acceptanceRate": 85,
      "sat25": 1160,
      "sat75": 1370,
      "act25": 23,
      "act75": 29,
      "avgGpa": 3.7
    },
    "popularMajors": [
      {
        "name": "Industrial Design & Architecture (DAAP)",
        "category": "arts",
        "rankTier": "top-5"
      },
      {
        "name": "Mechanical & Aerospace Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Nursing & Pre-Medicine",
        "category": "pre-med",
        "rankTier": "top-10"
      },
      {
        "name": "Finance & Operations (Lindner)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Criminal Justice",
        "category": "social-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "value"
    ],
    "highlights": [
      "Birthplace of cooperative education (co-op) in 1906: students earn $75M+ annually",
      "DAAP (College of Design, Architecture, Art, and Planning) globally ranked top 5",
      "State-of-the-art campus designed by renowned architects (Gehry, Graves, Eisenman)"
    ],
    "description": "A premier public research powerhouse in Cincinnati, Ohio, famed for inventing collegiate cooperative education and hosting one of the world highest-ranked design colleges.",
    "website": "https://uc.edu",
    "founded": 1819,
    "country": "United States"
  },
  {
    "id": "sjsu",
    "name": "San Jose State University",
    "shortName": "San Jose State",
    "slug": "sjsu",
    "city": "San Jose",
    "state": "CA",
    "region": "west",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 27000,
    "sizeTier": "large",
    "tuition": {
      "inState": 7992,
      "outOfState": 19872,
      "avgNetPrice": 14500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 70
    },
    "academics": {
      "acceptanceRate": 75,
      "sat25": 1070,
      "sat75": 1310,
      "act25": 20,
      "act75": 28,
      "avgGpa": 3.55
    },
    "popularMajors": [
      {
        "name": "Computer Science & Software Engineering",
        "category": "cs",
        "rankTier": "top-10"
      },
      {
        "name": "Electrical & Computer Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Business Administration (Lucas)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Animation & Illustration",
        "category": "arts",
        "rankTier": "top-5"
      },
      {
        "name": "Nursing",
        "category": "pre-med",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "diversity",
      "value"
    ],
    "highlights": [
      "#1 supplier of engineering and software talent to Silicon Valley tech companies (Apple, Cisco, Google)",
      "Located in downtown San Jose, the capital of Silicon Valley",
      "World-class Shrunkenheadman animation alumni network at Pixar and DreamWorks"
    ],
    "description": "The founding campus of the California State University system, SJSU is the ultimate workforce engine of Silicon Valley, producing in-demand engineers and digital artists.",
    "website": "https://sjsu.edu",
    "founded": 1857,
    "country": "United States"
  },
  {
    "id": "cal-poly-pomona",
    "name": "California State Polytechnic University, Pomona",
    "shortName": "Cal Poly Pomona",
    "slug": "cal-poly-pomona",
    "city": "Pomona",
    "state": "CA",
    "region": "west",
    "setting": "suburban",
    "type": "public",
    "undergradEnrollment": 25000,
    "sizeTier": "large",
    "tuition": {
      "inState": 7438,
      "outOfState": 19318,
      "avgNetPrice": 13000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 74
    },
    "academics": {
      "acceptanceRate": 60,
      "sat25": 1060,
      "sat75": 1290,
      "act25": 20,
      "act75": 27,
      "avgGpa": 3.6
    },
    "popularMajors": [
      {
        "name": "Civil & Mechanical Engineering",
        "category": "engineering",
        "rankTier": "top-10"
      },
      {
        "name": "Hospitality Management (Collins)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Architecture & Environmental Design",
        "category": "arts",
        "rankTier": "top-10"
      },
      {
        "name": "Animal Science & Agriculture",
        "category": "natural-sciences",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "career",
      "value",
      "diversity"
    ],
    "highlights": [
      "Signature polytechnic \"Learn by Doing\" hands-on philosophy",
      "Collins College ranked among top 10 hospitality management schools in the world",
      "Top 5 national college for social mobility and ROI"
    ],
    "description": "A polytechnic university in Southern California celebrated for hands-on engineering, hospitality leadership, and high economic return on student investment.",
    "website": "https://cpp.edu",
    "founded": 1938,
    "country": "United States"
  },
  {
    "id": "ucsc",
    "name": "University of California, Santa Cruz",
    "shortName": "UC Santa Cruz",
    "slug": "ucsc",
    "city": "Santa Cruz",
    "state": "CA",
    "region": "west",
    "setting": "suburban",
    "type": "public",
    "undergradEnrollment": 17500,
    "sizeTier": "large",
    "tuition": {
      "inState": 14700,
      "outOfState": 44800,
      "avgNetPrice": 17500
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 65
    },
    "academics": {
      "acceptanceRate": 47,
      "sat25": 1200,
      "sat75": 1420,
      "act25": 26,
      "act75": 32,
      "avgGpa": 3.9
    },
    "popularMajors": [
      {
        "name": "Computer Science: Computer Game Design",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Biomolecular Engineering & Genomics",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Marine Biology & Ocean Sciences",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Film & Digital Media",
        "category": "arts",
        "rankTier": "top-15"
      },
      {
        "name": "Environmental Studies",
        "category": "natural-sciences",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "research",
      "diversity",
      "value"
    ],
    "highlights": [
      "Assembled the first working draft of the Human Genome sequence on campus (2000)",
      "Enchanted 2,000-acre coastal redwood forest campus overlooking Monterey Bay",
      "Pioneer of the first undergraduate degree in computer game design in the US"
    ],
    "description": "Perched among towering coastal redwoods above Monterey Bay, UCSC is a world leader in genomics, marine sciences, and game design with a progressive ethos.",
    "website": "https://ucsc.edu",
    "founded": 1965,
    "country": "United States"
  },
  {
    "id": "ucr",
    "name": "University of California, Riverside",
    "shortName": "UC Riverside",
    "slug": "ucr",
    "city": "Riverside",
    "state": "CA",
    "region": "west",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 23000,
    "sizeTier": "large",
    "tuition": {
      "inState": 13900,
      "outOfState": 44000,
      "avgNetPrice": 14000
    },
    "financialAid": {
      "meetsFullNeed": true,
      "needBlind": true,
      "pctReceivingAid": 75
    },
    "academics": {
      "acceptanceRate": 68,
      "sat25": 1140,
      "sat75": 1360,
      "act25": 23,
      "act75": 30,
      "avgGpa": 3.82
    },
    "popularMajors": [
      {
        "name": "Entomology & Citrus Breeding",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Biomedical Sciences & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Computer Science (Bourns)",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Business Administration",
        "category": "business",
        "rankTier": "strong"
      },
      {
        "name": "Creative Writing",
        "category": "humanities",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "diversity",
      "research",
      "value"
    ],
    "highlights": [
      "Consistently ranked #1 or #2 in the United States for Social Mobility by U.S. News",
      "World-leading entomology and agricultural biotechnology research center",
      "Direct-admit medical pathway through the UCR School of Medicine"
    ],
    "description": "The nation premier engine of social mobility, UC Riverside combines major research achievements in entomology and medicine with exceptional student diversity.",
    "website": "https://ucr.edu",
    "founded": 1954,
    "country": "United States"
  },
  {
    "id": "ut-dallas",
    "name": "University of Texas at Dallas",
    "shortName": "UT Dallas",
    "slug": "ut-dallas",
    "city": "Richardson",
    "state": "TX",
    "region": "south",
    "setting": "suburban",
    "type": "public",
    "undergradEnrollment": 21500,
    "sizeTier": "large",
    "tuition": {
      "inState": 14564,
      "outOfState": 39860,
      "avgNetPrice": 13500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 72
    },
    "academics": {
      "acceptanceRate": 84,
      "sat25": 1240,
      "sat75": 1470,
      "act25": 27,
      "act75": 33,
      "avgGpa": 3.9
    },
    "popularMajors": [
      {
        "name": "Computer Science & Software Engineering",
        "category": "cs",
        "rankTier": "top-10"
      },
      {
        "name": "Information Technology & Management (Jindal)",
        "category": "business",
        "rankTier": "top-10"
      },
      {
        "name": "Bioengineering & Electrical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Accounting & Finance",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Arts, Technology & Emerging Communication (ATEC)",
        "category": "arts",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "research",
      "value"
    ],
    "highlights": [
      "Located at the heart of the Telecom Corridor in suburban Dallas-Fort Worth",
      "Among the fastest rising STEM research universities in North America",
      "National championship collegiate chess team and esports program"
    ],
    "description": "A rapidly growing technological research university in the Dallas metroplex, famed for elite computer science, business analytics, and executive corporate pipelines.",
    "website": "https://utdallas.edu",
    "founded": 1969,
    "country": "United States"
  },
  {
    "id": "univ-houston",
    "name": "University of Houston",
    "shortName": "Houston",
    "slug": "univ-houston",
    "city": "Houston",
    "state": "TX",
    "region": "south",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 37000,
    "sizeTier": "large",
    "tuition": {
      "inState": 9699,
      "outOfState": 21891,
      "avgNetPrice": 14000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 78
    },
    "academics": {
      "acceptanceRate": 66,
      "sat25": 1150,
      "sat75": 1320,
      "act25": 22,
      "act75": 29,
      "avgGpa": 3.65
    },
    "popularMajors": [
      {
        "name": "Petroleum & Subsea Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Hospitality Management (Hilton College)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Finance & Supply Chain (Bauer)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Biomedical Sciences (Texas Medical Center)",
        "category": "pre-med",
        "rankTier": "top-10"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "diversity",
      "sports",
      "value"
    ],
    "highlights": [
      "Energy Capital of the World: unrivaled corporate recruiting across global energy majors",
      "Conrad N. Hilton College of Global Hospitality Leadership operates a commercial hotel on campus",
      "Adjacent to the Texas Medical Center, the largest medical complex in the world"
    ],
    "description": "The flagship institution of the University of Houston System, driving innovation across global energy, healthcare, hospitality, and Big 12 athletics.",
    "website": "https://uh.edu",
    "founded": 1927,
    "country": "United States"
  },
  {
    "id": "texas-tech",
    "name": "Texas Tech University",
    "shortName": "Texas Tech",
    "slug": "texas-tech",
    "city": "Lubbock",
    "state": "TX",
    "region": "south",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 33000,
    "sizeTier": "large",
    "tuition": {
      "inState": 11852,
      "outOfState": 24192,
      "avgNetPrice": 17500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 74
    },
    "academics": {
      "acceptanceRate": 67,
      "sat25": 1100,
      "sat75": 1280,
      "act25": 22,
      "act75": 28,
      "avgGpa": 3.6
    },
    "popularMajors": [
      {
        "name": "Petroleum & Wind Energy Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Agricultural Sciences & Meat Science",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Personal Financial Planning (Rawls)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Architecture",
        "category": "arts",
        "rankTier": "top-15"
      },
      {
        "name": "Mechanical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "sports",
      "career",
      "value"
    ],
    "highlights": [
      "Nation leading renewable wind energy and arid agriculture research centers",
      "Spanish Renaissance campus architecture with cohesive red-tile roofs",
      "Passionate Red Raider Big 12 athletics culture (\"Wreck 'Em Tech\")"
    ],
    "description": "A major public research university on the South Plains in Lubbock, Texas, recognized for wind and petroleum engineering, agricultural leadership, and athletic fervor.",
    "website": "https://ttu.edu",
    "founded": 1923,
    "country": "United States"
  },
  {
    "id": "ucf",
    "name": "University of Central Florida",
    "shortName": "UCF",
    "slug": "ucf",
    "city": "Orlando",
    "state": "FL",
    "region": "south",
    "setting": "suburban",
    "type": "public",
    "undergradEnrollment": 58000,
    "sizeTier": "large",
    "tuition": {
      "inState": 6368,
      "outOfState": 22467,
      "avgNetPrice": 12500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 88
    },
    "academics": {
      "acceptanceRate": 41,
      "sat25": 1220,
      "sat75": 1370,
      "act25": 26,
      "act75": 30,
      "avgGpa": 4.15
    },
    "popularMajors": [
      {
        "name": "Optics & Photonics (CREOL)",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Video Game Design (FIEA)",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & Cybersecurity",
        "category": "cs",
        "rankTier": "top-10"
      },
      {
        "name": "Aerospace & Mechanical Engineering",
        "category": "engineering",
        "rankTier": "top-10"
      },
      {
        "name": "Hospitality Management (Rosen)",
        "category": "business",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "career",
      "sports",
      "diversity",
      "value"
    ],
    "highlights": [
      "#1 supplier of engineering talent to NASA Kennedy Space Center and aerospace contractors",
      "Home to CREOL, the premier optics and laser research institute in the world",
      "One of the largest university undergraduate enrollments in the United States"
    ],
    "description": "Originally founded as Florida Technological University to support the US space program, UCF in Orlando is a massive engine of aerospace engineering, optics, and cybersecurity.",
    "website": "https://ucf.edu",
    "founded": 1963,
    "country": "United States"
  },
  {
    "id": "usf",
    "name": "University of South Florida",
    "shortName": "USF",
    "slug": "usf",
    "city": "Tampa",
    "state": "FL",
    "region": "south",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 38000,
    "sizeTier": "large",
    "tuition": {
      "inState": 6410,
      "outOfState": 17324,
      "avgNetPrice": 11000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 86
    },
    "academics": {
      "acceptanceRate": 44,
      "sat25": 1220,
      "sat75": 1360,
      "act25": 26,
      "act75": 30,
      "avgGpa": 4.2
    },
    "popularMajors": [
      {
        "name": "Nursing & Public Health",
        "category": "pre-med",
        "rankTier": "top-10"
      },
      {
        "name": "Biomedical Sciences & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Finance & Business (Muma)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Criminology",
        "category": "social-sciences",
        "rankTier": "top-10"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "research",
      "diversity",
      "value"
    ],
    "highlights": [
      "Fastest rising university in America: member of the prestigious AAU research elite",
      "Direct affiliation with Moffitt Cancer Center, a top NCI-designated comprehensive cancer hospital",
      "Consistently ranked among top 10 patent-producing universities worldwide"
    ],
    "description": "A rapidly rising research powerhouse in Tampa, Florida, acclaimed for healthcare innovation, patents, medical research, and outstanding affordability.",
    "website": "https://usf.edu",
    "founded": 1956,
    "country": "United States"
  },
  {
    "id": "fiu",
    "name": "Florida International University",
    "shortName": "FIU",
    "slug": "fiu",
    "city": "Miami",
    "state": "FL",
    "region": "south",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 46000,
    "sizeTier": "large",
    "tuition": {
      "inState": 6565,
      "outOfState": 18963,
      "avgNetPrice": 9500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 90
    },
    "academics": {
      "acceptanceRate": 64,
      "sat25": 1110,
      "sat75": 1280,
      "act25": 22,
      "act75": 28,
      "avgGpa": 4.1
    },
    "popularMajors": [
      {
        "name": "International Business",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Hospitality & Tourism (Chaplin)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & AI",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Marine Biology (Aquarius Reef Base)",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Criminal Justice & Law",
        "category": "social-sciences",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "diversity",
      "career",
      "value"
    ],
    "highlights": [
      "#2 undergraduate international business program in the nation (U.S. News)",
      "Operates the world only underwater research laboratory (Aquarius Reef Base)",
      "Top 5 national university for graduating Hispanic students in STEM fields"
    ],
    "description": "A vibrant public research university in Miami, Florida, acting as the primary gateway to Latin American business, marine ecology, and hospitality leadership.",
    "website": "https://fiu.edu",
    "founded": 1965,
    "country": "United States"
  },
  {
    "id": "baruch",
    "name": "Baruch College (CUNY)",
    "shortName": "Baruch",
    "slug": "baruch",
    "city": "New York",
    "state": "NY",
    "region": "mid-atlantic",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 15500,
    "sizeTier": "large",
    "tuition": {
      "inState": 7462,
      "outOfState": 15412,
      "avgNetPrice": 4500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 82
    },
    "academics": {
      "acceptanceRate": 50,
      "sat25": 1220,
      "sat75": 1390,
      "act25": 25,
      "act75": 31,
      "avgGpa": 3.7
    },
    "popularMajors": [
      {
        "name": "Finance & Investments (Zicklin)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Accountancy",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Financial Mathematics (Quant Finance)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Information Systems",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Marketing & Digital Communication",
        "category": "business",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "career",
      "value",
      "diversity"
    ],
    "highlights": [
      "Zicklin School of Business is the largest collegiate business school in the United States",
      "Major pipeline directly onto Wall Street trading floors and Big 4 accounting firms",
      "Consistently ranked #1 best value and social mobility college in America (Wall Street Journal)"
    ],
    "description": "Located in the Gramercy neighborhood of Manhattan, Baruch College is the powerhouse financial training ground of New York City, graduating top-earning finance and accounting leaders.",
    "website": "https://baruch.cuny.edu",
    "founded": 1919,
    "country": "United States"
  },
  {
    "id": "suny-buffalo",
    "name": "University at Buffalo (SUNY)",
    "shortName": "UB",
    "slug": "suny-buffalo",
    "city": "Buffalo",
    "state": "NY",
    "region": "northeast",
    "setting": "suburban",
    "type": "public",
    "undergradEnrollment": 21000,
    "sizeTier": "large",
    "tuition": {
      "inState": 10782,
      "outOfState": 30572,
      "avgNetPrice": 17500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 75
    },
    "academics": {
      "acceptanceRate": 68,
      "sat25": 1190,
      "sat75": 1380,
      "act25": 24,
      "act75": 31,
      "avgGpa": 3.75
    },
    "popularMajors": [
      {
        "name": "Pharmacy & Pharmaceutical Sciences",
        "category": "pre-med",
        "rankTier": "top-10"
      },
      {
        "name": "Civil & Structural Engineering",
        "category": "engineering",
        "rankTier": "top-10"
      },
      {
        "name": "Computer Science & AI",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Biomedical Sciences & Pre-Med (Jacobs)",
        "category": "pre-med",
        "rankTier": "top-15"
      },
      {
        "name": "Business Administration (School of Management)",
        "category": "business",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "value",
      "career"
    ],
    "highlights": [
      "Designated flagship of the State University of New York (SUNY) alongside Stony Brook",
      "Home to the National Center for Earthquake Engineering Research (MCEER)",
      "Jacobs School of Medicine and Biomedical Sciences in downtown Buffalo medical corridor"
    ],
    "description": "The largest and most comprehensive public research university in New York State, celebrated for elite pharmacy, earthquake engineering, computing, and pre-med education.",
    "website": "https://buffalo.edu",
    "founded": 1846,
    "country": "United States"
  },
  {
    "id": "temple",
    "name": "Temple University",
    "shortName": "Temple",
    "slug": "temple",
    "city": "Philadelphia",
    "state": "PA",
    "region": "mid-atlantic",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 25000,
    "sizeTier": "large",
    "tuition": {
      "inState": 18424,
      "outOfState": 34120,
      "avgNetPrice": 23500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 78
    },
    "academics": {
      "acceptanceRate": 80,
      "sat25": 1140,
      "sat75": 1340,
      "act25": 24,
      "act75": 31,
      "avgGpa": 3.6
    },
    "popularMajors": [
      {
        "name": "Risk Management & Insurance (Fox)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Media Studies & Film Production",
        "category": "arts",
        "rankTier": "top-15"
      },
      {
        "name": "Kinesiology & Physical Therapy",
        "category": "pre-med",
        "rankTier": "top-10"
      },
      {
        "name": "Music & Dance (Boyer)",
        "category": "arts",
        "rankTier": "top-15"
      },
      {
        "name": "Psychology & Pre-Law",
        "category": "social-sciences",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "diversity",
      "sports"
    ],
    "highlights": [
      "Fox School of Business boasts one of the oldest risk management and actuarial programs in the country",
      "Heart of North Philadelphia with direct transit to city center culture and hospitals",
      "Storied D1 athletics in the American Athletic Conference (\"Temple Tuff\")"
    ],
    "description": "A major comprehensive public research university in Philadelphia, known for risk management finance, healthcare, media arts, and gritty urban determination.",
    "website": "https://temple.edu",
    "founded": 1884,
    "country": "United States"
  },
  {
    "id": "gonzaga",
    "name": "Gonzaga University",
    "shortName": "Gonzaga",
    "slug": "gonzaga",
    "city": "Spokane",
    "state": "WA",
    "region": "west",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 5100,
    "sizeTier": "medium",
    "tuition": {
      "inState": 51740,
      "outOfState": 51740,
      "avgNetPrice": 34000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 95
    },
    "academics": {
      "acceptanceRate": 70,
      "sat25": 1210,
      "sat75": 1370,
      "act25": 26,
      "act75": 31,
      "avgGpa": 3.82
    },
    "popularMajors": [
      {
        "name": "Nursing & Human Physiology",
        "category": "pre-med",
        "rankTier": "top-10"
      },
      {
        "name": "Accounting & Finance",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Civil & Mechanical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "Political Science & Pre-Law",
        "category": "social-sciences",
        "rankTier": "strong"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "sports",
      "career",
      "value"
    ],
    "highlights": [
      "Legendary NCAA Men Basketball powerhouse program with rabid \"Kennel Club\" fan base",
      "Exceptional CPA exam pass rate ranking top 5 among all US universities",
      "Jesuit humanistic tradition emphasizing service, ethics, and leadership"
    ],
    "description": "A distinguished Jesuit university along the Spokane River in eastern Washington, celebrated for championship basketball, stellar nursing and business, and devoted alumni.",
    "website": "https://gonzaga.edu",
    "founded": 1887,
    "country": "United States"
  },
  {
    "id": "univ-denver",
    "name": "University of Denver",
    "shortName": "Denver",
    "slug": "univ-denver",
    "city": "Denver",
    "state": "CO",
    "region": "west",
    "setting": "suburban",
    "type": "private",
    "undergradEnrollment": 5800,
    "sizeTier": "medium",
    "tuition": {
      "inState": 56430,
      "outOfState": 56430,
      "avgNetPrice": 37000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 84
    },
    "academics": {
      "acceptanceRate": 78,
      "sat25": 1200,
      "sat75": 1380,
      "act25": 27,
      "act75": 32,
      "avgGpa": 3.75
    },
    "popularMajors": [
      {
        "name": "International Studies (Korbel)",
        "category": "social-sciences",
        "rankTier": "top-10"
      },
      {
        "name": "Finance & Real Estate (Daniels)",
        "category": "business",
        "rankTier": "top-15"
      },
      {
        "name": "Psychology & Neuroscience",
        "category": "natural-sciences",
        "rankTier": "strong"
      },
      {
        "name": "Biological Sciences & Ecology",
        "category": "pre-med",
        "rankTier": "strong"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "career",
      "sports"
    ],
    "highlights": [
      "Josef Korbel School of International Studies: alma mater of Condoleezza Rice and Madeleine Albright",
      "Most NCAA Division 1 Men Ice Hockey National Championships in collegiate history (10 titles)",
      "Minutes from downtown Denver and Rocky Mountain skiing"
    ],
    "description": "A premier independent university in Denver, Colorado, acclaimed for international diplomacy, Daniels business ethics, historic hockey dominance, and mountain lifestyle.",
    "website": "https://du.edu",
    "founded": 1864,
    "country": "United States"
  },
  {
    "id": "nebraska-lincoln",
    "name": "University of Nebraska–Lincoln",
    "shortName": "Nebraska",
    "slug": "nebraska-lincoln",
    "city": "Lincoln",
    "state": "NE",
    "region": "midwest",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 20000,
    "sizeTier": "large",
    "tuition": {
      "inState": 10108,
      "outOfState": 27748,
      "avgNetPrice": 16500
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 82
    },
    "academics": {
      "acceptanceRate": 79,
      "sat25": 1100,
      "sat75": 1330,
      "act25": 22,
      "act75": 29,
      "avgGpa": 3.65
    },
    "popularMajors": [
      {
        "name": "Agricultural Engineering & Agronomy",
        "category": "engineering",
        "rankTier": "top-10"
      },
      {
        "name": "Actuarial Science (College of Business)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Software Engineering (Raikes School)",
        "category": "cs",
        "rankTier": "top-10"
      },
      {
        "name": "Journalism & Broadcasting",
        "category": "social-sciences",
        "rankTier": "top-15"
      },
      {
        "name": "Biological Systems Engineering",
        "category": "pre-med",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "sports",
      "value",
      "career"
    ],
    "highlights": [
      "Jeffrey S. Raikes School of Computer Science and Management: elite cohort scholarship program",
      "Memorial Stadium continuous sellout streak dating to 1962 (over 390 consecutive sellouts)",
      "World-class water and drought mitigation research institutes"
    ],
    "description": "The Big Ten land-grant flagship in Lincoln, Nebraska, leading in precision agriculture, software development, actuarial math, and legendary Cornhusker pride.",
    "website": "https://unl.edu",
    "founded": 1869,
    "country": "United States"
  },
  {
    "id": "uoft",
    "name": "University of Toronto",
    "shortName": "U of T",
    "slug": "university-of-toronto",
    "city": "Toronto",
    "state": "ON",
    "country": "Canada",
    "region": "international",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 75000,
    "sizeTier": "large",
    "tuition": {
      "inState": 6590,
      "outOfState": 44000,
      "avgNetPrice": 32000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 65
    },
    "academics": {
      "acceptanceRate": 43,
      "sat25": 1330,
      "sat75": 1500,
      "act25": 29,
      "act75": 34,
      "avgGpa": 3.85
    },
    "popularMajors": [
      {
        "name": "Computer Science & AI (Vector Institute)",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Rotman Commerce & Finance",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Engineering Science (EngSci)",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Biological Sciences & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Economics & Political Science",
        "category": "social-sciences",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "research",
      "career",
      "diversity",
      "value"
    ],
    "highlights": [
      "Consistently ranked the #1 university in Canada and top 20 globally",
      "Birthplace of deep learning and modern AI (Geoffrey Hinton research home)",
      "Located across downtown Toronto with an Oxford-style 7-college residential system"
    ],
    "description": "Canada premier global research university in the heart of cosmopolitan Toronto, world-renowned for artificial intelligence breakthroughs, biomedical discovery, and Rotman business leadership.",
    "website": "https://utoronto.ca",
    "founded": 1827
  },
  {
    "id": "mcgill",
    "name": "McGill University",
    "shortName": "McGill",
    "slug": "mcgill-university",
    "city": "Montreal",
    "state": "QC",
    "country": "Canada",
    "region": "international",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 27000,
    "sizeTier": "large",
    "tuition": {
      "inState": 5500,
      "outOfState": 35000,
      "avgNetPrice": 26000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 60
    },
    "academics": {
      "acceptanceRate": 39,
      "sat25": 1350,
      "sat75": 1520,
      "act25": 30,
      "act75": 34,
      "avgGpa": 3.9
    },
    "popularMajors": [
      {
        "name": "Medicine & Biomedical Sciences",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Desautels Global Management",
        "category": "business",
        "rankTier": "top-10"
      },
      {
        "name": "Neuroscience & Psychology",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Mechanical & Chemical Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "International Development Studies",
        "category": "social-sciences",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "research",
      "diversity",
      "value"
    ],
    "highlights": [
      "Known as the \"Harvard of the North\" with the highest entering grades in Canada",
      "More Rhodes Scholars (147+) than any other Canadian institution",
      "Located at the foot of Mount Royal in bilingual, vibrant Montreal"
    ],
    "description": "One of the most prestigious research universities in North America, McGill in Montreal attracts top scholars from 150+ countries with world-renowned medical, management, and scientific rigor.",
    "website": "https://mcgill.ca",
    "founded": 1821
  },
  {
    "id": "ubc",
    "name": "University of British Columbia",
    "shortName": "UBC",
    "slug": "university-of-british-columbia",
    "city": "Vancouver",
    "state": "BC",
    "country": "Canada",
    "region": "international",
    "setting": "suburban",
    "type": "public",
    "undergradEnrollment": 45000,
    "sizeTier": "large",
    "tuition": {
      "inState": 5900,
      "outOfState": 38000,
      "avgNetPrice": 28000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 58
    },
    "academics": {
      "acceptanceRate": 45,
      "sat25": 1300,
      "sat75": 1480,
      "act25": 28,
      "act75": 33,
      "avgGpa": 3.82
    },
    "popularMajors": [
      {
        "name": "Sauder School of Business & Commerce",
        "category": "business",
        "rankTier": "top-10"
      },
      {
        "name": "Computer Science & Software",
        "category": "cs",
        "rankTier": "top-10"
      },
      {
        "name": "Forestry & Environmental Sciences",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Biomedical & Civil Engineering",
        "category": "engineering",
        "rankTier": "top-15"
      },
      {
        "name": "International Relations & Asian Studies",
        "category": "social-sciences",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "research",
      "diversity",
      "career",
      "value"
    ],
    "highlights": [
      "Stunning Pacific peninsula campus surrounded by ocean beaches and snow-capped mountains",
      "Leading Asia-Pacific gateway and top global center for climate sustainability",
      "Sauder School of Business ranked among the premier international commerce hubs"
    ],
    "description": "Surrounded by the Pacific Ocean and coastal rainforest in Vancouver, UBC is a global powerhouse of research and sustainability connecting North America with the Asia-Pacific economy.",
    "website": "https://ubc.ca",
    "founded": 1908
  },
  {
    "id": "waterloo",
    "name": "University of Waterloo",
    "shortName": "Waterloo",
    "slug": "university-of-waterloo",
    "city": "Waterloo",
    "state": "ON",
    "country": "Canada",
    "region": "international",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 36000,
    "sizeTier": "large",
    "tuition": {
      "inState": 7500,
      "outOfState": 42000,
      "avgNetPrice": 29000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 70
    },
    "academics": {
      "acceptanceRate": 53,
      "sat25": 1380,
      "sat75": 1540,
      "act25": 31,
      "act75": 35,
      "avgGpa": 3.92
    },
    "popularMajors": [
      {
        "name": "Computer Science & Software Engineering",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Mathematics & Combinatorics",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Mechatronics & Quantum Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Actuarial Science & Statistics",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Biomedical Engineering",
        "category": "engineering",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "career",
      "research",
      "value"
    ],
    "highlights": [
      "World largest post-secondary co-operative education program (70% participate in paid co-op)",
      "#1 university in Canada for tech founders, venture backing, and Silicon Valley hiring",
      "Home to the Mike & Ophelia Lazaridis Quantum-Nano Centre and Perimeter Institute"
    ],
    "description": "Known as the \"MIT of the North,\" Waterloo is the undisputed tech and mathematical powerhouse of Canada, pairing rigorous engineering with world-leading paid co-ops in Silicon Valley and Toronto.",
    "website": "https://uwaterloo.ca",
    "founded": 1957
  },
  {
    "id": "mcmaster",
    "name": "McMaster University",
    "shortName": "McMaster",
    "slug": "mcmaster-university",
    "city": "Hamilton",
    "state": "ON",
    "country": "Canada",
    "region": "international",
    "setting": "suburban",
    "type": "public",
    "undergradEnrollment": 28000,
    "sizeTier": "large",
    "tuition": {
      "inState": 6046,
      "outOfState": 36000,
      "avgNetPrice": 25000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 68
    },
    "academics": {
      "acceptanceRate": 56,
      "sat25": 1300,
      "sat75": 1470,
      "act25": 28,
      "act75": 33,
      "avgGpa": 3.85
    },
    "popularMajors": [
      {
        "name": "Health Sciences (BHSc Pre-Med)",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Integrated Biomedical Engineering (iBioMed)",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & Software",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Materials Science & Nuclear Engineering",
        "category": "engineering",
        "rankTier": "top-10"
      },
      {
        "name": "Commerce & Finance (DeGroote)",
        "category": "business",
        "rankTier": "strong"
      }
    ],
    "strengths": [
      "research",
      "value",
      "career"
    ],
    "highlights": [
      "Bachelor of Health Sciences (BHSc) has the highest medical school acceptance rate in Canada",
      "Inventor of Evidence-Based Medicine and Problem-Based Learning (PBL)",
      "Operates one of the world few university nuclear reactors on campus"
    ],
    "description": "Located in Hamilton near Toronto, McMaster is Canada medical and health sciences pinnacle, celebrated for evidence-based healthcare innovation, nuclear science, and biomedical engineering.",
    "website": "https://mcmaster.ca",
    "founded": 1887
  },
  {
    "id": "oxford",
    "name": "University of Oxford",
    "shortName": "Oxford",
    "slug": "university-of-oxford",
    "city": "Oxford",
    "state": "England",
    "country": "United Kingdom",
    "region": "international",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 12500,
    "sizeTier": "medium",
    "tuition": {
      "inState": 11800,
      "outOfState": 42000,
      "avgNetPrice": 38000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 45
    },
    "academics": {
      "acceptanceRate": 14,
      "sat25": 1480,
      "sat75": 1570,
      "act25": 33,
      "act75": 36,
      "avgGpa": 3.98
    },
    "popularMajors": [
      {
        "name": "Philosophy, Politics and Economics (PPE)",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Mathematics & Computer Science",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Medicine & Biomedical Sciences",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "History & Modern Languages",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Law (Jurisprudence)",
        "category": "social-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "research",
      "career",
      "value"
    ],
    "highlights": [
      "Oldest university in the English-speaking world (teaching since 1096)",
      "Signature 1-on-1 or 2-on-1 weekly tutorial system with world-leading professors",
      "Educated 30 British Prime Ministers, 55 Nobel laureates, and 120+ Olympic medalists"
    ],
    "description": "The world oldest English-speaking university, Oxford pairs breathtaking collegiate architecture with its unmatched weekly tutorial method and global influence in philosophy, politics, and sciences.",
    "website": "https://ox.ac.uk",
    "founded": 1096
  },
  {
    "id": "cambridge",
    "name": "University of Cambridge",
    "shortName": "Cambridge",
    "slug": "university-of-cambridge",
    "city": "Cambridge",
    "state": "England",
    "country": "United Kingdom",
    "region": "international",
    "setting": "college-town",
    "type": "public",
    "undergradEnrollment": 12900,
    "sizeTier": "medium",
    "tuition": {
      "inState": 11800,
      "outOfState": 44000,
      "avgNetPrice": 39000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 45
    },
    "academics": {
      "acceptanceRate": 16,
      "sat25": 1500,
      "sat75": 1580,
      "act25": 34,
      "act75": 36,
      "avgGpa": 3.98
    },
    "popularMajors": [
      {
        "name": "Natural Sciences (Physics, Chemistry, Bio)",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science (Silicon Fen)",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Engineering Tripos",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Mathematics (Mathematical Tripos)",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Economics",
        "category": "social-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "research",
      "career",
      "value"
    ],
    "highlights": [
      "Associated with 121 Nobel laureates, more than any other university in the world",
      "Epicenter of \"Silicon Fen,\" Europe largest high-tech commercial research cluster",
      "Historic collegiate punting on the River Cam through majestic college backs"
    ],
    "description": "Renowned for scientific revolutions from Newton and Darwin to Turing and Hawking, Cambridge offers supreme mathematical, technical, and humanistic scholarship through its intensive supervision system.",
    "website": "https://cam.ac.uk",
    "founded": 1209
  },
  {
    "id": "imperial",
    "name": "Imperial College London",
    "shortName": "Imperial",
    "slug": "imperial-college-london",
    "city": "London",
    "state": "England",
    "country": "United Kingdom",
    "region": "international",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 11000,
    "sizeTier": "medium",
    "tuition": {
      "inState": 11800,
      "outOfState": 46000,
      "avgNetPrice": 41000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 48
    },
    "academics": {
      "acceptanceRate": 12,
      "sat25": 1460,
      "sat75": 1560,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.95
    },
    "popularMajors": [
      {
        "name": "Computing & Artificial Intelligence",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Mechanical & Aeronautical Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Medicine & Biomedical Engineering",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Electrical & Electronic Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Physics & Quantum Tech",
        "category": "natural-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "career",
      "research",
      "diversity"
    ],
    "highlights": [
      "Sole university in the UK dedicated exclusively to STEM, medicine, and business",
      "Located in South Kensington, London museum district steps from Hyde Park",
      "Ranked top 5 globally by QS World University Rankings with massive European tech recruitment"
    ],
    "description": "London preeminent institution dedicated exclusively to science, technology, engineering, and medicine, Imperial translates deep scientific inquiry into global tech patents and industry leadership.",
    "website": "https://imperial.ac.uk",
    "founded": 1907
  },
  {
    "id": "ucl",
    "name": "University College London",
    "shortName": "UCL",
    "slug": "university-college-london",
    "city": "London",
    "state": "England",
    "country": "United Kingdom",
    "region": "international",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 24000,
    "sizeTier": "large",
    "tuition": {
      "inState": 11800,
      "outOfState": 38000,
      "avgNetPrice": 34000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 42
    },
    "academics": {
      "acceptanceRate": 15,
      "sat25": 1420,
      "sat75": 1530,
      "act25": 32,
      "act75": 35,
      "avgGpa": 3.9
    },
    "popularMajors": [
      {
        "name": "Economics & Statistics",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Architecture (The Bartlett)",
        "category": "arts",
        "rankTier": "top-5"
      },
      {
        "name": "Neuroscience & Life Sciences",
        "category": "natural-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science",
        "category": "cs",
        "rankTier": "top-10"
      },
      {
        "name": "Law & International Public Policy",
        "category": "social-sciences",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "research",
      "diversity",
      "career"
    ],
    "highlights": [
      "First university in England to admit students regardless of religion or gender",
      "The Bartlett is consistently ranked the #1 architecture school in the world",
      "Vibrant Bloomsbury campus in central London, walking distance to the British Museum"
    ],
    "description": "London global university in Bloomsbury, UCL pairs top-ranked architecture, economics, and neuroscience with an intensely international student body and pioneering multidisciplinary ethos.",
    "website": "https://ucl.ac.uk",
    "founded": 1826
  },
  {
    "id": "lse",
    "name": "London School of Economics and Political Science",
    "shortName": "LSE",
    "slug": "london-school-of-economics",
    "city": "London",
    "state": "England",
    "country": "United Kingdom",
    "region": "international",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 5200,
    "sizeTier": "medium",
    "tuition": {
      "inState": 11800,
      "outOfState": 36000,
      "avgNetPrice": 32000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 40
    },
    "academics": {
      "acceptanceRate": 9,
      "sat25": 1450,
      "sat75": 1550,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.94
    },
    "popularMajors": [
      {
        "name": "Economics & Econometrics",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Finance & Accounting",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "International Relations & Diplomacy",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Government & Public Policy",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Management & Data Science",
        "category": "business",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "career",
      "diversity",
      "research"
    ],
    "highlights": [
      "World leading social science institution: ranked #2 globally for social sciences behind Harvard",
      "Central London campus situated between Covent Garden, the financial City, and Parliament",
      "Highest percentage of international students of any major world university (over 70%)"
    ],
    "description": "An elite global institution in central London dedicated exclusively to social sciences, economics, and politics, LSE shapes international economic policy, banking, and diplomacy.",
    "website": "https://lse.ac.uk",
    "founded": 1895
  },
  {
    "id": "edinburgh",
    "name": "University of Edinburgh",
    "shortName": "Edinburgh",
    "slug": "university-of-edinburgh",
    "city": "Edinburgh",
    "state": "Scotland",
    "country": "United Kingdom",
    "region": "international",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 28000,
    "sizeTier": "large",
    "tuition": {
      "inState": 2500,
      "outOfState": 36000,
      "avgNetPrice": 29000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 50
    },
    "academics": {
      "acceptanceRate": 29,
      "sat25": 1350,
      "sat75": 1490,
      "act25": 29,
      "act75": 34,
      "avgGpa": 3.86
    },
    "popularMajors": [
      {
        "name": "Informatics & Artificial Intelligence",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Medicine & Veterinary Medicine (Royal Dick)",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Philosophy & Cognitive Science",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Literature & Creative Writing",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Business Administration",
        "category": "business",
        "rankTier": "top-15"
      }
    ],
    "strengths": [
      "research",
      "diversity",
      "value"
    ],
    "highlights": [
      "Heart of the Scottish Enlightenment: intellectual home of David Hume and Adam Smith",
      "School of Informatics is the largest and highest-ranked computing research centre in the UK",
      "Historic Old Town setting in one of Europe most beautiful and culturally rich capital cities"
    ],
    "description": "Founded in 1583 in Scotland historic capital, Edinburgh combines centuries of philosophical and medical enlightenment with Europe largest and top-ranked university artificial intelligence institute.",
    "website": "https://ed.ac.uk",
    "founded": 1583
  },
  {
    "id": "trinity-dublin",
    "name": "Trinity College Dublin",
    "shortName": "Trinity Dublin",
    "slug": "trinity-college-dublin",
    "city": "Dublin",
    "state": "Leinster",
    "country": "Ireland",
    "region": "international",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 14000,
    "sizeTier": "medium",
    "tuition": {
      "inState": 3500,
      "outOfState": 28000,
      "avgNetPrice": 22000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 55
    },
    "academics": {
      "acceptanceRate": 34,
      "sat25": 1350,
      "sat75": 1480,
      "act25": 29,
      "act75": 33,
      "avgGpa": 3.84
    },
    "popularMajors": [
      {
        "name": "Computer Science & Software",
        "category": "cs",
        "rankTier": "top-10"
      },
      {
        "name": "English Literature & Drama",
        "category": "humanities",
        "rankTier": "top-5"
      },
      {
        "name": "Business & Finance (Trinity Business School)",
        "category": "business",
        "rankTier": "top-10"
      },
      {
        "name": "Immunology & Biomedical Science",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Law & European Politics",
        "category": "social-sciences",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "career",
      "research",
      "value"
    ],
    "highlights": [
      "Ireland #1 university, founded by Queen Elizabeth I in 1592",
      "Home to the Book of Kells and the iconic Long Room of the Old Library",
      "European headquarters of Google, Meta, Apple, and Pfizer located in Dublin Silicon Docks"
    ],
    "description": "Ireland most historic university situated in central Dublin, Trinity balances 400+ years of literary legacy (Oscar Wilde, Samuel Beckett) with booming tech and pharma careers in Silicon Docks.",
    "website": "https://tcd.ie",
    "founded": 1592
  },
  {
    "id": "bocconi",
    "name": "Bocconi University",
    "shortName": "Bocconi",
    "slug": "bocconi-university",
    "city": "Milan",
    "state": "Lombardy",
    "country": "Italy",
    "region": "international",
    "setting": "urban",
    "type": "private",
    "undergradEnrollment": 8000,
    "sizeTier": "medium",
    "tuition": {
      "inState": 16500,
      "outOfState": 16500,
      "avgNetPrice": 15000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 60
    },
    "academics": {
      "acceptanceRate": 20,
      "sat25": 1360,
      "sat75": 1510,
      "act25": 30,
      "act75": 34,
      "avgGpa": 3.88
    },
    "popularMajors": [
      {
        "name": "International Economics & Finance (BIEF)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Economics and Management for Arts, Culture and Communication",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "International Management & Business (BIEM)",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Data Science & Mathematical Economics",
        "category": "cs",
        "rankTier": "top-10"
      },
      {
        "name": "European Law & Governance",
        "category": "social-sciences",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "career",
      "value"
    ],
    "highlights": [
      "Ranked top 5 in Europe and top 10 globally for Finance and Management by Financial Times",
      "All international undergraduate degree programs taught 100% in English",
      "Massive investment banking recruitment pipeline across London, Milan, Paris, and Frankfurt"
    ],
    "description": "Located in dynamic Milan, Bocconi is Europe premier private finance and business university, offering English-taught programs and legendary executive recruitment across European capital markets.",
    "website": "https://unibocconi.it",
    "founded": 1902
  },
  {
    "id": "nus",
    "name": "National University of Singapore",
    "shortName": "NUS",
    "slug": "national-university-of-singapore",
    "city": "Singapore",
    "state": "Singapore",
    "country": "Singapore",
    "region": "international",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 31000,
    "sizeTier": "large",
    "tuition": {
      "inState": 8500,
      "outOfState": 25000,
      "avgNetPrice": 18000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 70
    },
    "academics": {
      "acceptanceRate": 10,
      "sat25": 1450,
      "sat75": 1560,
      "act25": 33,
      "act75": 35,
      "avgGpa": 3.95
    },
    "popularMajors": [
      {
        "name": "Computer Science & AI",
        "category": "cs",
        "rankTier": "top-5"
      },
      {
        "name": "Civil & Chemical Engineering",
        "category": "engineering",
        "rankTier": "top-5"
      },
      {
        "name": "Business Administration & Finance",
        "category": "business",
        "rankTier": "top-5"
      },
      {
        "name": "Biomedical Engineering & Medicine",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Economics & Statistics",
        "category": "social-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "career",
      "research",
      "value"
    ],
    "highlights": [
      "Consistently ranked the #1 university in Asia and top 10 in the world (QS Rankings)",
      "English is the language of instruction across all degree programs",
      "NUS Overseas Colleges (NOC) global tech startup immersion program in Silicon Valley and NYC"
    ],
    "description": "Asia premier global university in Singapore, NUS delivers world-leading engineering, computer science, and business education with unparalleled access to the thriving Southeast Asian economy.",
    "website": "https://nus.edu.sg",
    "founded": 1905
  },
  {
    "id": "unimelb",
    "name": "University of Melbourne",
    "shortName": "UniMelb",
    "slug": "university-of-melbourne",
    "city": "Melbourne",
    "state": "Victoria",
    "country": "Australia",
    "region": "international",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 27000,
    "sizeTier": "large",
    "tuition": {
      "inState": 7500,
      "outOfState": 32000,
      "avgNetPrice": 26000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 50
    },
    "academics": {
      "acceptanceRate": 40,
      "sat25": 1300,
      "sat75": 1480,
      "act25": 28,
      "act75": 33,
      "avgGpa": 3.82
    },
    "popularMajors": [
      {
        "name": "Biomedicine & Pre-Med",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Commerce & Economics",
        "category": "business",
        "rankTier": "top-10"
      },
      {
        "name": "Computer Science & Software",
        "category": "cs",
        "rankTier": "top-10"
      },
      {
        "name": "Environmental & Civil Engineering",
        "category": "engineering",
        "rankTier": "top-10"
      },
      {
        "name": "Arts & Cultural Studies",
        "category": "humanities",
        "rankTier": "top-10"
      }
    ],
    "strengths": [
      "research",
      "diversity",
      "career",
      "value"
    ],
    "highlights": [
      "Consistently ranked the #1 university in Australia and top 35 globally",
      "Historic Parkville sandstone campus adjacent to Melbourne cultural and cafe hub",
      "Direct formal recognition and conversion benchmarks for American SAT and AP credentials"
    ],
    "description": "Australia top-ranked research institution in cosmopolitan Melbourne, renowned for biomedical breakthroughs, world-class commerce, and innovative broad curriculum models.",
    "website": "https://unimelb.edu.au",
    "founded": 1853
  },
  {
    "id": "usyd",
    "name": "University of Sydney",
    "shortName": "USYD",
    "slug": "university-of-sydney",
    "city": "Sydney",
    "state": "New South Wales",
    "country": "Australia",
    "region": "international",
    "setting": "urban",
    "type": "public",
    "undergradEnrollment": 35000,
    "sizeTier": "large",
    "tuition": {
      "inState": 7500,
      "outOfState": 33000,
      "avgNetPrice": 27000
    },
    "financialAid": {
      "meetsFullNeed": false,
      "needBlind": true,
      "pctReceivingAid": 52
    },
    "academics": {
      "acceptanceRate": 35,
      "sat25": 1280,
      "sat75": 1460,
      "act25": 27,
      "act75": 32,
      "avgGpa": 3.8
    },
    "popularMajors": [
      {
        "name": "Medicine & Health Sciences",
        "category": "pre-med",
        "rankTier": "top-5"
      },
      {
        "name": "Business & International Finance",
        "category": "business",
        "rankTier": "top-10"
      },
      {
        "name": "Law & Jurisprudence",
        "category": "social-sciences",
        "rankTier": "top-5"
      },
      {
        "name": "Computer Science & Data Science",
        "category": "cs",
        "rankTier": "top-15"
      },
      {
        "name": "Veterinary Science",
        "category": "natural-sciences",
        "rankTier": "top-5"
      }
    ],
    "strengths": [
      "career",
      "research",
      "diversity"
    ],
    "highlights": [
      "First university in Australia (founded 1850) with iconic neo-Gothic Quadrangle",
      "Ranked top 5 globally for Graduate Employability (QS Employability Rankings)",
      "Directly publishes published minimum SAT cutoffs for guaranteed admission entry"
    ],
    "description": "Australia oldest university in Sydney, globally celebrated for graduate employability, top-ranked medical and legal faculties, and a stunning sandstone campus.",
    "website": "https://sydney.edu.au",
    "founded": 1850
  }
];

export const MAJOR_CATEGORIES = [
  {
    "id": "cs",
    "label": "Computer Science & AI",
    "icon": "terminal"
  },
  {
    "id": "engineering",
    "label": "Engineering & Tech",
    "icon": "cpu"
  },
  {
    "id": "business",
    "label": "Business, Finance & Econ",
    "icon": "trending-up"
  },
  {
    "id": "pre-med",
    "label": "Biology, Health & Pre-Med",
    "icon": "activity"
  },
  {
    "id": "natural-sciences",
    "label": "Math & Natural Sciences",
    "icon": "atom"
  },
  {
    "id": "social-sciences",
    "label": "Social Sciences & Law",
    "icon": "globe"
  },
  {
    "id": "humanities",
    "label": "Humanities & Writing",
    "icon": "book"
  },
  {
    "id": "arts",
    "label": "Arts, Design & Media",
    "icon": "pen-tool"
  }
] as const;

export const REGIONS = [
  {
    "id": "northeast",
    "label": "Northeast",
    "description": "New England & NY"
  },
  {
    "id": "mid-atlantic",
    "label": "Mid-Atlantic",
    "description": "PA, NJ, MD, DC, VA"
  },
  {
    "id": "south",
    "label": "South",
    "description": "TX, FL, NC, GA, TN, etc."
  },
  {
    "id": "midwest",
    "label": "Midwest",
    "description": "IL, MI, IN, OH, WI, MN, etc."
  },
  {
    "id": "west",
    "label": "West Coast / Mountain",
    "description": "CA, WA, OR, CO, UT, AZ"
  },
  {
    "id": "international",
    "label": "International (Canada, UK, Europe, Global)",
    "description": "Top global universities that evaluate SAT scores"
  }
] as const;

export const SETTINGS = [
  {
    "id": "urban",
    "label": "Urban / Big City",
    "description": "Downtown hustle, direct transit, internship access"
  },
  {
    "id": "suburban",
    "label": "Suburban Campus",
    "description": "Leafy green quads with city access nearby"
  },
  {
    "id": "college-town",
    "label": "College Town",
    "description": "Vibrant student-centric towns (e.g., Ann Arbor, Chapel Hill)"
  },
  {
    "id": "rural",
    "label": "Rural & Scenic",
    "description": "Close-knit community surrounded by nature"
  }
] as const;

export const SIZE_TIERS = [
  {
    "id": "small",
    "label": "Small (< 5,000)",
    "description": "Intimate seminars, 1-on-1 faculty relationships"
  },
  {
    "id": "medium",
    "label": "Medium (5,000 – 15,000)",
    "description": "Balanced community with ample resources"
  },
  {
    "id": "large",
    "label": "Large (15,000+)",
    "description": "Massive alumni network, D1 sports, boundless clubs"
  }
] as const;

export const PRIORITIES = [
  {
    "id": "career",
    "label": "Career & High-Paying Internships",
    "description": "Strong alumni pipelines, career centers & corporate recruiting"
  },
  {
    "id": "research",
    "label": "Undergraduate Research & Labs",
    "description": "Direct lab access, faculty grants & scientific discovery"
  },
  {
    "id": "sports",
    "label": "School Spirit & Athletics",
    "description": "D1 game days, storied rivalries & energetic campus culture"
  },
  {
    "id": "diversity",
    "label": "Diversity & Student Community",
    "description": "Inclusive student body, global perspective & vibrant clubs"
  },
  {
    "id": "value",
    "label": "Value & Low Debt",
    "description": "Generous aid, high ROI & minimal student loans"
  }
] as const;
