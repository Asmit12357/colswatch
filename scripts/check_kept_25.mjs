import fs from 'fs';
import { COLLEGES } from '../src/data/colleges.ts';

const checkIds = [
  'juniata-college', 'susquehanna-univ', 'stockton-nj', 'hampden-sydney-va', 'uncw-wilmington',
  'app-state', 'ecu-carolina', 'wofford-college', 'cofc-charleston', 'spelman-college',
  'morehouse-college', 'fau-florida', 'unf-florida', 'rollins-college', 'wmu-michigan',
  'gvsu-michigan', 'csusm', 'csun', 'csuf', 'sfsu',
  'st-marys-ca', 'wwu-wa', 'unlv-nevada', 'unr-reno', 'nau-arizona'
];

checkIds.forEach(id => {
  const c = COLLEGES.find(x => x.id === id);
  if (c) {
    console.log(c.id, '| acc:', c.academics.acceptanceRate, '| sat:', c.academics.sat25 + '-' + c.academics.sat75, '| net:', c.tuition.avgNetPrice, '| desc:', c.description);
  } else {
    console.log(id, 'NOT FOUND!');
  }
});
