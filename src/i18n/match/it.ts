// i18n/match/it.ts - Italiano: the sentences the matcher writes into each result. See src/data/matchMessages.ts.
import type { MatchMessages, GpaContext, GpaComparison } from '../../data/matchMessages';

const NUMBER = new Intl.NumberFormat('it');
const num = (n: number) => NUMBER.format(Math.round(n));
const RATE = new Intl.NumberFormat('it', { maximumFractionDigits: 1 });
/** "3.80" → "3,80" */
const dec = (text: string) => text.replace('.', ',');
const money = (n: number) => `${num(n)} USD`;

const MAJORS: Record<string, string> = {
  cs: 'informatica',
  engineering: 'ingegneria',
  business: 'economia',
  'pre-med': 'medicina e salute',
  'natural-sciences': 'matematica e scienze naturali',
  'social-sciences': 'scienze sociali',
  humanities: 'discipline umanistiche',
  arts: 'arti e design',
};

const SETTINGS: Record<string, string> = {
  urban: 'Campus urbano',
  suburban: 'Campus periferico',
  'college-town': 'Campus in una città universitaria',
  rural: 'Campus rurale',
};

const SIZES: Record<string, string> = { small: 'piccolo', medium: 'di medie dimensioni', large: 'grande' };
const SIZES_ADJ: Record<string, string> = { small: 'piccole', medium: 'medie', large: 'grandi' };

const REGIONS: Record<string, string> = {
  northeast: 'Nordest',
  'mid-atlantic': 'Medio Atlantico',
  south: 'Sud',
  midwest: 'Midwest',
  west: 'Ovest',
  international: 'Internazionale',
};

const LANGUAGES: Record<string, string> = {
  German: 'tedesco', French: 'francese', Dutch: 'olandese', Italian: 'italiano', Spanish: 'spagnolo',
  Japanese: 'giapponese', Korean: 'coreano', Mandarin: 'mandarino', Swedish: 'svedese', Danish: 'danese',
  Norwegian: 'norvegese', Finnish: 'finlandese', Czech: 'ceco', Hungarian: 'ungherese', Polish: 'polacco',
  Portuguese: 'portoghese', Hebrew: 'ebraico', Arabic: 'arabo',
};

const GPA_PREFIX: Record<GpaContext, string> = {
  blind: 'Non considera né il SAT né l’ACT; il tuo ',
  noRange: 'Non pubblica fasce SAT; il tuo ',
  testOptional: 'Valutazione con test facoltativi: il tuo ',
};

const GPA_VERB: Record<GpaComparison, string> = { above: 'è superiore alla', close: 'è vicino alla', below: 'è inferiore alla' };

const SPECIAL_LABELS: Record<string, string> = {
  "Women's college": 'College femminile',
  "Men's college": 'College maschile',
  'Military college': 'College militare',
  'Maritime academy': 'Accademia marittima',
  'Religious requirement': 'Requisito religioso',
};

const SPECIAL_NOTES: Record<string, (name: string) => string> = {
  "Women's college": name => `${name} è un college solo per donne.`,
  "Men's college": name => `${name} è un college solo per uomini.`,
  'Military college': name => `${name} è un college militare: può richiedere addestramento o servizio militare.`,
  'Maritime academy': name => `${name} è un’accademia marittima con un regime di disciplina militare.`,
  'Religious requirement': name => `${name} richiede requisiti religiosi, come una raccomandazione ecclesiastica.`,
};

export const messages: MatchMessages = {
  money,
  shortMoney: n => (n >= 1000 ? `${Math.round(n / 1000)}k USD` : money(n)),
  num,
  majorLabel: id => MAJORS[id] || id,
  regionLabel: id => REGIONS[id] || id,
  regionJoiner: ' / ',
  satAboveFar: (sat, range) => `Il tuo SAT di ${sat} è ben sopra il 50% centrale (${range}): le lezioni potrebbero sembrarti meno impegnative che ai tuoi compagni.`,
  satAbove: (sat, range) => `Il tuo SAT di ${sat} è sopra il 50% centrale (${range}).`,
  satUpper: (sat, range) => `Il tuo SAT di ${sat} è nella metà superiore del 50% centrale (${range}).`,
  satLower: (sat, range) => `Il tuo SAT di ${sat} rientra nel 50% centrale (${range}), nella metà inferiore.`,
  satBelow: (sat, range) => `Il tuo SAT di ${sat} è sotto il 50% centrale (${range}): saggi e attività dovranno pesare di più.`,
  gpaNote: (context, comparison, gpa, avg, weighted) =>
    `${GPA_PREFIX[context]}GPA di ${dec(gpa)} ${GPA_VERB[comparison]} ${weighted ? `media non ponderata di circa ${dec(avg)}` : `media di ${dec(avg)}`}.`,
  blindNote: 'Non considera né il SAT né l’ACT; l’ammissione si basa sui tuoi voti e sui corsi seguiti.',
  holisticNote: 'Valuta i candidati in modo olistico; la tua pagella viene letta nel suo contesto nazionale.',
  specialNote: (englishNote, label, name) => (SPECIAL_NOTES[label] ? SPECIAL_NOTES[label](name) : englishNote),
  specialLabel: label => SPECIAL_LABELS[label] || label,
  needsScores: 'Richiede punteggi SAT o ACT: dovresti sostenere il test prima di candidarti.',
  teachingLanguage: language => {
    const names = language.split(' or ').map(part => LANGUAGES[part] || part).join(' o ');
    return `La maggior parte dei corsi di primo ciclo qui si tiene in ${names}; cerca programmi in lingua inglese.`;
  },
  netherlandsNote: 'Molte lauree triennali qui si tengono in inglese, ma non tutte: verifica la tua.',
  lowAdmit: rate => `Ammette il ${RATE.format(rate)}% dei candidati: ambizioso per tutti, qualunque sia il punteggio.`,
  breadth: n => `Forte in ${n} campi diversi: facile da esplorare prima di scegliere il corso.`,
  majorTop5: label => `Uno dei programmi di ${label} più solidi del nostro database.`,
  majorTop10: label => `Programma di ${label} molto stimato.`,
  majorTop15: label => `Programma di ${label} stimato.`,
  majorPopular: named => `${named} è uno dei suoi corsi più popolari.`,
  majorMaybeNot: label => `Potrebbe non offrire ${label}: verifica prima di candidarti.`,
  majorNotSignature: label => `${label} non è tra i suoi programmi di punta: informati presso il dipartimento prima di candidarti.`,
  basisNote: (basis, living) =>
    basis === 'out-of-state' ? ' (stima per gli studenti di fuori stato)'
      : basis === 'international' ? ' (stima per gli studenti internazionali)'
      : basis === 'abroad' ? ` (retta internazionale + circa ${living} di costo della vita)`
      : '',
  costNote: (price, basisNote) => `Prezzo netto stim. di ${price}/anno${basisNote}.`,
  costFits: (price, basisNote, budget) => `Prezzo netto stim. di ${price}/anno${basisNote}: rientra nel tuo budget di ${budget}.`,
  overBudget: (price, basisNote, over) => `Prezzo netto stim. di ${price}/anno${basisNote}: ${over} oltre il tuo budget.`,
  fullNeedHelps: ' Copre il 100% del fabbisogno finanziario dimostrato, quindi il tuo prezzo reale potrebbe essere più basso.',
  settingMatch: (setting, city) => `${SETTINGS[setting] || setting} a ${city}, come volevi.`,
  sizeMatch: (size, n) => `Un college ${SIZES[size]} con ${n} studenti del primo ciclo.`,
  sizeMismatch: (n, size) => `${n} studenti del primo ciclo: dimensioni ${SIZES_ADJ[size]}, non quelle che hai scelto.`,
  priorityReason: (priority, meetsFullNeed) => {
    switch (priority) {
      case 'career': return 'Buoni segnali di carriera per la tua priorità n. 1: selettività, posizione e corsi molto richiesti.';
      case 'research': return 'Campus con molta ricerca: ideale per la tua priorità n. 1, la ricerca nel primo ciclo.';
      case 'sports': return 'Sport universitario di alto livello e atmosfera da giorno di partita, la tua priorità n. 1.';
      case 'diversity': return 'Una comunità studentesca diversificata e piena di energia, la tua priorità n. 1.';
      default: return meetsFullNeed
        ? 'Copre il 100% del fabbisogno finanziario dimostrato: ottimo rapporto qualità-prezzo, la tua priorità n. 1.'
        : 'Costo basso per la formazione che ricevi, la tua priorità n. 1.';
    }
  },
  outsideRegions: 'Fuori dalle regioni che hai scelto.',
  regionNoneFound: regions => `Non abbiamo trovato risultati in ${regions} per il tuo profilo, quindi questi provengono da tutte le regioni.`,
  regionOnlyN: (n, regions) => `Solo ${n} ${n === 1 ? 'risultato' : 'risultati'} in ${regions}; il resto della tua lista proviene da altre regioni.`,
};
