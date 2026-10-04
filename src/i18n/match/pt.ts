// i18n/match/pt.ts - Português (Brasil): the sentences the matcher writes into each result. See src/data/matchMessages.ts.
import type { MatchMessages, GpaContext, GpaComparison } from '../../data/matchMessages';

const NUMBER = new Intl.NumberFormat('pt-BR');
const num = (n: number) => NUMBER.format(Math.round(n));
const RATE = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });
/** "3.80" → "3,80" */
const dec = (text: string) => text.replace('.', ',');
const money = (n: number) => `US$ ${num(n)}`;

const MAJORS: Record<string, string> = {
  cs: 'ciência da computação',
  engineering: 'engenharia',
  business: 'administração',
  'pre-med': 'medicina e saúde',
  'natural-sciences': 'matemática e ciências naturais',
  'social-sciences': 'ciências sociais',
  humanities: 'humanidades',
  arts: 'artes e design',
};

const SETTINGS: Record<string, string> = {
  urban: 'Campus urbano',
  suburban: 'Campus suburbano',
  'college-town': 'Campus em uma cidade universitária',
  rural: 'Campus rural',
};

const SIZES: Record<string, string> = { small: 'pequena', medium: 'de porte médio', large: 'grande' };
const SIZES_ADJ: Record<string, string> = { small: 'pequeno', medium: 'médio', large: 'grande' };

const REGIONS: Record<string, string> = {
  northeast: 'Nordeste',
  'mid-atlantic': 'Atlântico Médio',
  south: 'Sul',
  midwest: 'Meio-Oeste',
  west: 'Oeste',
  international: 'Internacional',
};

const LANGUAGES: Record<string, string> = {
  German: 'alemão', French: 'francês', Dutch: 'holandês', Italian: 'italiano', Spanish: 'espanhol',
  Japanese: 'japonês', Korean: 'coreano', Mandarin: 'mandarim', Swedish: 'sueco', Danish: 'dinamarquês',
  Norwegian: 'norueguês', Finnish: 'finlandês', Czech: 'tcheco', Hungarian: 'húngaro', Polish: 'polonês',
  Portuguese: 'português', Hebrew: 'hebraico', Arabic: 'árabe',
};

const GPA_PREFIX: Record<GpaContext, string> = {
  blind: 'Não considera o SAT nem o ACT; o seu ',
  noRange: 'Não publica faixas do SAT; o seu ',
  testOptional: 'Análise com testes opcionais: o seu ',
};

const GPA_VERB: Record<GpaComparison, string> = { above: 'está acima da', close: 'está perto da', below: 'está abaixo da' };

const SPECIAL_LABELS: Record<string, string> = {
  "Women's college": 'Faculdade feminina',
  "Men's college": 'Faculdade masculina',
  'Military college': 'Faculdade militar',
  'Maritime academy': 'Academia marítima',
  'Religious requirement': 'Exigência religiosa',
};

const SPECIAL_NOTES: Record<string, (name: string) => string> = {
  "Women's college": name => `${name} é uma faculdade só para mulheres.`,
  "Men's college": name => `${name} é uma faculdade só para homens.`,
  'Military college': name => `${name} é uma faculdade militar: pode exigir treinamento ou serviço militar.`,
  'Maritime academy': name => `${name} é uma academia marítima com regime de disciplina militar.`,
  'Religious requirement': name => `${name} tem exigências religiosas, como uma recomendação eclesiástica.`,
};

export const messages: MatchMessages = {
  money,
  shortMoney: n => (n >= 1000 ? `US$ ${Math.round(n / 1000)} mil` : money(n)),
  num,
  majorLabel: id => MAJORS[id] || id,
  regionLabel: id => REGIONS[id] || id,
  regionJoiner: ' / ',
  satAboveFar: (sat, range) => `O seu SAT de ${sat} está bem acima dos 50% centrais (${range}): as aulas podem parecer menos desafiadoras do que para os colegas.`,
  satAbove: (sat, range) => `O seu SAT de ${sat} está acima dos 50% centrais (${range}).`,
  satUpper: (sat, range) => `O seu SAT de ${sat} está na metade superior dos 50% centrais (${range}).`,
  satLower: (sat, range) => `O seu SAT de ${sat} está dentro dos 50% centrais (${range}), na metade inferior.`,
  satBelow: (sat, range) => `O seu SAT de ${sat} está abaixo dos 50% centrais (${range}): as redações e as atividades vão ter de pesar mais.`,
  gpaNote: (context, comparison, gpa, avg, weighted) =>
    `${GPA_PREFIX[context]}GPA de ${dec(gpa)} ${GPA_VERB[comparison]} ${weighted ? `média não ponderada de cerca de ${dec(avg)}` : `média de ${dec(avg)}`}.`,
  blindNote: 'Não considera o SAT nem o ACT; a admissão se baseia nas suas notas e nas disciplinas cursadas.',
  holisticNote: 'Avalia os candidatos de forma holística; o seu histórico é lido no contexto nacional.',
  specialNote: (englishNote, label, name) => (SPECIAL_NOTES[label] ? SPECIAL_NOTES[label](name) : englishNote),
  specialLabel: label => SPECIAL_LABELS[label] || label,
  needsScores: 'Exige notas do SAT ou do ACT: você precisaria fazer o teste antes de se candidatar.',
  teachingLanguage: language => {
    const names = language.split(' or ').map(part => LANGUAGES[part] || part).join(' ou ');
    return `A maior parte do ensino de graduação aqui é em ${names}; procure programas ministrados em inglês.`;
  },
  netherlandsNote: 'Muitas graduações aqui são ministradas em inglês, mas nem todas: confira a sua.',
  lowAdmit: rate => `Aceita ${RATE.format(rate)}% dos candidatos: ambiciosa para todo mundo, quaisquer que sejam as notas.`,
  breadth: n => `Forte em ${n} áreas diferentes: é fácil explorar antes de escolher o curso.`,
  majorTop5: label => `Um dos programas de ${label} mais fortes da nossa base de dados.`,
  majorTop10: label => `Programa de ${label} muito bem conceituado.`,
  majorTop15: label => `Programa de ${label} bem conceituado.`,
  majorPopular: named => `${named} é um dos cursos mais populares dela.`,
  majorMaybeNot: label => `Pode ser que ela não ofereça ${label}: confira antes de se candidatar.`,
  majorNotSignature: label => `${label} não é um dos programas de destaque dela: consulte o departamento antes de se candidatar.`,
  basisNote: (basis, living) =>
    basis === 'out-of-state' ? ' (estimativa para alunos de fora do estado)'
      : basis === 'international' ? ' (estimativa para estudantes internacionais)'
      : basis === 'abroad' ? ` (mensalidade internacional + cerca de ${living} de custo de vida)`
      : '',
  costNote: (price, basisNote) => `Preço líquido est. de ${price}/ano${basisNote}.`,
  costFits: (price, basisNote, budget) => `Preço líquido est. de ${price}/ano${basisNote}: cabe no seu orçamento de ${budget}.`,
  overBudget: (price, basisNote, over) => `Preço líquido est. de ${price}/ano${basisNote}: ${over} acima do seu orçamento.`,
  fullNeedHelps: ' Ela cobre 100% da necessidade financeira comprovada, então o seu preço real pode ser menor.',
  settingMatch: (setting, city) => `${SETTINGS[setting] || setting} em ${city}, como você queria.`,
  sizeMatch: (size, n) => `Uma faculdade ${SIZES[size]}, com ${n} alunos de graduação.`,
  sizeMismatch: (n, size) => `${n} alunos de graduação: porte ${SIZES_ADJ[size]}, não o que você escolheu.`,
  priorityReason: (priority, meetsFullNeed) => {
    switch (priority) {
      case 'career': return 'Bons sinais de carreira para a sua prioridade nº 1: seletividade, localização e cursos muito procurados.';
      case 'research': return 'Campus com muita pesquisa: combina bem com a sua prioridade nº 1, a pesquisa na graduação.';
      case 'sports': return 'Esporte universitário de peso e clima de dia de jogo, a sua prioridade nº 1.';
      case 'diversity': return 'Comunidade estudantil diversa e cheia de energia, a sua prioridade nº 1.';
      default: return meetsFullNeed
        ? 'Cobre 100% da necessidade financeira comprovada: ótimo custo-benefício, a sua prioridade nº 1.'
        : 'Custo baixo pela formação que você recebe, a sua prioridade nº 1.';
    }
  },
  outsideRegions: 'Fora das regiões que você escolheu.',
  regionNoneFound: regions => `Não encontramos resultados em ${regions} para o seu perfil, então estes vêm de todas as regiões.`,
  regionOnlyN: (n, regions) => `Apenas ${n} ${n === 1 ? 'resultado' : 'resultados'} em ${regions}; o resto da sua lista vem de outras regiões.`,
};
