// Mock data for the volleyball league classification page

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo: string;
}

export interface Standing {
  position: number;
  team: Team;
  pts: number;
  j: number;
  v: number;
  d: number;
  sg: number;
  sp: number;
  ss: number;
}

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  homeScore: number | null;
  awayScore: number | null;
  date: string;
  time: string;
  location: string;
  played: boolean;
}

export interface Round {
  number: number;
  matches: Match[];
}

export interface Category {
  id: string;
  name: string;
  gender: 'feminino' | 'masculino';
}

// Categories
export const categories: Category[] = [
  // Feminino
  { id: 'iniciantes-fem', name: 'Iniciantes', gender: 'feminino' },
  { id: 'pre-mirim-fem', name: 'Pré-mirim', gender: 'feminino' },
  { id: 'mirim-fem', name: 'Mirim', gender: 'feminino' },
  { id: 'infantil-fem', name: 'Infantil', gender: 'feminino' },
  { id: 'infanto-fem', name: 'Infanto', gender: 'feminino' },
  { id: 'juvenil-fem', name: 'Juvenil', gender: 'feminino' },
  { id: 'adulto-fem', name: 'Adulto', gender: 'feminino' },
  { id: 'minobol-a-fem', name: 'Minobol A', gender: 'feminino' },
  { id: 'minobol-b-fem', name: 'Minobol B', gender: 'feminino' },
  { id: 'minobol-c-fem', name: 'Minobol C', gender: 'feminino' },
  { id: 'minobol-d-fem', name: 'Minobol D', gender: 'feminino' },
  { id: 'minobol-e-fem', name: 'Minobol E', gender: 'feminino' },
  // Masculino
  { id: 'iniciantes-masc', name: 'Iniciantes', gender: 'masculino' },
  { id: 'pre-mirim-masc', name: 'Pré-mirim', gender: 'masculino' },
  { id: 'mirim-masc', name: 'Mirim', gender: 'masculino' },
  { id: 'infantil-masc', name: 'Infantil', gender: 'masculino' },
  { id: 'infanto-masc', name: 'Infanto', gender: 'masculino' },
  { id: 'juvenil-masc', name: 'Juvenil', gender: 'masculino' },
  { id: 'adulto-masc', name: 'Adulto', gender: 'masculino' },
  { id: 'minobol-a-masc', name: 'Minobol A', gender: 'masculino' },
  { id: 'minobol-b-masc', name: 'Minobol B', gender: 'masculino' },
  { id: 'minobol-c-masc', name: 'Minobol C', gender: 'masculino' },
  { id: 'minobol-d-masc', name: 'Minobol D', gender: 'masculino' },
  { id: 'minobol-e-masc', name: 'Minobol E', gender: 'masculino' },
];

// Sample teams
const teams: Team[] = [
  { id: '1', name: 'Renasce Sorocaba', shortName: 'REN', logo: '🏐' },
  { id: '2', name: 'Itapetininga', shortName: 'ITA', logo: '🏐' },
  { id: '3', name: 'Cajamar', shortName: 'CAJ', logo: '🏐' },
  { id: '4', name: 'Osasco São Cristóvão', shortName: 'OSC', logo: '🏐' },
  { id: '5', name: 'SESI Vôlei Bauru', shortName: 'SES', logo: '🏐' },
  { id: '6', name: 'Fluminense F.C.', shortName: 'FLU', logo: '🏐' },
  { id: '7', name: 'Batavo Mackenzie', shortName: 'BAT', logo: '🏐' },
  { id: '8', name: 'Brasília Vôlei', shortName: 'BRA', logo: '🏐' },
  { id: '9', name: 'Tijuca Vôlei', shortName: 'TIJ', logo: '🏐' },
  { id: '10', name: 'Sancor Vôlei', shortName: 'SAN', logo: '🏐' },
  { id: '11', name: 'Dentil Praia', shortName: 'DEN', logo: '🏐' },
  { id: '12', name: 'Gerdau Minas', shortName: 'GER', logo: '🏐' },
  { id: '13', name: 'Vôlei Renata', shortName: 'VRE', logo: '🏐' },
  { id: '14', name: 'Suzano Vôlei', shortName: 'SUZ', logo: '🏐' },
  { id: '15', name: 'JF Vôlei', shortName: 'JFV', logo: '🏐' },
  { id: '16', name: 'Itambé Minas', shortName: 'ITM', logo: '🏐' },
];

// Generate standings for a category
function generateStandings(seed: number): Standing[] {
  const shuffled = [...teams].sort(() => Math.random() - 0.5 + seed * 0.001);
  return shuffled.map((team, index) => {
    const jogos = 30;
    const vitorias = Math.max(0, 21 - index - Math.floor(Math.random() * 3));
    const derrotas = jogos - vitorias;
    const setsGanhos = vitorias * 3 - Math.floor(Math.random() * vitorias);
    const setsPerdidos = derrotas * 2 + Math.floor(Math.random() * derrotas);
    return {
      position: index + 1,
      team,
      pts: 63 - index * 2 - Math.floor(Math.random() * 3),
      j: jogos,
      v: vitorias,
      d: derrotas,
      sg: setsGanhos,
      sp: setsPerdidos,
      ss: setsGanhos - setsPerdidos,
    };
  }).sort((a, b) => b.pts - a.pts).map((s, i) => ({ ...s, position: i + 1 }));
}

// Generate rounds for a category
function generateRounds(seed: number): Round[] {
  const rounds: Round[] = [];
  const categoryTeams = [...teams].sort(() => Math.random() - 0.5 + seed * 0.001);
  
  for (let r = 1; r <= 30; r++) {
    const matches: Match[] = [];
    for (let m = 0; m < 4; m++) {
      const homeIdx = (r + m) % categoryTeams.length;
      const awayIdx = (r + m + 8) % categoryTeams.length;
      const played = r <= 28;
      matches.push({
        id: `match-${seed}-${r}-${m}`,
        homeTeam: categoryTeams[homeIdx],
        awayTeam: categoryTeams[awayIdx],
        homeScore: played ? Math.floor(Math.random() * 2) + 2 : null,
        awayScore: played ? Math.floor(Math.random() * 3) : null,
        date: `${(r % 28) + 1}/12/2025`,
        time: `${14 + m * 2}:00`,
        location: m % 2 === 0 ? 'CAT SESI 123' : 'CERMAG - Votorantim',
        played,
      });
    }
    rounds.push({ number: r, matches });
  }
  return rounds;
}

// Data store by category
const standingsData: Record<string, Standing[]> = {};
const roundsData: Record<string, Round[]> = {};

// Initialize data for all categories
categories.forEach((cat, index) => {
  standingsData[cat.id] = generateStandings(index);
  roundsData[cat.id] = generateRounds(index);
});

export function getStandings(categoryId: string): Standing[] {
  return standingsData[categoryId] || standingsData['infantil-fem'];
}

export function getRounds(categoryId: string): Round[] {
  return roundsData[categoryId] || roundsData['infantil-fem'];
}

export function getCategoriesByGender(gender: 'feminino' | 'masculino'): Category[] {
  return categories.filter(c => c.gender === gender);
}
