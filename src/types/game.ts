export type Genre = 'Fantasy' | 'Sci-Fi' | 'Mystery' | 'Horror';

export interface Stats {
  int: number; // Intelligence
  str: number; // Strength
  cha: number; // Charm
  dex: number; // Dexterity
}

export interface Character {
  name: string;
  stats: Stats;
}

export type GameStep = 'genre' | 'name' | 'stats' | 'game';

