import './pokemonArrayDiv.css';
import pokemonArray from '../../../../data/pokemon.json';
import { getLimit } from '../../pokemonFooter/limitInput';
import { getPage } from '../../pokemonFooter/getPage';
import type { Pokemon } from '../../../../types';
import { filterPokemon } from '../../../../utils/filterPokemon';
import { state } from '../../../../state';
import { rebuildFooter } from '../../pokemonFooter/pokemonFooter';

export const pokemonArrayDiv = (): HTMLDivElement => {
  const div = document.createElement('div');
  div.setAttribute('id', 'pokemonArray');
  div.classList.add('pokemon_array');
  return div;
};

export const getPokemonArrayDiv = (): HTMLDivElement => {
  const selector = '#pokemonArray';
  const div = document.querySelector(selector);
  if (!div) {
    throw new Error(`Node is not found: ${selector}`);
  }
  if (!(div instanceof HTMLDivElement)) {
    throw new Error('Node is not div elemen');
  }
  return div;
};

export const renderPokemon = (): void => {
  const limit = getLimit();

  const page = getPage();

  const start = (page - 1) * limit;
  const end = start + limit;
  const array = filterPokemon(pokemonArray, state.filters).slice(start, end);

  const div = getPokemonArrayDiv();
  div.replaceChildren();

  for (let i = 0; i < array.length; i += 1) {
    const currentPokemon: Pokemon = array[i];
    const mainType = currentPokemon.types[0] ?? 'normal';
    const secondType = currentPokemon.types[1];

    const pokemonElement = document.createElement('div');
    pokemonElement.classList.add('pokemon_array__element', `pokemon_array__element--${mainType}`);
    if (secondType) {
      pokemonElement.classList.add(`pokemon_array__element--secondary-${secondType}`);
    }

    pokemonElement.innerHTML = `
    <div class="pokemon_array__id">${currentPokemon.id}</div>
    <div class="pokemon_array__name">${currentPokemon.name}</div>
    <div class="pokemon_array__image_block">
      <img src="${currentPokemon.image}" alt="no image">
    </div>
    <div class="pokemon_array__size">${currentPokemon.weight} × ${currentPokemon.height}</div>
    <div class="pokemon_array__types">
      ${currentPokemon.types
        .map((t) => `<div class="pokemon_array__type pokemon_array__type--${t}">${t}</div>`)
        .join('')}
    </div>
  `;

    div.appendChild(pokemonElement);
  }

  rebuildFooter();
};
