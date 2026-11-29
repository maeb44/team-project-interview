import { state } from '../../../../state';
import type { Category } from '../../../../types';
import './pokemonFilters.css';

const types: Category[] = [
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
];

export const pokemonFilters = (): HTMLDivElement => {
  const div = document.createElement('div');
  const filters = state.filters;
  div.classList.add('pokemon_filters');

  div.innerHTML = `
  <div class="pokemon_filters__range_block">
    <label>Name:</label>
    <div>
      <input type="search" name="name" style="width: 100%;" value="${filters.name ?? ''}">
    </div>
  </div>
  <div class="pokemon_filters__range_block">
    <label>HP:</label>
    <div>
      <input type="number" min="0" name="min_hp" value="${filters.hp.min ?? 0}">
      <input type="number" min="0" name="max_hp" value="${filters.hp.max ?? ''}">
    </div>
  </div>
  <div class="pokemon_filters__range_block">
    <label>Attack:</label>
    <div>
      <input type="number" min="0" name="min_attack" value="${filters.attack.min ?? 0}">
      <input type="number" min="0" name="max_attack" value="${filters.attack.max ?? ''}">
    </div>
  </div>
  <div class="pokemon_filters__range_block">
    <label>Defense:</label>
    <div>
      <input type="number" min="0" name="min_defense" value="${filters.defense.min ?? 0}">
      <input type="number" min="0" name="max_defense" value="${filters.defense.max ?? ''}">
    </div>
  </div>
  <div class="pokemon_filters__range_block">
    <label>Special Attack:</label>
    <div>
      <input type="number" min="0" name="min_specialAttack" value="${filters.specAttack.min ?? 0}">
      <input type="number" min="0" name="max_specialAttack" value="${filters.specAttack.max ?? ''}">
    </div>
  </div>
  <div class="pokemon_filters__range_block">
    <label>Special Defense:</label>
    <div>
      <input type="number" min="0" name="min_specialDefense" value="${filters.specDefense.min ?? 0}">
      <input type="number" min="0" name="max_specialDefense" value="${filters.specDefense.max ?? ''}">
    </div>
  </div>
  <div class="pokemon_filters__range_block">
    <label>Speed:</label>
    <div>
      <input type="number" min="0" name="min_speed" value="${filters.speed.min ?? 0}">
      <input type="number" min="0" name="max_speed" value="${filters.speed.max ?? ''}">
    </div>
  </div>
	<div class="pokemon_filters__types_block">
		${types
      .map((t) => {
        const active = filters.filterTypes.includes(t);
        return `<button
					type="button"
					class="pokemon_array__type pokemon_array__type--${t}${active ? ' is-active' : ''}"
					data-type="${t}"
				>${t}</button>`;
      })
      .join('')}
	</div>
`;
  return div;
};
