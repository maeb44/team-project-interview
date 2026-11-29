import type { State } from './types';

export const state: State = {
  favorites: [],
  category: [],
  filters: {
    name: '',
    filterTypes: [],
    hp: { min: 0, max: Infinity },
    attack: { min: 0, max: Infinity },
    defense: { min: 0, max: Infinity },
    specAttack: { min: 0, max: Infinity },
    specDefense: { min: 0, max: Infinity },
    speed: { min: 0, max: Infinity },
  },
};
