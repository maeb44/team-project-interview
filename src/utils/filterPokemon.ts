import type { Pokemon, Filters, minMax } from '../types';

export function filterPokemon(pokemon: Pokemon[], filters: Filters) {
  const { filterTypes, name, hp, attack, defense, specAttack, specDefense, speed } = filters;

  const search = name?.trim().toLowerCase() ?? '';

  return pokemon.filter((p) => {
    if (search && !p.name.toLowerCase().includes(search)) return false;

    if (filterTypes.length && !filterTypes.some((t) => p.types.includes(t))) return false;

    if (!inRange(p.stats.HP, hp)) return false;
    if (!inRange(p.stats.Attack, attack)) return false;
    if (!inRange(p.stats.Defense, defense)) return false;
    if (!inRange(p.stats['Special Attack'], specAttack)) return false;
    if (!inRange(p.stats['Special Defense'], specDefense)) return false;
    if (!inRange(p.stats.Speed, speed)) return false;

    return true;
  });
}

const inRange = (value: number, range: minMax): boolean => {
  return (range.min == null || value >= range.min) && (range.max == null || value <= range.max);
};
