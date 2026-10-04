// i18n/match/fr.ts - Français : les phrases que le moteur écrit dans chaque résultat. See src/data/matchMessages.ts.
import type { MatchMessages, GpaContext, GpaComparison } from '../../data/matchMessages';

const NUMBER = new Intl.NumberFormat('fr');
// Intl uses a narrow no-break space between digit groups; swap it for a plain no-break space so it renders everywhere
const num = (n: number) => NUMBER.format(Math.round(n)).replace(/ /g, ' ');
const RATE = new Intl.NumberFormat('fr', { maximumFractionDigits: 1 });
/** "3.80" → "3,80" */
const dec = (text: string) => text.replace('.', ',');
const money = (n: number) => `${num(n)} USD`;

const MAJORS: Record<string, string> = {
  cs: 'informatique',
  engineering: 'ingénierie',
  business: 'commerce',
  'pre-med': 'médecine et santé',
  'natural-sciences': 'mathématiques et sciences naturelles',
  'social-sciences': 'sciences sociales',
  humanities: 'lettres et sciences humaines',
  arts: 'arts et design',
};

const SETTINGS: Record<string, string> = {
  urban: 'Campus urbain',
  suburban: 'Campus périurbain',
  'college-town': 'Campus dans une ville universitaire',
  rural: 'Campus rural',
};

const SIZES: Record<string, string> = { small: 'petite', medium: 'de taille moyenne', large: 'grande' };
const SIZES_ADJ: Record<string, string> = { small: 'petite', medium: 'moyenne', large: 'grande' };

const REGIONS: Record<string, string> = {
  northeast: 'Nord-Est',
  'mid-atlantic': 'Atlantique centre',
  south: 'Sud',
  midwest: 'Midwest',
  west: 'Ouest',
  international: 'International',
};

const LANGUAGES: Record<string, string> = {
  German: 'allemand', French: 'français', Dutch: 'néerlandais', Italian: 'italien', Spanish: 'espagnol',
  Japanese: 'japonais', Korean: 'coréen', Mandarin: 'mandarin', Swedish: 'suédois', Danish: 'danois',
  Norwegian: 'norvégien', Finnish: 'finnois', Czech: 'tchèque', Hungarian: 'hongrois', Polish: 'polonais',
  Portuguese: 'portugais', Hebrew: 'hébreu', Arabic: 'arabe',
};

const GPA_PREFIX: Record<GpaContext, string> = {
  blind: 'Ne tient pas compte du SAT ni de l’ACT ; votre ',
  noRange: 'Ne publie pas de plage de SAT ; votre ',
  testOptional: 'Examen avec tests facultatifs : votre ',
};

const GPA_VERB: Record<GpaComparison, string> = { above: 'est supérieur à', close: 'est proche de', below: 'est inférieur à' };

const SPECIAL_LABELS: Record<string, string> = {
  "Women's college": 'Université féminine',
  "Men's college": 'Université masculine',
  'Military college': 'Université militaire',
  'Maritime academy': 'Académie maritime',
  'Religious requirement': 'Exigence religieuse',
};

const SPECIAL_NOTES: Record<string, (name: string) => string> = {
  "Women's college": name => `${name} est une université réservée aux femmes.`,
  "Men's college": name => `${name} est une université réservée aux hommes.`,
  'Military college': name => `${name} est une université militaire : une formation ou un service militaire peut être exigé.`,
  'Maritime academy': name => `${name} est une académie maritime au régime de discipline militaire.`,
  'Religious requirement': name => `${name} impose des exigences religieuses, comme une recommandation ecclésiastique.`,
};

export const messages: MatchMessages = {
  money,
  shortMoney: n => (n >= 1000 ? `${Math.round(n / 1000)} k$` : money(n)),
  num,
  majorLabel: id => MAJORS[id] || id,
  regionLabel: id => REGIONS[id] || id,
  regionJoiner: ' / ',
  satAboveFar: (sat, range) => `Votre SAT de ${sat} est nettement au-dessus des 50 % médians (${range}) : les cours pourraient vous sembler moins exigeants qu’à vos camarades.`,
  satAbove: (sat, range) => `Votre SAT de ${sat} est au-dessus des 50 % médians (${range}).`,
  satUpper: (sat, range) => `Votre SAT de ${sat} se situe dans la moitié supérieure des 50 % médians (${range}).`,
  satLower: (sat, range) => `Votre SAT de ${sat} se situe dans les 50 % médians (${range}), dans la moitié inférieure.`,
  satBelow: (sat, range) => `Votre SAT de ${sat} est sous les 50 % médians (${range}) : les essais et les activités devront peser davantage.`,
  gpaNote: (context, comparison, gpa, avg, weighted) =>
    `${GPA_PREFIX[context]}GPA de ${dec(gpa)} ${GPA_VERB[comparison]} ${weighted ? `sa moyenne non pondérée d’environ ${dec(avg)}` : `sa moyenne de ${dec(avg)}`}.`,
  blindNote: 'Ne tient pas compte du SAT ni de l’ACT ; l’admission repose sur vos notes et les cours que vous avez suivis.',
  holisticNote: 'Évalue les candidats de manière globale ; votre relevé de notes est lu dans son contexte national.',
  specialNote: (englishNote, label, name) => (SPECIAL_NOTES[label] ? SPECIAL_NOTES[label](name) : englishNote),
  specialLabel: label => SPECIAL_LABELS[label] || label,
  needsScores: 'Exige des scores au SAT ou à l’ACT : vous devriez passer le test avant de candidater.',
  teachingLanguage: language => {
    const names = language.split(' or ').map(part => LANGUAGES[part] || part).join(' ou ');
    return `L’essentiel de l’enseignement de premier cycle s’y fait en ${names} ; cherchez des programmes enseignés en anglais.`;
  },
  netherlandsNote: 'De nombreuses licences y sont enseignées en anglais, mais pas toutes : vérifiez la vôtre.',
  lowAdmit: rate => `Admet ${RATE.format(rate)} % des candidats : ambitieuse pour tout le monde, quels que soient les scores.`,
  breadth: n => `Solide dans ${n} domaines différents : facile d’explorer avant de choisir sa filière.`,
  majorTop5: label => `L’un des programmes de ${label} les plus solides de notre base de données.`,
  majorTop10: label => `Programme de ${label} très réputé.`,
  majorTop15: label => `Programme de ${label} réputé.`,
  majorPopular: named => `${named} fait partie de ses filières les plus populaires.`,
  majorMaybeNot: label => `Il se peut que le domaine « ${label} » ne soit pas proposé : vérifiez avant de candidater.`,
  majorNotSignature: label => `Le domaine ${label} ne fait pas partie de ses programmes phares : renseignez-vous auprès du département avant de candidater.`,
  basisNote: (basis, living) =>
    basis === 'out-of-state' ? ' (estimation pour les étudiants hors de l’État)'
      : basis === 'international' ? ' (estimation pour les étudiants internationaux)'
      : basis === 'abroad' ? ` (frais de scolarité internationaux + environ ${living} de coût de la vie)`
      : '',
  costNote: (price, basisNote) => `Prix net est. de ${price}/an${basisNote}.`,
  costFits: (price, basisNote, budget) => `Prix net est. de ${price}/an${basisNote} : dans votre budget de ${budget}.`,
  overBudget: (price, basisNote, over) => `Prix net est. de ${price}/an${basisNote} : ${over} au-dessus de votre budget.`,
  fullNeedHelps: ' Elle couvre 100 % des besoins financiers démontrés, votre prix réel pourrait donc être plus bas.',
  settingMatch: (setting, city) => `${SETTINGS[setting] || setting} à ${city}, comme vous le souhaitiez.`,
  sizeMatch: (size, n) => `Une université ${SIZES[size]} de ${n} étudiants de premier cycle.`,
  sizeMismatch: (n, size) => `${n} étudiants de premier cycle : taille ${SIZES_ADJ[size]}, pas celle que vous avez choisie.`,
  priorityReason: (priority, meetsFullNeed) => {
    switch (priority) {
      case 'career': return 'De solides atouts de carrière pour votre priorité n° 1 : sélectivité, lieu et programmes très demandés.';
      case 'research': return 'Campus très actif en recherche : idéal pour votre priorité n° 1, la recherche en premier cycle.';
      case 'sports': return 'Sport universitaire de haut niveau et ambiance des jours de match, votre priorité n° 1.';
      case 'diversity': return 'Une communauté étudiante diverse et pleine d’énergie, votre priorité n° 1.';
      default: return meetsFullNeed
        ? 'Couvre 100 % des besoins financiers démontrés : excellent rapport qualité-prix, votre priorité n° 1.'
        : 'Coût faible pour la formation obtenue, votre priorité n° 1.';
    }
  },
  outsideRegions: 'Hors des régions que vous avez choisies.',
  regionNoneFound: regions => `Nous n’avons trouvé aucun résultat en ${regions} pour votre profil ; ceux-ci viennent donc de toutes les régions.`,
  regionOnlyN: (n, regions) => `Seulement ${n} ${n === 1 ? 'résultat' : 'résultats'} en ${regions} ; le reste de votre liste vient d’autres régions.`,
};
