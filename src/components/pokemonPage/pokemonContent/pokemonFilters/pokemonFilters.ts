import { state } from '../../../../state';
import type { Category } from '../../../../types';
import { updateUrl } from '../../../../utils/pagination/updateUrl';
import { rebuildFooter } from '../../pokemonFooter/pokemonFooter';
import { renderPokemon } from '../pokemonArrayDiv/pokemonArrayDiv';
import './pokemonFilters.css';
import { onChange } from './pokemonFiltersListener';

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
  const { filters } = state;

  const activeTypes = filters.filterTypes ?? [];

  div.classList.add('pokemon_filters');

  div.innerHTML = `
    <div class="pokemon_filters__range_block">
      <label for="filter-name">Name:</label>
      <div>
        <input id="filter-name" type="search" name="name" value="${filters.name ?? ''}">
      </div>
    </div>

    <div class="pokemon_filters__range_block">
      <label for="filter-min-hp">HP:</label>
      <div>
        <input id="filter-min-hp" type="number" min="0" name="hp-min" value="${filters.hp?.min ?? ''}" placeholder="min">
        <input type="number" min="0" name="hp-max" value="1000" placeholder="∞">
      </div>
    </div>

    <div class="pokemon_filters__range_block">
      <label for="filter-min-attack">Attack:</label>
      <div>
        <input id="filter-min-attack" type="number" min="0" name="attack-min" value="${filters.attack?.min ?? ''}" placeholder="min">
        <input type="number" min="0" name="attack-max" value="${filters.attack?.max ?? ''}" placeholder="∞">
      </div>
    </div>

    <div class="pokemon_filters__range_block">
      <label for="filter-min-defense">Defense:</label>
      <div>
        <input id="filter-min-defense" type="number" min="0" name="defense-min" value="${filters.defense?.min ?? ''}" placeholder="min">
        <input type="number" min="0" name="defense-max" value="${filters.defense?.max ?? ''}" placeholder="∞">
      </div>
    </div>

    <div class="pokemon_filters__range_block">
      <label for="filter-min-special-attack">Special Attack:</label>
      <div>
        <input id="filter-min-special-attack" type="number" min="0" name="specialAttack-min" value="${filters.specAttack?.min ?? ''}" placeholder="min">
        <input type="number" min="0" name="specialAttack-max" value="${filters.specAttack?.max ?? ''}" placeholder="∞">
      </div>
    </div>

    <div class="pokemon_filters__range_block">
      <label for="filter-min-special-defense">Special Defense:</label>
      <div>
        <input id="filter-min-special-defense" type="number" min="0" name="specialDefense-min" value="${filters.specDefense?.min ?? ''}" placeholder="min">
        <input type="number" min="0" name="specialDefense-max" value="${filters.specDefense?.max ?? ''}" placeholder="∞">
      </div>
    </div>

    <div class="pokemon_filters__range_block">
      <label for="filter-min-speed">Speed:</label>
      <div>
        <input id="filter-min-speed" type="number" min="0" name="speed-min" value="${filters.speed?.min ?? ''}" placeholder="min">
        <input type="number" min="0" name="speed-max" value="${filters.speed?.max ?? ''}" placeholder="∞">
      </div>
    </div>

    <div class="pokemon_filters__types_block">
      ${types
        .map((t) => {
          const active = activeTypes.includes(t);
          return `<button
            type="button"
            class="pokemon_array__type pokemon_array__type--${t}${active ? ' is-active' : ''}"
            data-type="${t}"
          >${t}</button>`;
        })
        .join('')}
    </div>
  `;
  div.addEventListener('input', (e) => {
    const target = e.target;
    if (!(target instanceof HTMLInputElement)) return;
    const value = target.value.trim();
    const name = target.name;

    target.value = String(+target.value);

    if (name.includes('min') && value === '') {
      target.value = '0';
    }
    if (name.includes('max') && value === '') {
      target.value = '1000';
    }
    updateUrl(1);
    onChange(name, target.value);
    renderPokemon();
    rebuildFooter();
  });
  return div;
};
