import { COLLEGES } from '../src/data/colleges.ts';

const targetIds = [
  'univ-miami', 'mines', 'stevens', 'cmc', 'rutgers',
  'univ-georgia', 'fsu', 'ucsd', 'ucsb', 'univ-utah',
  'howard-university', 'univ-alabama', 'univ-tennessee', 'univ-kentucky', 'univ-south-carolina',
  'univ-arkansas', 'richmond', 'ucsc', 'ucr', 'univ-denver'
];

targetIds.forEach(id => {
  const c = COLLEGES.find(x => x.id === id);
  if (c) {
    console.log(c.id, '|', c.name, '| acc:', c.academics.acceptanceRate, '| sat:', c.academics.sat25 + '-' + c.academics.sat75, '| net: $' + c.tuition.avgNetPrice, '| desc:', c.description.slice(0, 70));
  }
});
