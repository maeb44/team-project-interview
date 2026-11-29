import type { State } from './types';

export const state: State = {
  favorites: [],
  category: [],
  filters: {
    name: '',
    filterTypes: [],
    hp: { min: 0, max: 1000 },
    attack: { min: 0, max: 1000 },
    defense: { min: 0, max: 1000 },
    specAttack: { min: 0, max: 1000 },
    specDefense: { min: 0, max: 1000 },
    speed: { min: 0, max: 1000 },
  },
};
