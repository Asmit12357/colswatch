import { COLLEGES, type College } from './colleges';
import { testPolicy } from './matching';

export interface CollegeGuide {
  satGpaTradeoff: string;
  majorSelectivity: string;
  aidAndIntl: string;
  whoShouldSkip: string;
}

// Each entry identifies the application decision that deserves a closer look at this institution.
const focus: Record<string, [string, string, string]> = {
  harvard: ['economics and government', 'Compare the quantitative preparation for economics with the reading and writing you would do in government.', 'Would you still choose this curriculum if neither a finance internship nor a political placement materialized?'],
  stanford: ['computing and management science', 'Distinguish building software from modeling decisions about how organizations use technology.', 'If proximity to technology employers is the main attraction, compare undergraduate course access before paying a premium for location.'],
  yale: ['economics and political science', 'Read one economics problem set and one political science seminar syllabus before deciding which field fits.', 'If you want a narrowly vocational degree, check how much of your timetable you can actually devote to that specialty.'],
  uchicago: ['economics and mathematics', 'Map the economics or statistics sequence alongside the Common Core. Make sure both fit the kind of work you want to do.', 'Think twice if working through primary texts would feel like an obstacle every term rather than part of the education you want.'],
  cornell: ['computer science and engineering', 'Identify the undergraduate college that offers your intended degree. Read its prerequisites before interpreting the university-wide numbers.', 'A plan that only works after an internal transfer deserves a second option where you can enter the degree you want directly.'],
  columbia: ['the Core Curriculum and financial engineering', 'Sketch a semester that includes Core reading alongside quantitative prerequisites. Look for scheduling conflicts as well as interesting electives.', 'If you need maximum freedom to specialize immediately, count the required courses before using New York as the deciding factor.'],
  'uc-berkeley': ['electrical engineering, computing and business', 'Compare the entry routes for EECS and business. Applying to Berkeley and securing a particular academic path are distinct decisions.', 'If your plan relies on switching into a crowded field, get the transfer conditions in writing before treating an alternative major as a back door.'],
  'georgia-tech': ['industrial engineering and computer science', 'Compare optimization and systems design with the computing Threads. Trace a prerequisite chain in each before choosing.', 'An applicant drawn mainly by potential earnings should look at the mathematics and project work required to reach the courses behind those outcomes.'],
  nyu: ['business and film', 'Stern and Tisch represent different application choices. Check whether the relevant school asks for artistic work or other supplementary evidence.', 'If your plan needs both a specific artistic program and a low housing budget, verify both before committing to a city-based shortlist.'],
  pomona: ['economics and computing at a liberal arts college', 'Separate the courses available at Pomona from the courses you hope to access through the Claremont consortium.', 'If your preferred specialization depends on another campus, check registration priority and travel time against a plausible weekly timetable.'],
  ucl: ['economics, statistics and architecture', 'Choose the course first. The preparation that demonstrates readiness for statistics is different from the work you might assemble for architecture.', 'If you are undecided between architecture and economics, check how a change of course would work before relying on that flexibility.'],
  'eth-zurich': ['computing and mechanical or electrical engineering', 'Compare the mathematics sequence and language of instruction in the specific undergraduate degree you would enter.', 'If attending depends on studying entirely in one language, verify teaching and examination languages for the full degree before applying.'],
};

function guide(c: College, [fields, decision, caution]: string[]): CollegeGuide {
  const a = c.academics;
  const policy = testPolicy(c);
  const testing = policy === 'blind' ? 'This college ignores SAT scores. Put the time you might have spent retesting into the academic work that will appear on your transcript.' :
    policy === 'required' ? 'Test scores are required. Plan your testing date so a missing result cannot hold up the application.' :
    'Before deciding whether to send scores, ask admissions which testing rule applies to your qualifications and application cycle.';
  const range = policy !== 'blind' && a.sat25 && a.sat75 ? `The middle half of admitted students scored ${a.sat25}–${a.sat75}.` : 'Use your course preparation as the starting point for comparison.';
  const gpa = a.avgGpa ? `The average GPA is ${Number.isInteger(a.avgGpa) ? a.avgGpa.toFixed(1) : a.avgGpa}${a.avgGpa > 4 ? ' on a weighted scale' : ''}.` : 'Without an average GPA for comparison, check the entry requirements for your qualification.';
  const money = (n: number) => '$' + n.toLocaleString('en-US');
  const us = c.country === 'United States';
  const price = us ? `Annual tuition is ${money(c.tuition.inState)} in state and ${money(c.tuition.outOfState)} out of state.` :
    `Annual tuition is ${money(c.tuition.inState)} for domestic students and ${money(c.tuition.outOfState)} for international students.`;
  return {
    satGpaTradeoff: `${testing} ${range} ${gpa} For an application focused on ${fields}, lay your relevant courses beside those figures. A percentile cannot show whether you completed the prerequisites, and an average does not tell you how an admissions reader will interpret your grading scale. Identify one concrete gap you can still address before the deadline.`,
    majorSelectivity: `${decision} The overall admit rate at ${c.shortName || c.name} is ${a.acceptanceRate}%. Popular fields include ${c.popularMajors.slice(0,2).map(m=>m.name).join(' and ')}. To judge selectivity in either field, ask how many students applied to that program and how many received offers. Ask which unit makes the admission decision and whether admission to that unit secures the intended major. If a second selection takes place after enrollment, ask what happens to students who do not receive their first choice.`,
    aidAndIntl: `${price} ${c.financialAid.pctReceivingAid}% of students receive financial aid. ${c.financialAid.meetsFullNeed ? 'The college meets full demonstrated financial need.' : 'Ask how much of your demonstrated need an award would cover.'} ${c.financialAid.needBlind ? 'The college practices need-blind admission.' : 'Check whether requesting aid affects your admission decision.'} The overall aid percentage does not tell you what a domestic or international applicant will receive. Request an estimate for your own citizenship, residency and household income. Compare the remaining annual bill after grants, including housing and travel. Before relying on that amount for the degree, confirm renewal conditions and how a change in family income would affect the award.`,
    whoShouldSkip: `${caution} Put ${c.shortName || c.name} beside a second college offering ${fields.split(' and ')[0]}. Write down the specific course, cost or admission condition that would make you choose this one. If the condition is still unresolved, keep the other application active. In particular, avoid spending your final application slot on an option you could attend only with an unconfirmed award or a place in a program the initial offer does not secure.`,
  };
}

export const COLLEGE_GUIDES: Partial<Record<string, CollegeGuide>> = Object.fromEntries(
  COLLEGES.filter(c => Object.hasOwn(focus, c.id)).map(c => [c.id, guide(c, focus[c.id])])
);
