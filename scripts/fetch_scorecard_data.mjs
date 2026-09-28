// scripts/fetch_scorecard_data.mjs
import fs from 'fs';

const templated = JSON.parse(fs.readFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/all_templated.json', 'utf8'));
const dupes = JSON.parse(fs.readFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/all_duplicates.json', 'utf8'));
const dupeIds = new Set();
dupes.forEach(d => d.items.forEach(i => dupeIds.add(i.id)));

const standalone = templated.filter(t => !dupeIds.has(t.id));
console.log('Fetching Scorecard data for', standalone.length, 'standalone colleges...');

async function fetchForCollege(c) {
  // Candidate search strings
  const cleanName = c.name.replace(/\s*\([^)]*\)/g, '').replace(/,\s*[A-Z]{2}$/, '').trim();
  const nameWithoutPrefix = cleanName.replace(/^SUNY\s+/i, '').replace(/^The\s+/i, '').replace(/^University at\s+/i, '');
  const coreWord = cleanName.split(' ')[0];

  const queries = [
    cleanName,
    nameWithoutPrefix,
    c.city,
    coreWord
  ];

  for (const q of queries) {
    if (!q || q.length < 3) continue;
    try {
      const url = `https://api.data.gov/ed/collegescorecard/v1/schools?api_key=DEMO_KEY&school.search=${encodeURIComponent(q)}&school.state=${c.state}&fields=id,school.name,school.city,school.state,latest.admissions.admission_rate.overall,latest.admissions.sat_scores.25th_percentile.math,latest.admissions.sat_scores.75th_percentile.math,latest.admissions.sat_scores.25th_percentile.critical_reading,latest.admissions.sat_scores.75th_percentile.critical_reading,latest.cost.avg_net_price.public,latest.cost.avg_net_price.private,latest.cost.avg_net_price.overall,latest.cost.tuition.in_state,latest.cost.tuition.out_of_state,latest.student.size`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.results && data.results.length > 0) {
        // Find best match in state
        let best = data.results.find(r => {
          const sCity = (r['school.city'] || r.school?.city || '').toLowerCase();
          return sCity === c.city.toLowerCase();
        });
        if (!best) {
          best = data.results.find(r => {
            const sName = (r['school.name'] || r.school?.name || '').toLowerCase();
            return sName.includes(nameWithoutPrefix.toLowerCase()) || nameWithoutPrefix.toLowerCase().includes(sName);
          });
        }
        if (!best && data.results.length === 1) {
          best = data.results[0];
        }

        if (best) {
          const sName = best['school.name'] || best.school?.name;
          const sCity = best['school.city'] || best.school?.city;
          return {
            id: c.id,
            name: c.name,
            state: c.state,
            city: c.city,
            found: true,
            scorecardName: sName,
            scorecardCity: sCity,
            rate: best['latest.admissions.admission_rate.overall'],
            math25: best['latest.admissions.sat_scores.25th_percentile.math'],
            math75: best['latest.admissions.sat_scores.75th_percentile.math'],
            read25: best['latest.admissions.sat_scores.25th_percentile.critical_reading'],
            read75: best['latest.admissions.sat_scores.75th_percentile.critical_reading'],
            netPub: best['latest.cost.avg_net_price.public'],
            netPriv: best['latest.cost.avg_net_price.private'],
            netOverall: best['latest.cost.avg_net_price.overall'],
            inState: best['latest.cost.tuition.in_state'],
            outState: best['latest.cost.tuition.out_of_state'],
            size: best['latest.student.size']
          };
        }
      }
    } catch (e) {
      // try next query
    }
  }

  return { id: c.id, name: c.name, state: c.state, city: c.city, found: false };
}

async function runAll() {
  const results = [];
  for (let i = 0; i < standalone.length; i++) {
    const c = standalone[i];
    const res = await fetchForCollege(c);
    results.push(res);
    const ratePct = res.rate != null ? Math.round(res.rate * 100) + '%' : 'N/A';
    const sat = (res.math25 && res.read25) ? `${res.math25 + res.read25}-${res.math75 + res.read75}` : 'N/A';
    const net = res.netPub || res.netPriv || res.netOverall || 'N/A';
    console.log(`[${i+1}/${standalone.length}] ${c.id}: ${res.found ? res.scorecardName + ' | Acc: ' + ratePct + ' | SAT: ' + sat + ' | Net: $' + net : 'NOT FOUND'}`);
    await new Promise(r => setTimeout(r, 150));
  }

  fs.writeFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/scorecard_results.json', JSON.stringify(results, null, 2));
  console.log('Finished! Saved to scratch/scorecard_results.json');
}

runAll();
