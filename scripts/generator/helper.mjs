// helper.mjs - College record generator and validator

export function createCollege(data) {
  const enrollment = data.undergradEnrollment || 12000;
  const sizeTier = enrollment < 5000 ? 'small' : enrollment <= 15000 ? 'medium' : 'large';

  const sat25 = data.sat25 || 1200;
  const sat75 = data.sat75 || Math.min(1600, sat25 + 140);
  const act25 = data.act25 || Math.round((sat25 - 400) / 33);
  const act75 = data.act75 || Math.round((sat75 - 400) / 33);
  const avgGpa = data.avgGpa || 3.75;
  const acceptanceRate = data.acceptanceRate || 35;

  const inState = data.inState || (data.type === 'public' ? 12500 : 54000);
  const outOfState = data.outOfState || (data.type === 'public' ? 36000 : inState);
  const avgNetPrice = data.avgNetPrice || Math.round(inState * 0.7);

  const meetsFullNeed = data.meetsFullNeed ?? (acceptanceRate < 15);
  const needBlind = data.needBlind ?? (acceptanceRate < 25);
  const pctReceivingAid = data.pctReceivingAid || (data.type === 'public' ? 65 : 75);

  const region = data.country && data.country !== 'United States' 
    ? 'international' 
    : (data.region || 'northeast');

  const popularMajors = data.popularMajors && data.popularMajors.length > 0 
    ? data.popularMajors 
    : [
        { name: 'Computer Science & Software', category: 'cs', rankTier: 'top-15' },
        { name: 'Mechanical & Electrical Engineering', category: 'engineering', rankTier: 'top-15' },
        { name: 'Business Administration & Finance', category: 'business', rankTier: 'strong' },
        { name: 'Biological Sciences & Pre-Health', category: 'pre-med', rankTier: 'strong' },
        { name: 'Economics & Public Policy', category: 'social-sciences', rankTier: 'top-15' }
      ];

  const strengths = data.strengths && data.strengths.length > 0 
    ? data.strengths 
    : ['career', 'research', 'value'];

  return {
    id: data.id,
    name: data.name,
    shortName: data.shortName || data.name,
    slug: data.slug || data.id,
    city: data.city,
    state: data.state || '',
    country: data.country || 'United States',
    region,
    setting: data.setting || 'urban',
    type: data.type || 'public',
    undergradEnrollment: enrollment,
    sizeTier,
    tuition: {
      inState,
      outOfState,
      avgNetPrice
    },
    financialAid: {
      meetsFullNeed,
      needBlind,
      pctReceivingAid
    },
    academics: {
      acceptanceRate,
      sat25,
      sat75,
      act25: Math.max(15, Math.min(36, act25)),
      act75: Math.max(18, Math.min(36, act75)),
      avgGpa
    },
    popularMajors,
    strengths,
    highlights: data.highlights || [
      `Renowned for distinguished faculty and undergraduate innovation`,
      `Strong industry recruitment and extensive alumni network`,
      `Evaluates SAT scores holistically for merit scholarships and honors entry`
    ],
    description: data.description || `${data.name} is an internationally recognized institution in ${data.city}, offering world-class academics, research, and career preparation.`,
    website: data.website || `https://${data.id}.edu`,
    founded: data.founded || 1900
  };
}
