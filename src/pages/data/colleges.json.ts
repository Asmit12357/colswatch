import type { APIRoute } from 'astro';
import { COLLEGES } from '../../data/colleges';
import { getCollegeImageUrl } from '../../data/collegeImages';

export const GET: APIRoute = async () => {
  const directoryData = COLLEGES.map(c => ({
    id: c.id,
    name: c.name,
    shortName: c.shortName || '',
    city: c.city,
    state: c.state,
    country: c.country || 'United States',
    region: c.region,
    setting: c.setting,
    type: c.type,
    sizeTier: c.sizeTier,
    sat25: c.academics.sat25,
    sat75: c.academics.sat75,
    avgGpa: c.academics.avgGpa,
    acceptanceRate: c.academics.acceptanceRate,
    netPrice: c.tuition.avgNetPrice,
    majors: c.popularMajors.map(m => m.category),
    description: c.description,
    highlights: c.highlights.slice(0, 2),
    tuitionNote: c.tuitionNote || '',
    website: c.website,
    imageUrl: getCollegeImageUrl(c.id)
  }));

  return new Response(JSON.stringify(directoryData), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=31536000, immutable'
    }
  });
};
