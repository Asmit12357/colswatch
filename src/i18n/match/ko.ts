// i18n/match/ko.ts - 한국어: the sentences the matcher writes into each result. See src/data/matchMessages.ts.
import type { MatchMessages, GpaContext, GpaComparison } from '../../data/matchMessages';

const NUMBER = new Intl.NumberFormat('ko');
const num = (n: number) => NUMBER.format(Math.round(n));
const money = (n: number) => `${num(n)}달러`;

/** 45,000 → "4만 5천 달러", 8,000 → "8천 달러" */
function shortMoney(n: number): string {
  if (n < 1000) return money(n);
  const v = Math.round(n / 1000) * 1000;
  const man = Math.floor(v / 10000);
  const cheon = (v % 10000) / 1000;
  const parts = [man ? `${man}만` : '', cheon ? `${cheon}천` : ''].filter(Boolean).join(' ');
  return `${parts} 달러`;
}

const MAJORS: Record<string, string> = {
  cs: '컴퓨터 공학',
  engineering: '공학',
  business: '경영',
  'pre-med': '의학·보건',
  'natural-sciences': '수학·자연과학',
  'social-sciences': '사회과학',
  humanities: '인문학',
  arts: '예술·디자인',
};

const SETTINGS: Record<string, string> = {
  urban: '도시형 캠퍼스',
  suburban: '교외형 캠퍼스',
  'college-town': '대학 도시의 캠퍼스',
  rural: '전원형 캠퍼스',
};

const SIZES: Record<string, string> = { small: '소규모', medium: '중규모', large: '대규모' };

const REGIONS: Record<string, string> = {
  northeast: '북동부',
  'mid-atlantic': '중부 대서양 연안',
  south: '남부',
  midwest: '중서부',
  west: '서부',
  international: '해외',
};

const LANGUAGES: Record<string, string> = {
  German: '독일어', French: '프랑스어', Dutch: '네덜란드어', Italian: '이탈리아어', Spanish: '스페인어',
  Japanese: '일본어', Korean: '한국어', Mandarin: '중국어', Swedish: '스웨덴어', Danish: '덴마크어',
  Norwegian: '노르웨이어', Finnish: '핀란드어', Czech: '체코어', Hungarian: '헝가리어', Polish: '폴란드어',
  Portuguese: '포르투갈어', Hebrew: '히브리어', Arabic: '아랍어',
};

const GPA_PREFIX: Record<GpaContext, string> = {
  blind: 'SAT와 ACT를 반영하지 않습니다. 내 ',
  noRange: 'SAT 범위를 공개하지 않습니다. 내 ',
  testOptional: '시험 선택제 심사입니다. 내 ',
};

const GPA_VERB: Record<GpaComparison, string> = { above: '보다 높습니다', close: '에 가깝습니다', below: '보다 낮습니다' };

const SPECIAL_LABELS: Record<string, string> = {
  "Women's college": '여자 대학',
  "Men's college": '남자 대학',
  'Military college': '군사 대학',
  'Maritime academy': '해양 사관학교',
  'Religious requirement': '종교 요건 있음',
};

const SPECIAL_NOTES: Record<string, (name: string) => string> = {
  "Women's college": name => `${name}은(는) 여학생만 다니는 대학입니다.`,
  "Men's college": name => `${name}은(는) 남학생만 다니는 대학입니다.`,
  'Military college': name => `${name}은(는) 군사 대학으로, 군사 훈련이나 복무가 요구될 수 있습니다.`,
  'Maritime academy': name => `${name}은(는) 군대식 규율을 따르는 해양 사관학교입니다.`,
  'Religious requirement': name => `${name}에는 교회 추천서 같은 종교 요건이 있습니다.`,
};

export const messages: MatchMessages = {
  money,
  shortMoney,
  num,
  majorLabel: id => MAJORS[id] || id,
  regionLabel: id => REGIONS[id] || id,
  regionJoiner: '・',
  satAboveFar: (sat, range) => `내 SAT ${sat}점은 중간 50%(${range})를 크게 웃돕니다. 동기들에 비해 수업이 다소 쉽게 느껴질 수 있습니다.`,
  satAbove: (sat, range) => `내 SAT ${sat}점은 중간 50%(${range})보다 높습니다.`,
  satUpper: (sat, range) => `내 SAT ${sat}점은 중간 50%(${range})의 상위 절반에 해당합니다.`,
  satLower: (sat, range) => `내 SAT ${sat}점은 중간 50%(${range}) 안에 있으며 하위 절반에 해당합니다.`,
  satBelow: (sat, range) => `내 SAT ${sat}점은 중간 50%(${range})보다 낮습니다. 에세이와 활동의 비중이 더 커집니다.`,
  gpaNote: (context, comparison, gpa, avg, weighted) =>
    `${GPA_PREFIX[context]}GPA ${gpa}은(는) ${weighted ? `비가중 평균 약 ${avg}` : `평균 ${avg}`}${GPA_VERB[comparison]}.`,
  blindNote: 'SAT와 ACT를 반영하지 않습니다. 합격은 성적과 이수 과목으로 결정됩니다.',
  holisticNote: '지원자를 종합적으로 심사합니다. 성적표는 해당 국가의 맥락에서 읽습니다.',
  specialNote: (englishNote, label, name) => (SPECIAL_NOTES[label] ? SPECIAL_NOTES[label](name) : englishNote),
  specialLabel: label => SPECIAL_LABELS[label] || label,
  needsScores: 'SAT 또는 ACT 점수가 필요합니다. 지원 전에 시험을 봐야 합니다.',
  teachingLanguage: language => {
    const names = language.split(' or ').map(part => LANGUAGES[part] || part).join(' 또는 ');
    return `학부 수업 대부분이 ${names}로 진행됩니다. 영어로 진행되는 프로그램을 찾아보세요.`;
  },
  netherlandsNote: '학사 과정 상당수가 영어로 진행되지만 전부는 아닙니다. 희망 전공을 확인하세요.',
  lowAdmit: rate => `지원자의 ${rate}%만 합격시킵니다. 점수와 관계없이 누구에게나 도전 대학입니다.`,
  breadth: n => `${n}개 분야에서 강점이 있어, 전공을 정하기 전에 다양하게 탐색하기 좋습니다.`,
  majorTop5: label => `데이터베이스에서 가장 강한 ${label} 프로그램 중 하나입니다.`,
  majorTop10: label => `평판이 높은 ${label} 프로그램입니다.`,
  majorTop15: label => `평판이 좋은 ${label} 프로그램입니다.`,
  majorPopular: named => `${named}은(는) 인기 있는 전공 중 하나입니다.`,
  majorMaybeNot: label => `${label} 전공이 개설되어 있지 않을 수 있습니다. 지원 전에 확인하세요.`,
  majorNotSignature: label => `${label}은(는) 대표 프로그램이 아닙니다. 지원 전에 학과를 확인하세요.`,
  basisNote: (basis, living) =>
    basis === 'out-of-state' ? ' (타 주 학생 추정치)'
      : basis === 'international' ? ' (국제학생 추정치)'
      : basis === 'abroad' ? ` (국제학생 학비 + 생활비 약 ${living})`
      : '',
  costNote: (price, basisNote) => `추정 실질 부담 비용은 연 ${price}${basisNote}입니다.`,
  costFits: (price, basisNote, budget) => `추정 실질 부담 비용은 연 ${price}${basisNote}으로, 예산 ${budget} 이내입니다.`,
  overBudget: (price, basisNote, over) => `추정 실질 부담 비용은 연 ${price}${basisNote}으로, 예산을 ${over} 초과합니다.`,
  fullNeedHelps: ' 입증된 필요액의 100%를 지원하므로 실제 부담 비용은 더 낮을 수 있습니다.',
  settingMatch: (setting, city) => `원하신 대로 ${city}의 ${SETTINGS[setting] || setting}입니다.`,
  sizeMatch: (size, n) => `학부생 ${n}명의 ${SIZES[size]} 대학입니다.`,
  sizeMismatch: (n, size) => `학부생 ${n}명으로 ${SIZES[size]}입니다. 선택한 규모와 다릅니다.`,
  priorityReason: (priority, meetsFullNeed) => {
    switch (priority) {
      case 'career': return '최우선 순위인 진로에 강합니다. 선발 수준, 위치, 수요가 높은 프로그램이 장점입니다.';
      case 'research': return '연구에 집중하는 캠퍼스로, 최우선 순위인 학부 연구에 잘 맞습니다.';
      case 'sports': return '대학 스포츠가 활발하고 경기 날의 열기가 있어 최우선 순위에 잘 맞습니다.';
      case 'diversity': return '다양하고 활기찬 학생 공동체로 최우선 순위에 잘 맞습니다.';
      default: return meetsFullNeed
        ? '입증된 필요액의 100%를 지원해 가성비가 뛰어나며 최우선 순위에 잘 맞습니다.'
        : '받는 교육에 비해 비용이 낮아 최우선 순위에 잘 맞습니다.';
    }
  },
  outsideRegions: '선택한 지역 밖에 있습니다.',
  regionNoneFound: regions => `내 프로필에 맞는 대학을 ${regions}에서 찾지 못해, 모든 지역에서 골랐습니다.`,
  regionOnlyN: (n, regions) => `${regions}에서는 ${n}개만 찾았고, 나머지 목록은 다른 지역의 대학입니다.`,
};
