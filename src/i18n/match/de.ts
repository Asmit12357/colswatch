// i18n/match/de.ts - Deutsch: the sentences the matcher writes into each result. See src/data/matchMessages.ts.
import type { MatchMessages, GpaContext, GpaComparison } from '../../data/matchMessages';

const NUMBER = new Intl.NumberFormat('de');
const num = (n: number) => NUMBER.format(Math.round(n));
const RATE = new Intl.NumberFormat('de', { maximumFractionDigits: 1 });
/** "3.80" → "3,80" */
const dec = (text: string) => text.replace('.', ',');
const money = (n: number) => `${num(n)} USD`;

const MAJORS: Record<string, string> = {
  cs: 'Informatik',
  engineering: 'Ingenieurwesen',
  business: 'Wirtschaft',
  'pre-med': 'Medizin und Gesundheit',
  'natural-sciences': 'Mathematik und Naturwissenschaften',
  'social-sciences': 'Sozialwissenschaften',
  humanities: 'Geisteswissenschaften',
  arts: 'Kunst und Design',
};

const SETTINGS: Record<string, string> = {
  urban: 'Städtischer Campus',
  suburban: 'Vorstädtischer Campus',
  'college-town': 'Campus in einer Universitätsstadt',
  rural: 'Ländlicher Campus',
};

const SIZES_ATTR: Record<string, string> = { small: 'kleine', medium: 'mittelgroße', large: 'große' };
const SIZES_PRED: Record<string, string> = { small: 'klein', medium: 'mittelgroß', large: 'groß' };

const REGIONS: Record<string, string> = {
  northeast: 'Nordosten',
  'mid-atlantic': 'Mittelatlantik',
  south: 'Süden',
  midwest: 'Mittlerer Westen',
  west: 'Westen',
  international: 'International',
};

const LANGUAGES: Record<string, string> = {
  German: 'Deutsch', French: 'Französisch', Dutch: 'Niederländisch', Italian: 'Italienisch', Spanish: 'Spanisch',
  Japanese: 'Japanisch', Korean: 'Koreanisch', Mandarin: 'Mandarin', Swedish: 'Schwedisch', Danish: 'Dänisch',
  Norwegian: 'Norwegisch', Finnish: 'Finnisch', Czech: 'Tschechisch', Hungarian: 'Ungarisch', Polish: 'Polnisch',
  Portuguese: 'Portugiesisch', Hebrew: 'Hebräisch', Arabic: 'Arabisch',
};

const GPA_PREFIX: Record<GpaContext, string> = {
  blind: 'Berücksichtigt weder SAT noch ACT; dein ',
  noRange: 'Veröffentlicht keinen SAT-Bereich; dein ',
  testOptional: 'Testoptionale Prüfung: dein ',
};

const GPA_VERB: Record<GpaComparison, string> = { above: 'liegt über', close: 'liegt nahe an', below: 'liegt unter' };

const SPECIAL_LABELS: Record<string, string> = {
  "Women's college": 'Frauen-College',
  "Men's college": 'Männer-College',
  'Military college': 'Militärakademie',
  'Maritime academy': 'Seefahrtsakademie',
  'Religious requirement': 'Religiöse Voraussetzung',
};

const SPECIAL_NOTES: Record<string, (name: string) => string> = {
  "Women's college": name => `${name} ist ein reines Frauen-College.`,
  "Men's college": name => `${name} ist ein reines Männer-College.`,
  'Military college': name => `${name} ist eine Militärakademie: Militärische Ausbildung oder Dienst können verlangt werden.`,
  'Maritime academy': name => `${name} ist eine Seefahrtsakademie mit militärisch geprägtem Regiment.`,
  'Religious requirement': name => `${name} stellt religiöse Voraussetzungen, etwa eine kirchliche Empfehlung.`,
};

export const messages: MatchMessages = {
  money,
  shortMoney: n => (n >= 1000 ? `${num(Math.round(n / 1000) * 1000)} USD` : money(n)),
  num,
  majorLabel: id => MAJORS[id] || id,
  regionLabel: id => REGIONS[id] || id,
  regionJoiner: ' / ',
  satAboveFar: (sat, range) => `Dein SAT von ${sat} liegt deutlich über den mittleren 50 % (${range}) – der Unterricht könnte dich weniger fordern als deine Mitstudierenden.`,
  satAbove: (sat, range) => `Dein SAT von ${sat} liegt über den mittleren 50 % (${range}).`,
  satUpper: (sat, range) => `Dein SAT von ${sat} liegt in der oberen Hälfte der mittleren 50 % (${range}).`,
  satLower: (sat, range) => `Dein SAT von ${sat} liegt innerhalb der mittleren 50 % (${range}), in der unteren Hälfte.`,
  satBelow: (sat, range) => `Dein SAT von ${sat} liegt unter den mittleren 50 % (${range}) – Aufsätze und Aktivitäten müssen mehr Gewicht tragen.`,
  gpaNote: (context, comparison, gpa, avg, weighted) =>
    `${GPA_PREFIX[context]}GPA von ${dec(gpa)} ${GPA_VERB[comparison]} ${weighted ? `dem ungewichteten Durchschnitt von ca. ${dec(avg)}` : `dem Durchschnitt von ${dec(avg)}`}.`,
  blindNote: 'Berücksichtigt weder SAT noch ACT; die Zulassung beruht auf deinen Noten und belegten Kursen.',
  holisticNote: 'Bewertet Bewerbende ganzheitlich; dein Zeugnis wird in seinem nationalen Kontext gelesen.',
  specialNote: (englishNote, label, name) => (SPECIAL_NOTES[label] ? SPECIAL_NOTES[label](name) : englishNote),
  specialLabel: label => SPECIAL_LABELS[label] || label,
  needsScores: 'Verlangt SAT- oder ACT-Werte – du müsstest den Test vor der Bewerbung ablegen.',
  teachingLanguage: language => {
    const names = language.split(' or ').map(part => LANGUAGES[part] || part).join(' oder ');
    return `Der Großteil der Bachelorlehre findet hier auf ${names} statt; suche nach englischsprachigen Programmen.`;
  },
  netherlandsNote: 'Viele Bachelorstudiengänge werden hier auf Englisch angeboten, aber nicht alle – prüfe deinen.',
  lowAdmit: rate => `Nimmt ${RATE.format(rate)} % der Bewerbenden auf – für alle ambitioniert, unabhängig von den Testwerten.`,
  breadth: n => `Stark in ${n} verschiedenen Fächern – leicht zu erkunden, bevor du dich festlegst.`,
  majorTop5: label => `Eines der stärksten Programme für ${label} in unserer Datenbank.`,
  majorTop10: label => `Hoch angesehenes Programm für ${label}.`,
  majorTop15: label => `Angesehenes Programm für ${label}.`,
  majorPopular: named => `${named} gehört zu den beliebten Studiengängen.`,
  majorMaybeNot: label => `Möglicherweise wird ${label} nicht angeboten – prüfe das vor der Bewerbung.`,
  majorNotSignature: label => `${label} gehört nicht zu den Aushängeschild-Programmen – informiere dich vor der Bewerbung beim Fachbereich.`,
  basisNote: (basis, living) =>
    basis === 'out-of-state' ? ' (Schätzung für Auswärtige)'
      : basis === 'international' ? ' (Schätzung für internationale Studierende)'
      : basis === 'abroad' ? ` (internationale Studiengebühren + ca. ${living} Lebenshaltungskosten)`
      : '',
  costNote: (price, basisNote) => `Gesch. Nettopreis ${price}/Jahr${basisNote}.`,
  costFits: (price, basisNote, budget) => `Gesch. Nettopreis ${price}/Jahr${basisNote} passt zu deinem Budget von ${budget}.`,
  overBudget: (price, basisNote, over) => `Gesch. Nettopreis ${price}/Jahr${basisNote} liegt ${over} über deinem Budget.`,
  fullNeedHelps: ' Sie deckt 100 % des nachgewiesenen Bedarfs, dein tatsächlicher Preis könnte also niedriger sein.',
  settingMatch: (setting, city) => `${SETTINGS[setting] || setting} in ${city}, wie du es wolltest.`,
  sizeMatch: (size, n) => `Eine ${SIZES_ATTR[size]} Hochschule mit ${n} Bachelorstudierenden.`,
  sizeMismatch: (n, size) => `${n} Bachelorstudierende – Größe „${SIZES_PRED[size]}“, nicht die von dir gewählte.`,
  priorityReason: (priority, meetsFullNeed) => {
    switch (priority) {
      case 'career': return 'Starke Karrieresignale für deine Priorität Nr. 1: Selektivität, Standort und gefragte Studiengänge.';
      case 'research': return 'Forschungsintensiver Campus – passt gut zu deiner Priorität Nr. 1, Forschung im Bachelorstudium.';
      case 'sports': return 'Großer Hochschulsport und Spieltagskultur – deine Priorität Nr. 1.';
      case 'diversity': return 'Vielfältige, energiegeladene Studierendengemeinschaft – deine Priorität Nr. 1.';
      default: return meetsFullNeed
        ? 'Deckt 100 % des nachgewiesenen finanziellen Bedarfs – starkes Preis-Leistungs-Verhältnis, deine Priorität Nr. 1.'
        : 'Niedrige Kosten für die gebotene Ausbildung – deine Priorität Nr. 1.';
    }
  },
  outsideRegions: 'Außerhalb der von dir gewählten Regionen.',
  regionNoneFound: regions => `Wir konnten für dein Profil keine Treffer in ${regions} finden, daher stammen diese aus allen Regionen.`,
  regionOnlyN: (n, regions) => `Nur ${n} ${n === 1 ? 'Treffer' : 'Treffer'} in ${regions}; der Rest deiner Liste stammt aus anderen Regionen.`,
};
