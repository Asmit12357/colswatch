// matchMessages.ts - Every sentence the matcher writes into a result (reasons, cautions, notes),
// behind one interface so the quiz can explain matches in the visitor's language.
// English lives here and is the default; other languages are in src/i18n/match/<code>.ts.
// Dependency-free: the quiz loads one language's messages in the browser.

export type PriceBasisKey = 'in-state' | 'out-of-state' | 'international' | 'abroad' | 'standard';
export type GpaContext = 'blind' | 'noRange' | 'testOptional';
export type GpaComparison = 'above' | 'close' | 'below';

export interface MatchMessages {
  /** Whole dollars, e.g. "$20,232". */
  money(n: number): string;
  /** Rounded thousands, e.g. "$45k". */
  shortMoney(n: number): string;
  /** An integer with digit grouping, e.g. "32,282". */
  num(n: number): string;
  majorLabel(id: string): string;
  regionLabel(id: string): string;
  /** Joins region names in the region notice (" / " in English). */
  regionJoiner: string;
  satAboveFar(sat: number, range: string): string;
  satAbove(sat: number, range: string): string;
  satUpper(sat: number, range: string): string;
  satLower(sat: number, range: string): string;
  satBelow(sat: number, range: string): string;
  /** "Test-optional review: your 3.80 GPA is above its 3.70 average." and its variants. */
  gpaNote(context: GpaContext, comparison: GpaComparison, gpa: string, avg: string, weighted: boolean): string;
  blindNote: string;
  holisticNote: string;
  /** Caution for single-sex, military, maritime, and religious colleges. */
  specialNote(englishNote: string, label: string, name: string): string;
  /** Badge text for those colleges ("Women's college"). */
  specialLabel(label: string): string;
  needsScores: string;
  /** `language` is the English language name from the dataset rules ("German", "French or Dutch"). */
  teachingLanguage(language: string): string;
  netherlandsNote: string;
  lowAdmit(rate: number): string;
  breadth(n: number): string;
  majorTop5(label: string): string;
  majorTop10(label: string): string;
  majorTop15(label: string): string;
  /** `named` is the college's own (English) program name; `label` is the field name. */
  majorPopular(named: string, label: string): string;
  majorMaybeNot(label: string): string;
  majorNotSignature(label: string): string;
  /** `living` is the short living-cost estimate for universities abroad ("$15k"). */
  basisNote(basis: PriceBasisKey, living: string): string;
  costNote(price: string, basisNote: string): string;
  costFits(price: string, basisNote: string, budget: string): string;
  overBudget(price: string, basisNote: string, over: string): string;
  fullNeedHelps: string;
  settingMatch(setting: string, city: string): string;
  sizeMatch(size: string, undergrads: string): string;
  sizeMismatch(undergrads: string, size: string): string;
  priorityReason(priority: string, meetsFullNeed: boolean): string;
  outsideRegions: string;
  regionNoneFound(regions: string): string;
  regionOnlyN(n: number, regions: string): string;
}

const EN_NUMBER = new Intl.NumberFormat('en-US');
const enNum = (n: number) => EN_NUMBER.format(Math.round(n));
const enMoney = (n: number) => `$${enNum(n)}`;

const EN_MAJORS: Record<string, string> = {
  cs: 'Computer Science',
  engineering: 'Engineering',
  business: 'Business',
  'pre-med': 'Pre-Med & Health',
  'natural-sciences': 'Math & Natural Sciences',
  'social-sciences': 'Social Sciences',
  humanities: 'Humanities',
  arts: 'Arts & Design',
};

const EN_SETTINGS: Record<string, string> = {
  urban: 'Urban',
  suburban: 'Suburban',
  'college-town': 'College-town',
  rural: 'Rural',
};

const EN_SIZES: Record<string, string> = {
  small: 'small',
  medium: 'mid-sized',
  large: 'large',
};

const EN_REGIONS: Record<string, string> = {
  northeast: 'Northeast',
  'mid-atlantic': 'Mid-Atlantic',
  south: 'South',
  midwest: 'Midwest',
  west: 'West',
  international: 'International',
};

const EN_GPA_PREFIX: Record<GpaContext, string> = {
  blind: "Doesn't consider SAT or ACT scores; your ",
  noRange: "Doesn't publish SAT ranges; your ",
  testOptional: 'Test-optional review: your ',
};

const EN_GPA_VERB: Record<GpaComparison, string> = { above: 'above', close: 'close to', below: 'below' };

export const EN_MESSAGES: MatchMessages = {
  money: enMoney,
  shortMoney: n => (n >= 1000 ? `$${Math.round(n / 1000)}k` : enMoney(n)),
  num: enNum,
  majorLabel: id => EN_MAJORS[id] || id,
  regionLabel: id => EN_REGIONS[id] || id,
  regionJoiner: ' / ',
  satAboveFar: (sat, range) => `Your ${sat} SAT is well above the middle 50% (${range}) — you may find classes less challenging than peers would.`,
  satAbove: (sat, range) => `Your ${sat} SAT is above the middle 50% (${range}).`,
  satUpper: (sat, range) => `Your ${sat} SAT sits in the upper half of the middle 50% (${range}).`,
  satLower: (sat, range) => `Your ${sat} SAT is inside the middle 50% (${range}), in the lower half.`,
  satBelow: (sat, range) => `Your ${sat} SAT is below the middle 50% (${range}) — essays and activities will need to carry more weight.`,
  gpaNote: (context, comparison, gpa, avg, weighted) =>
    `${EN_GPA_PREFIX[context]}${gpa} GPA is ${EN_GPA_VERB[comparison]} ${weighted ? `its ~${avg} unweighted average` : `its ${avg} average`}.`,
  blindNote: "Doesn't consider SAT or ACT scores; admission rests on your grades and coursework.",
  holisticNote: 'Reviews applicants holistically; your transcript is read in its national context.',
  specialNote: englishNote => englishNote,
  specialLabel: label => label,
  needsScores: 'Requires SAT or ACT scores — you would need to test before applying.',
  teachingLanguage: language => `Most undergraduate teaching here is in ${language}; look for English-taught programs.`,
  netherlandsNote: "Many bachelor's programs here are taught in English, but not all — check yours.",
  lowAdmit: rate => `Admits ${rate}% of applicants — a reach for everyone, whatever their scores.`,
  breadth: n => `Strong across ${n} different fields — easy to explore before you declare.`,
  majorTop5: label => `One of the strongest ${label} programs in our database.`,
  majorTop10: label => `Highly regarded ${label} program.`,
  majorTop15: label => `Well-regarded ${label} program.`,
  majorPopular: named => `${named} is one of its popular majors.`,
  majorMaybeNot: label => `It may not offer ${label} — check before applying.`,
  majorNotSignature: label => `${label} isn't one of its signature programs — check the department before applying.`,
  basisNote: (basis, living) =>
    basis === 'out-of-state' ? ' (out-of-state estimate)'
      : basis === 'international' ? ' (international estimate)'
      : basis === 'abroad' ? ` (international tuition + ~${living} living costs)`
      : '',
  costNote: (price, basisNote) => `Est. net price ${price}/yr${basisNote}.`,
  costFits: (price, basisNote, budget) => `Est. net price ${price}/yr${basisNote} fits your ${budget} budget.`,
  overBudget: (price, basisNote, over) => `Est. net price ${price}/yr${basisNote} is ${over} over your budget.`,
  fullNeedHelps: ' It meets 100% of demonstrated need, so your real price could be lower.',
  settingMatch: (setting, city) => `${EN_SETTINGS[setting] || setting} campus in ${city}, like you wanted.`,
  sizeMatch: (size, n) => `A ${EN_SIZES[size]} school with ${n} undergraduates.`,
  sizeMismatch: (n, size) => `${n} undergraduates — ${EN_SIZES[size]}, not the size you picked.`,
  priorityReason: (priority, meetsFullNeed) => {
    switch (priority) {
      case 'career': return 'Strong career signals for your #1 priority: selectivity, location, and in-demand programs.';
      case 'research': return 'Research-intensive campus — a good fit for your #1 priority of undergraduate research.';
      case 'sports': return 'Big-time athletics and game-day culture, your #1 priority.';
      case 'diversity': return 'Diverse, high-energy student community, your #1 priority.';
      default: return meetsFullNeed
        ? 'Meets 100% of demonstrated financial need — strong value, your #1 priority.'
        : 'Low cost for the education you get, your #1 priority.';
    }
  },
  outsideRegions: 'Outside the regions you picked.',
  regionNoneFound: regions => `We couldn't find matches in ${regions} for your profile, so these come from all regions.`,
  regionOnlyN: (n, regions) => `Only ${n} match${n === 1 ? '' : 'es'} in ${regions}; the rest of your list comes from other regions.`,
};
