import { COLLEGES } from '../src/data/colleges.ts';

const csus = COLLEGES.filter(c => c.name.toLowerCase().includes('california state') || c.name.toLowerCase().includes('cal poly'));
csus.forEach(c => {
  console.log(c.id, '|', c.name, '| sat:', c.academics.sat25 + '-' + c.academics.sat75);
});
