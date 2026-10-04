// i18n/match/ja.ts - 日本語: the sentences the matcher writes into each result. See src/data/matchMessages.ts.
import type { MatchMessages, GpaContext, GpaComparison } from '../../data/matchMessages';

const NUMBER = new Intl.NumberFormat('ja');
const num = (n: number) => NUMBER.format(Math.round(n));
const money = (n: number) => `${num(n)}ドル`;

/** 45,000 → "4.5万ドル", 8,000 → "8千ドル" */
function shortMoney(n: number): string {
  if (n < 1000) return money(n);
  const v = Math.round(n / 1000) * 1000;
  return v >= 10000 ? `${v / 10000}万ドル` : `${v / 1000}千ドル`;
}

const MAJORS: Record<string, string> = {
  cs: 'コンピュータサイエンス',
  engineering: '工学',
  business: 'ビジネス',
  'pre-med': '医学・健康',
  'natural-sciences': '数学・自然科学',
  'social-sciences': '社会科学',
  humanities: '人文学',
  arts: 'アート・デザイン',
};

const SETTINGS: Record<string, string> = {
  urban: '都市型キャンパス',
  suburban: '郊外型キャンパス',
  'college-town': '大学街のキャンパス',
  rural: '田園型キャンパス',
};

const SIZES: Record<string, string> = { small: '小規模', medium: '中規模', large: '大規模' };

const REGIONS: Record<string, string> = {
  northeast: '北東部',
  'mid-atlantic': '中部大西洋岸',
  south: '南部',
  midwest: '中西部',
  west: '西部',
  international: '海外',
};

const LANGUAGES: Record<string, string> = {
  German: 'ドイツ語', French: 'フランス語', Dutch: 'オランダ語', Italian: 'イタリア語', Spanish: 'スペイン語',
  Japanese: '日本語', Korean: '韓国語', Mandarin: '中国語', Swedish: 'スウェーデン語', Danish: 'デンマーク語',
  Norwegian: 'ノルウェー語', Finnish: 'フィンランド語', Czech: 'チェコ語', Hungarian: 'ハンガリー語', Polish: 'ポーランド語',
  Portuguese: 'ポルトガル語', Hebrew: 'ヘブライ語', Arabic: 'アラビア語',
};

const GPA_PREFIX: Record<GpaContext, string> = {
  blind: 'SATもACTも考慮されません。あなたの',
  noRange: 'SATの範囲は公表されていません。あなたの',
  testOptional: 'テスト任意の審査です。あなたの',
};

const GPA_VERB: Record<GpaComparison, string> = { above: 'を上回っています', close: 'に近い水準です', below: 'を下回っています' };

const SPECIAL_LABELS: Record<string, string> = {
  "Women's college": '女子大学',
  "Men's college": '男子大学',
  'Military college': '軍事大学',
  'Maritime academy': '海事アカデミー',
  'Religious requirement': '宗教上の条件あり',
};

const SPECIAL_NOTES: Record<string, (name: string) => string> = {
  "Women's college": name => `${name}は女子のみの大学です。`,
  "Men's college": name => `${name}は男子のみの大学です。`,
  'Military college': name => `${name}は軍事大学です。軍事訓練や兵役が求められる場合があります。`,
  'Maritime academy': name => `${name}は、軍隊式の規律をもつ海事アカデミーです。`,
  'Religious requirement': name => `${name}には、教会の推薦状など宗教上の条件があります。`,
};

export const messages: MatchMessages = {
  money,
  shortMoney,
  num,
  majorLabel: id => MAJORS[id] || id,
  regionLabel: id => REGIONS[id] || id,
  regionJoiner: '・',
  satAboveFar: (sat, range) => `あなたのSAT ${sat}は中央50%（${range}）を大きく上回っています。同級生に比べて授業が物足りなく感じられるかもしれません。`,
  satAbove: (sat, range) => `あなたのSAT ${sat}は中央50%（${range}）を上回っています。`,
  satUpper: (sat, range) => `あなたのSAT ${sat}は中央50%（${range}）の上半分に入っています。`,
  satLower: (sat, range) => `あなたのSAT ${sat}は中央50%（${range}）の範囲内で、下半分に入っています。`,
  satBelow: (sat, range) => `あなたのSAT ${sat}は中央50%（${range}）を下回っています。エッセイや課外活動の比重が高くなります。`,
  gpaNote: (context, comparison, gpa, avg, weighted) =>
    `${GPA_PREFIX[context]}GPA ${gpa}は、${weighted ? `非加重平均の約${avg}` : `平均の${avg}`}${GPA_VERB[comparison]}。`,
  blindNote: 'SATもACTも考慮されません。合否は成績と履修科目で決まります。',
  holisticNote: '出願者を総合的に審査します。成績表は、その国の文脈で読み取られます。',
  specialNote: (englishNote, label, name) => (SPECIAL_NOTES[label] ? SPECIAL_NOTES[label](name) : englishNote),
  specialLabel: label => SPECIAL_LABELS[label] || label,
  needsScores: 'SATまたはACTのスコアが必須です。出願前にテストを受ける必要があります。',
  teachingLanguage: language => {
    const names = language.split(' or ').map(part => LANGUAGES[part] || part).join('または');
    return `学部の授業の大半は${names}で行われます。英語で学べるプログラムを探してください。`;
  },
  netherlandsNote: '学士課程の多くは英語で教えられていますが、すべてではありません。希望の専攻を確認してください。',
  lowAdmit: rate => `合格率は${rate}%。スコアにかかわらず、誰にとっても挑戦校です。`,
  breadth: n => `${n}つの分野で強みがあり、専攻を決める前にいろいろ試せます。`,
  majorTop5: label => `データベースの中でも特に強い${label}プログラムの1つです。`,
  majorTop10: label => `評価の高い${label}プログラムです。`,
  majorTop15: label => `定評のある${label}プログラムです。`,
  majorPopular: named => `${named}は、人気の専攻の1つです。`,
  majorMaybeNot: label => `${label}が開講されていない可能性があります。出願前に確認してください。`,
  majorNotSignature: label => `${label}は看板プログラムではありません。出願前に学部に確認してください。`,
  basisNote: (basis, living) =>
    basis === 'out-of-state' ? '（州外学生の目安）'
      : basis === 'international' ? '（留学生の目安）'
      : basis === 'abroad' ? `（留学生の授業料＋生活費の目安約${living}）`
      : '',
  costNote: (price, basisNote) => `推定実質負担額は年間${price}${basisNote}です。`,
  costFits: (price, basisNote, budget) => `推定実質負担額は年間${price}${basisNote}で、予算${budget}の範囲内です。`,
  overBudget: (price, basisNote, over) => `推定実質負担額は年間${price}${basisNote}で、予算を${over}超えています。`,
  fullNeedHelps: '証明された必要額の100%を支援するため、実際の負担額はこれより低くなる可能性があります。',
  settingMatch: (setting, city) => `${SETTINGS[setting] || setting}（${city}）で、ご希望どおりです。`,
  sizeMatch: (size, n) => `学部生${n}人の${SIZES[size]}の大学です。`,
  sizeMismatch: (n, size) => `学部生${n}人で${SIZES[size]}。選んだ規模とは異なります。`,
  priorityReason: (priority, meetsFullNeed) => {
    switch (priority) {
      case 'career': return '最優先のキャリアに強い大学です。選抜性、立地、需要の高いプログラムが評価されています。';
      case 'research': return '研究に力を入れているキャンパスで、最優先の「学部生の研究」に合っています。';
      case 'sports': return '大学スポーツが盛んで、試合の日の盛り上がりがあり、最優先の項目に合っています。';
      case 'diversity': return '多様で活気のある学生コミュニティで、最優先の項目に合っています。';
      default: return meetsFullNeed
        ? '証明された必要額の100%を支援するため、コスパに優れ、最優先の項目に合っています。'
        : '教育内容に対して費用が低く、最優先の項目に合っています。';
    }
  },
  outsideRegions: '選んだ地域の外にあります。',
  regionNoneFound: regions => `あなたのプロフィールに合う大学は${regions}で見つからなかったため、すべての地域から選んでいます。`,
  regionOnlyN: (n, regions) => `${regions}で見つかったのは${n}校のみで、リストの残りはほかの地域の大学です。`,
};
