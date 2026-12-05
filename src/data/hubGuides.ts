import { COLLEGES, type College } from './colleges';
import { testPolicy } from './matching';
import { unweightedAvgGpa } from './admissions';

const dollar = (n: number) => '$' + n.toLocaleString('en-US');
export const policyLabel = (c: College) => ({ required: 'Required', blind: 'Test-blind', unknown: 'Unconfirmed' }[testPolicy(c) ?? 'unknown']);
export const satLabel = (c: College) => testPolicy(c) === 'blind' ? 'Not considered' : c.academics.sat25 && c.academics.sat75 ? `${c.academics.sat25}–${c.academics.sat75}` : 'Unavailable';
export const netLabel = (c: College) => c.country === 'United States' && c.tuition.avgNetPrice > 0 ? dollar(c.tuition.avgNetPrice) : 'Unavailable';

const topics = [
  ['/colleges/', 'College directory', 'Which colleges belong on a first list?', 'Start with the degree you want and the amount your household can pay each year. Remove schools that fail either condition before sorting by selectivity. The comparison below starts with the broadest access by overall admit rate. A high rate helps you find alternatives to a reach, but check that you can enter the program you actually want.', 'Does sorting by admit rate predict my outcome?', 'No. The rate describes a whole applicant pool. Residency, course preparation and the program you apply to can make your comparison less direct.'],
  ['/explore/sat/', 'SAT ranges', 'How should I use the two ends of an SAT range?', 'Read the lower and upper numbers together. They mark the 25th and 75th percentiles, so the distance between them matters as much as the midpoint. Compare a score against several ranges before choosing a bracket. This table starts with the highest midpoints among colleges with usable scores and excludes campuses that ignore tests.', 'Does a score below the range rule me out?', 'The lower number is a percentile, not an eligibility cutoff. Check the testing rule and the rest of your academic record before deciding.'],
  ['/explore/sat/1500-plus/', '1500+ SAT colleges', 'Where does a 1520 leave room for a reach?', 'A 1520 can sit inside the middle half of a class at a college admitting fewer than ten applicants in a hundred. It clears no automatic threshold. This list requires a midpoint of at least 1500 and starts with the highest midpoints. Use it to select reaches, then look outside this bracket for targets and affordable likely options.', 'Does a 1500 qualify at every school here?', 'The bracket describes a college midpoint. Compare your score with both endpoints in its row and read the policy before submitting.'],
  ['/explore/sat/test-optional/', 'Colleges where tests matter less', 'When should I submit a score?', 'First separate permission to withhold a score from a decision to ignore it. A test-blind campus ignores the result. Where submitting is genuinely optional, compare your score with the published range and consider whether it adds evidence beyond your grades. This bracket includes broad-access US campuses and test-blind schools. Rows start with the highest admit rates.', 'Does every college in this bracket waive tests?', 'No. The bracket uses admission rate and known testing rules. An unconfirmed policy needs a current answer from the admissions office for your application cycle.'],
  ['/explore/gpa/', 'GPA averages', 'Which GPA should I compare with my transcript?', 'Start with the scale printed on your transcript. A weighted average can exceed four because it gives extra credit for advanced classes. The directory groups colleges using its unweighted estimate. This table starts with the highest comparable averages. Open a profile to see the reported value before deciding whether the comparison applies to your school.', 'Can I translate a weighted average exactly?', 'No single conversion covers every grading system. Use the estimate to choose a band, then compare your course levels and grading scale.'],
  ['/explore/majors/cs/', 'Computer science colleges', 'How do I compare access to a computer science degree?', 'Find the exact degree name before comparing institutions. A computing concentration, an engineering degree and a standalone computer science major can have different entry rules. Rows prioritize the directory’s program strength tier, then overall selectivity. Check whether you enter the major with your offer or must compete for a place after enrolling.', 'Can I use the university rate as the CS admit rate?', 'The table reports institution-wide admission. Ask for program-level figures and the policy for internal transfers if direct entry matters to you.'],
  ['/explore/majors/engineering/', 'Engineering colleges', 'Which engineering programs should make the shortlist?', 'Choose a discipline before comparing program strength. A college that fits an electrical engineering applicant may lack the lab sequence a mechanical engineering applicant needs. Rows start with the strongest directory program tiers and use overall selectivity to break ties. Compare the actual undergraduate curriculum, access to design work and the point at which students declare a specialty.', 'Does admission guarantee my engineering discipline?', 'Check whether your offer names a discipline or a general first-year program. Ask how students receive places in oversubscribed specialties.'],
  ['/explore/affordable/', 'Affordable colleges', 'Which price makes two offers comparable?', 'Start with the amount left after grants, then separate that figure from the amount you might borrow. The table ranks US colleges in the low-net-price group from lowest to highest positive average net price. Low tuition abroad and full-need schools appear elsewhere on this page because those measures answer different questions about what you might pay.', 'Does meeting full need make a college the cheapest?', 'A college uses its own calculation of need. Compare the grant and remaining family contribution against other offers using the same household assumptions.'],
] as const;

const comparisons: Record<string, string> = {
  "/colleges/": "Use the search box to locate a degree or institution you already know, then sort the results a second way. A college that disappears from your shortlist when the order changes probably needs a clearer reason for being there. Record one academic reason and one financial reason for keeping each name. That makes it easier to distinguish an attractive profile from a college where you would actually accept an offer.",
  "/explore/sat/": "Suppose your score is close to the upper end of one college’s range and the lower end of another’s. That difference tells you where your test result falls in two groups of admitted students. It cannot tell you the percentage of applicants with your score who got in. For that calculation you would need both applicants and offers at each score, figures these ranges do not contain.",
  "/explore/sat/1500-plus/": "Give each highly selective college its own reason to stay on the list. Several applications to colleges with similar score ranges can fail for the same reason, so adding another name with a high midpoint does little to protect your options. Move down a bracket and look for a college you would attend even if your highest-scoring classmates chose somewhere else. Compare its major and cost before calling it a safety.",
  "/explore/sat/test-optional/": "If the institution confirms that submission is optional, ask what the score adds. A strong result can provide a second piece of evidence in a subject where grading is hard to interpret. A weaker result merits a closer look at the transcript and the published range. Separately check requirements for scholarships and particular degrees. Permission to leave a score off an admission application does not settle those questions.",
  "/explore/gpa/": "Take two transcripts with the same numerical average. One may include advanced work in the intended subject, while the other may reflect strong grades elsewhere. Read the sequence of courses in order and flag any prerequisite you have yet to take. If your school does not weight grades or uses a different scale, keep the official calculation intact and ask how the receiving college interprets it.",
  "/explore/majors/cs/": "Compare the required first programming course, the mathematics sequence and access to upper-level electives. If you have already studied programming, find out whether placement changes your timetable or only waives an introductory requirement. Look for a path through the degree that still works if a popular class fills. A long list of artificial intelligence electives is less useful if you cannot reach their prerequisites until your final year.",
  "/explore/majors/engineering/": "Pick a required design course and work backward through its prerequisites. Count the terms of mathematics, science and laboratory work you would need before enrolling. If you hope to complete a placement away from campus, check when those required courses run again. A missed annual course can change the cost of the degree even when two colleges initially quote very similar tuition figures.",
  "/explore/affordable/": "Build two budgets using the same assumptions about housing, meals, books and travel. In each, subtract grants first and write loans on a separate line. A larger aid package can leave a larger bill if more of the package must be repaid. For a public college, confirm the estimate uses your residency category. For an overseas option, include living costs before comparing tuition with a domestic net price."
};

const tableSelection: Record<string, string> = {
  '/colleges/': 'The table shows the twelve colleges with the highest overall admit rates.',
  '/explore/sat/': 'Colleges with a reported score range are ordered by the midpoint between their 25th and 75th percentiles. Test-blind colleges are excluded.',
  '/explore/sat/1500-plus/': 'A college qualifies when its SAT midpoint reaches 1500. The twelve highest midpoints appear first, even if the lower end of a range falls below 1500.',
  '/explore/sat/test-optional/': 'The table takes the twelve highest admit rates from the scores-matter-less group. Inclusion alone does not establish that a college allows you to withhold scores.',
  '/explore/gpa/': 'The table compares colleges with a reported average GPA. Weighted figures are converted to an estimated unweighted GPA before sorting from highest to lowest.',
  '/explore/majors/cs/': 'Computer science programs are grouped by program strength. Within each tier, the college with the lower overall admit rate appears first.',
  '/explore/majors/engineering/': 'Engineering program strength determines the order. When programs share a tier, the lower university-wide admit rate breaks the tie.',
  '/explore/affordable/': 'The comparison includes US colleges with a positive average net price below $20,000. The twelve lowest averages appear in ascending order.',
};

export function hubGuide(path: string, existing?: College[]) {
  const topic = topics.find(t => t[0] === path);
  if (!topic) return;
  const [url, title, question, intro, faqQuestion, faqAnswer] = topic;
  const byAccess = (a: College, b: College) => b.academics.acceptanceRate - a.academics.acceptanceRate;
  const mid = (c: College) => (c.academics.sat25 + c.academics.sat75) / 2;
  let pool = [...(existing ?? COLLEGES)];
  if (url.includes('/sat/') && !url.includes('test-optional')) {
    pool = pool.filter(c => c.academics.sat25 > 0 && c.academics.sat75 > 0 && testPolicy(c) !== 'blind').sort((a,b) => mid(b)-mid(a));
  } else if (url.includes('/gpa/')) {
    pool = pool.filter(c => c.academics.avgGpa > 0).sort((a,b) => unweightedAvgGpa(b.academics.avgGpa)-unweightedAvgGpa(a.academics.avgGpa));
  } else if (url.includes('/affordable/')) {
    pool = pool.filter(c => c.country === 'United States' && c.tuition.avgNetPrice > 0 && c.tuition.avgNetPrice < 20000).sort((a,b) => a.tuition.avgNetPrice-b.tuition.avgNetPrice);
  } else if (!url.includes('/majors/')) pool.sort(byAccess);
  const rows = pool.slice(0,12);
  const [first, second] = rows;
  const strategy = [intro,
    `Compare ${first.name} and ${second.name} side by side. Their overall admit rates are ${first.academics.acceptanceRate}% and ${second.academics.acceptanceRate}%, respectively. Write down what would change your choice between them. If the answer depends on a particular major, open each profile and look for that degree by name. If it depends on cost, check which tuition figure applies to your residency before treating the schools as interchangeable.`,
    comparisons[url],
    'Before paying an application fee, give each remaining college a second check. Look up the entry requirements for your intended program and use the college’s own cost estimate with your household figures. Mark unresolved questions beside the school instead of assigning an optimistic answer. Keep at least one option where the academic comparison is favorable, the program is accessible and the cost still works if your most competitive applications fall through.'
  ];
  const faq = [[faqQuestion, faqAnswer], [`How were the colleges in this table selected?`, tableSelection[url]], [`What should I verify before applying to ${first.shortName || first.name}?`, `Check program entry requirements and your estimated bill. The ${first.academics.acceptanceRate}% admit rate covers the institution as a whole.`]];
  const crumbs = [['Home','/'], ...(url.includes('/sat/') && url!='/explore/sat/' ? [['SAT ranges','/explore/sat/']] : url.includes('/majors/') ? [['Majors','/explore/majors/']] : []), [title,url]];
  const schema = [
    {'@context':'https://schema.org','@type':'FAQPage',mainEntity:faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))},
    {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:'https://ezcollegefinder.com'+path}))}
  ];
  return { question, rows, strategy, faq, schema, related: topics.filter(t=>t!==topic).map(([href,label])=>({href,label})) };
}
