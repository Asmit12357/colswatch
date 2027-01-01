// Run after npm run build. To enforce the batch boundary, pass a clean pre-change
// dist directory and the only IDs allowed to differ, e.g. /tmp/before u-hamburg.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const [before, ...ids] = process.argv.slice(2);
const records = 'src/data/verifiedProfiles';
const pages = new Map();
const read = path => readFileSync(path, 'utf8');
const decode = text => text.replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&');

for (const file of readdirSync(records).filter(name => name.endsWith('.json'))) {
  const id = file.slice(0, -5);
  const profile = JSON.parse(read(join(records, file)));
  const path = join('colleges', id, 'index.html');
  pages.set(id, path);
  const html = read(join('dist', path));
  const body = decode(html.split('<body')[1].replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, ''));
  const schema = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(match => JSON.parse(match[1]));
  const school = schema.find(item => item['@type'] === 'CollegeOrUniversity');
  const faq = schema.find(item => item['@type'] === 'FAQPage');
  assert.equal(new Date(profile.checked).toISOString().slice(0, 10), profile.checked, id);
  assert.ok(Number.isInteger(profile.founded) && profile.founded > 0 &&
    profile.founded <= Number(profile.checked.slice(0, 4)), id);
  assert.equal(school.foundingDate, String(profile.founded), id);
  assert.equal(school.description, profile.summary, id);
  assert.ok(decode(html).includes(`<title>${profile.title}</title>`), id);
  assert.ok(html.includes(`rel="canonical" href="https://ezcollegefinder.com/colleges/${id}/"`), id);
  assert.match(html, /name="robots" content="index, follow/, id);
  assert.ok(html.includes('G-FL3373EDJ7'), id);
  assert.equal(body.match(/<h1\b/g)?.length, 1, id);
  assert.ok(body.includes('data-verified-profile'), id);
  const visible = body.replace(/<[^>]*>/g, ' ');
  assert.ok(!/id="(?:stand|faq|strategy)-heading"|data-acceptance=/.test(body),
    `${id} still includes generated advice`);
  assert.ok(profile.questions.length > 0, id);
  assert.deepEqual(faq.mainEntity.map(q => [q.name, q.acceptedAnswer.text]),
    profile.questions.map(q => [q.question, q.answer]), id);
  assert.ok(profile.title.trim() && profile.summary.trim(), id);
  assert.ok(decode(html).includes(`name="description" content="${profile.summary}"`), id);
  assert.ok(body.includes(`datetime="${profile.checked}"`), id);
  for (const value of [profile.history,
    `Founded ${profile.founded}`, ...profile.questions.flatMap(q => [q.question, q.answer, q.source])]) {
    assert.ok(value?.trim() && visible.includes(value),
      `${id} missing text: ${value}`);
  }
  for (const url of [profile.historyUrl, ...profile.questions.map(q => q.url)]) {
    assert.equal(new URL(url).protocol, 'https:', id);
    assert.ok(body.includes(`href="${url}"`), `${id} missing source: ${url}`);
  }
}
assert.ok(pages.size, 'No verified profiles found');
console.log(`Checked ${pages.size} verified profiles`);

if (before) {
  assert.ok(ids.length >= 1 && ids.length <= 5, 'Specify 1 to 5 profile IDs');
  for (const id of ids) assert.ok(pages.has(id), `Unknown profile: ${id}`);
  const files = root => readdirSync(root, { recursive: true })
    .filter(path => statSync(join(root, path)).isFile()).sort();
  const current = files('dist');
  assert.deepEqual(current, files(before), 'File added or removed from the build');
  const changed = current.filter(path =>
    !readFileSync(join(before, path)).equals(readFileSync(join('dist', path))));
  assert.deepEqual(changed, ids.map(id => pages.get(id)).sort(), 'Unexpected changed files');
  console.log(`Only ${changed.length} of ${current.length} files changed`, changed);
}
