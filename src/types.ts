export type State = {
  favorites: FavoritePokemon[];
  category: Category[];
  filters: Filters;
};

export type Pokemon = {
  id: number;
  name: string;
  image: string;
  weight: number;
  height: number;
  base_experience: number | null;
  types: string[];
  stats: {
    HP: number;
    Attack: number;
    Defense: number;
    'Special Attack': number;
    'Special Defense': number;
    Speed: number;
  };
};

export type Filters = {
  name: string;
  filterTypes: Category[];
  hp: minMax;
  attack: minMax;
  defense: minMax;
  specAttack: minMax;
  specDefense: minMax;
  speed: minMax;
};
export type minMax = {
  min: number;
  max: number;
};

type FavoritePokemon = {
  id: number;
  date: string;
};

export const CATEGORIES = [
  'grass',
  'poison',
  'fire',
  'flying',
  'water',
  'bug',
  'normal',
  'electric',
  'ground',
  'fairy',
  'fighting',
  'psychic',
  'rock',
  'steel',
  'ice',
  'ghost',
  'dragon',
  'dark',
] as const;

export type Category = (typeof CATEGORIES)[number];

export const isCategory = (v: unknown): v is Category =>
  typeof v === 'string' && (CATEGORIES as readonly string[]).includes(v);
