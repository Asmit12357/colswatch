// collegeData.ts - Build-time helpers that turn full college records into slim card items.
// Server-side only: it pulls in the image map and pricing rules.

import type { College } from '../data/colleges';
import { abroadPrice, abroadLivingCost, SPECIAL_MISSION } from '../data/matching';
import { getCollegeImageUrl } from '../data/collegeImages';
import type { CollegeCardItem } from './collegeCard';

/** Price a student should expect: average net price in the US, international tuition abroad. */
export function listedPrice(c: College): { price: number; priceKind: 'net' | 'intl' } {
  if (c.country !== 'United States') return { price: abroadPrice(c), priceKind: 'intl' };
  return { price: c.tuition.avgNetPrice, priceKind: 'net' };
}

export function toCardItem(c: College, popularity = 0): CollegeCardItem {
  const { price, priceKind } = listedPrice(c);
  return {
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
    undergrad: c.undergradEnrollment,
    sat25: c.academics.sat25,
    sat75: c.academics.sat75,
    avgGpa: c.academics.avgGpa,
    acceptanceRate: c.academics.acceptanceRate,
    price,
    priceKind,
    // US net prices already include housing; abroad we add living costs so "Lowest price" compares like with like.
    sortPrice: priceKind === 'intl' ? price + abroadLivingCost(c) : price,
    majors: [...new Set(c.popularMajors.map(m => m.category))],
    description: c.description,
    tuitionNote: c.tuitionNote || c.tuition.tuitionNote || '',
    website: c.website,
    imageUrl: getCollegeImageUrl(c.id),
    special: SPECIAL_MISSION[c.id]?.label || '',
    popularity,
  };
}
