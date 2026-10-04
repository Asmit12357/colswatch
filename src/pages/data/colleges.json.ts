// /data/colleges.json - Directory dataset generated at build time from src/data/colleges.ts,
// so the client-side search can never drift out of sync with the college pages.
import type { APIRoute } from 'astro';
import { COLLEGES } from '../../data/colleges';
import { toCardItem } from '../../lib/collegeData';

export const GET: APIRoute = () => {
  const items = COLLEGES.map((college, index) => toCardItem(college, index));
  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
