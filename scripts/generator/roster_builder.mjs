// roster_builder.mjs - Utility to convert compact metadata tuples into full College objects
import { createCollege } from './helper.mjs';

export function buildCollegesFromRoster(roster) {
  return roster.map(item => {
    const [
      id,
      name,
      shortName,
      city,
      state,
      country,
      setting,
      type,
      undergradEnrollment,
      inState,
      outOfState,
      acceptanceRate,
      sat25,
      sat75,
      avgGpa,
      majorList, // e.g. [['cs', 'top-10', 'Computer Science'], ['business', 'top-15', 'Finance']]
      strengths,
      highlights,
      description,
      website,
      founded
    ] = item;

    const popularMajors = majorList.map(([cat, rank, majorName]) => ({
      name: majorName || getMajorNameForCategory(cat),
      category: cat,
      rankTier: rank || 'top-15'
    }));

    return createCollege({
      id,
      name,
      shortName: shortName || name,
      city,
      state,
      country,
      setting,
      type,
      undergradEnrollment,
      inState,
      outOfState,
      avgNetPrice: Math.round(inState * 0.75),
      acceptanceRate,
      sat25,
      sat75,
      avgGpa,
      popularMajors,
      strengths: strengths || ['career', 'research', 'value'],
      highlights: highlights || [
        `Distinguished faculty with active research and experiential learning`,
        `Direct admissions consideration and merit scholarships for SAT test-takers`,
        `Thriving campus community in ${city} with robust alumni network`
      ],
      description: description || `${name} is a premier institution located in ${city}, ${state ? state + ', ' : ''}${country}, offering world-class academics and high career mobility.`,
      website: website || `https://${id.replace(/-[a-z]{2}$/, '')}.edu`,
      founded: founded || 1920
    });
  });
}

function getMajorNameForCategory(cat) {
  switch (cat) {
    case 'cs': return 'Computer Science & Software Systems';
    case 'engineering': return 'Mechanical & Electrical Engineering';
    case 'business': return 'Business Administration & Management';
    case 'pre-med': return 'Biomedical Sciences & Pre-Health';
    case 'natural-sciences': return 'Physics, Math & Natural Sciences';
    case 'social-sciences': return 'Economics, Politics & Social Sciences';
    case 'humanities': return 'Humanities, History & Literature';
    case 'arts': return 'Digital Arts, Media & Design';
    default: return 'Interdisciplinary Studies';
  }
}
