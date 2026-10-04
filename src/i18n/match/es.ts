// i18n/match/es.ts - Español: the sentences the matcher writes into each result. See src/data/matchMessages.ts.
import type { MatchMessages, GpaContext, GpaComparison } from '../../data/matchMessages';

const NUMBER = new Intl.NumberFormat('es');
const num = (n: number) => NUMBER.format(Math.round(n));
const RATE = new Intl.NumberFormat('es', { maximumFractionDigits: 1 });
/** "3.80" → "3,80" */
const dec = (text: string) => text.replace('.', ',');
const money = (n: number) => `${num(n)} USD`;

const MAJORS: Record<string, string> = {
  cs: 'Informática',
  engineering: 'Ingeniería',
  business: 'Negocios',
  'pre-med': 'Medicina y salud',
  'natural-sciences': 'Matemáticas y ciencias naturales',
  'social-sciences': 'Ciencias sociales',
  humanities: 'Humanidades',
  arts: 'Arte y diseño',
};

const SETTINGS: Record<string, string> = {
  urban: 'Campus urbano',
  suburban: 'Campus suburbano',
  'college-town': 'Campus en una ciudad universitaria',
  rural: 'Campus rural',
};

const SIZES: Record<string, string> = { small: 'pequeña', medium: 'mediana', large: 'grande' };
const SIZE_MASC: Record<string, string> = { small: 'pequeño', medium: 'mediano', large: 'grande' };

const REGIONS: Record<string, string> = {
  northeast: 'Noreste',
  'mid-atlantic': 'Atlántico medio',
  south: 'Sur',
  midwest: 'Medio Oeste',
  west: 'Oeste',
  international: 'Internacional',
};

const LANGUAGES: Record<string, string> = {
  German: 'alemán', French: 'francés', Dutch: 'neerlandés', Italian: 'italiano', Spanish: 'español',
  Japanese: 'japonés', Korean: 'coreano', Mandarin: 'mandarín', Swedish: 'sueco', Danish: 'danés',
  Norwegian: 'noruego', Finnish: 'finés', Czech: 'checo', Hungarian: 'húngaro', Polish: 'polaco',
  Portuguese: 'portugués', Hebrew: 'hebreo', Arabic: 'árabe',
};

const GPA_PREFIX: Record<GpaContext, string> = {
  blind: 'No tiene en cuenta el SAT ni el ACT; tu ',
  noRange: 'No publica rangos del SAT; tu ',
  testOptional: 'Evaluación con pruebas opcionales: tu ',
};

const GPA_VERB: Record<GpaComparison, string> = { above: 'está por encima de', close: 'está cerca de', below: 'está por debajo de' };

const SPECIAL_LABELS: Record<string, string> = {
  "Women's college": 'Universidad femenina',
  "Men's college": 'Universidad masculina',
  'Military college': 'Universidad militar',
  'Maritime academy': 'Academia marítima',
  'Religious requirement': 'Requisito religioso',
};

const SPECIAL_NOTES: Record<string, (name: string) => string> = {
  "Women's college": name => `${name} es una universidad solo para mujeres.`,
  "Men's college": name => `${name} es una universidad solo para hombres.`,
  'Military college': name => `${name} es una universidad militar: puede exigir formación o servicio militar.`,
  'Maritime academy': name => `${name} es una academia marítima con un régimen de disciplina militar.`,
  'Religious requirement': name => `${name} exige requisitos religiosos, como un aval eclesiástico.`,
};

export const messages: MatchMessages = {
  money,
  shortMoney: n => (n >= 1000 ? `${Math.round(n / 1000)} mil USD` : money(n)),
  num,
  majorLabel: id => MAJORS[id] || id,
  regionLabel: id => REGIONS[id] || id,
  regionJoiner: ' / ',
  satAboveFar: (sat, range) => `Tu SAT de ${sat} está muy por encima del 50 % central (${range}): las clases podrían parecerte menos exigentes que a tus compañeros.`,
  satAbove: (sat, range) => `Tu SAT de ${sat} está por encima del 50 % central (${range}).`,
  satUpper: (sat, range) => `Tu SAT de ${sat} está en la mitad superior del 50 % central (${range}).`,
  satLower: (sat, range) => `Tu SAT de ${sat} está dentro del 50 % central (${range}), en la mitad inferior.`,
  satBelow: (sat, range) => `Tu SAT de ${sat} está por debajo del 50 % central (${range}): los ensayos y las actividades tendrán que pesar más.`,
  gpaNote: (context, comparison, gpa, avg, weighted) =>
    `${GPA_PREFIX[context]}GPA de ${dec(gpa)} ${GPA_VERB[comparison]} ${weighted ? `su media sin ponderar de ~${dec(avg)}` : `su media de ${dec(avg)}`}.`,
  blindNote: 'No tiene en cuenta el SAT ni el ACT; la admisión depende de tus notas y de los cursos que hayas hecho.',
  holisticNote: 'Evalúa a los solicitantes de forma integral; tu expediente se interpreta en su contexto nacional.',
  specialNote: (englishNote, label, name) => (SPECIAL_NOTES[label] ? SPECIAL_NOTES[label](name) : englishNote),
  specialLabel: label => SPECIAL_LABELS[label] || label,
  needsScores: 'Exige puntajes del SAT o del ACT: tendrías que hacer la prueba antes de postularte.',
  teachingLanguage: language => {
    const names = language.split(' or ').map(part => LANGUAGES[part] || part).join(' o ');
    return `La mayor parte de la enseñanza de grado aquí es en ${names}; busca programas impartidos en inglés.`;
  },
  netherlandsNote: 'Muchos grados aquí se imparten en inglés, pero no todos: comprueba el tuyo.',
  lowAdmit: rate => `Admite al ${RATE.format(rate)} % de los solicitantes: es de ambición para todo el mundo, sean cuales sean sus puntajes.`,
  breadth: n => `Fuerte en ${n} áreas distintas: es fácil explorar antes de elegir carrera.`,
  majorTop5: label => `Uno de los programas de ${label} más sólidos de nuestra base de datos.`,
  majorTop10: label => `Programa de ${label} muy bien valorado.`,
  majorTop15: label => `Programa de ${label} bien valorado.`,
  majorPopular: named => `${named} es una de sus carreras más populares.`,
  majorMaybeNot: label => `Puede que no ofrezca ${label}: compruébalo antes de postularte.`,
  majorNotSignature: label => `${label} no es uno de sus programas más destacados: consulta el departamento antes de postularte.`,
  basisNote: (basis, living) =>
    basis === 'out-of-state' ? ' (estimación para estudiantes de fuera del estado)'
      : basis === 'international' ? ' (estimación para estudiantes internacionales)'
      : basis === 'abroad' ? ` (matrícula internacional + ~${living} de gastos de vida)`
      : '',
  costNote: (price, basisNote) => `Precio neto est. de ${price}/año${basisNote}.`,
  costFits: (price, basisNote, budget) => `Precio neto est. de ${price}/año${basisNote}: encaja con tu presupuesto de ${budget}.`,
  overBudget: (price, basisNote, over) => `Precio neto est. de ${price}/año${basisNote}: supera tu presupuesto en ${over}.`,
  fullNeedHelps: ' Cubre el 100 % de la necesidad económica demostrada, así que tu precio real podría ser menor.',
  settingMatch: (setting, city) => `${SETTINGS[setting] || setting} en ${city}, como querías.`,
  sizeMatch: (size, n) => `Una universidad ${SIZES[size]} con ${n} estudiantes de grado.`,
  sizeMismatch: (n, size) => `${n} estudiantes de grado: tamaño ${SIZE_MASC[size]}, no el que elegiste.`,
  priorityReason: (priority, meetsFullNeed) => {
    switch (priority) {
      case 'career': return 'Buenas señales profesionales para tu prioridad n.º 1: selectividad, ubicación y programas muy demandados.';
      case 'research': return 'Campus con mucha investigación: encaja bien con tu prioridad n.º 1 de investigar durante el grado.';
      case 'sports': return 'Deporte universitario de primer nivel y ambiente de días de partido, tu prioridad n.º 1.';
      case 'diversity': return 'Una comunidad estudiantil diversa y llena de energía, tu prioridad n.º 1.';
      default: return meetsFullNeed
        ? 'Cubre el 100 % de la necesidad económica demostrada: muy buena relación calidad-precio, tu prioridad n.º 1.'
        : 'Coste bajo para la educación que recibes, tu prioridad n.º 1.';
    }
  },
  outsideRegions: 'Fuera de las regiones que elegiste.',
  regionNoneFound: regions => `No encontramos resultados en ${regions} para tu perfil, así que estos proceden de todas las regiones.`,
  regionOnlyN: (n, regions) => `Solo ${n} ${n === 1 ? 'resultado' : 'resultados'} en ${regions}; el resto de tu lista procede de otras regiones.`,
};
