import { getPage } from './getPage';
import { getLimit } from './limitInput';
import { state } from '../../../state';
import pokemonArray from './../../../data/pokemon.json';
import { filterPokemon } from '../../../utils/filterPokemon';
import { getPaginationLastPage } from '../../../utils/pagination/getPaginationLastPage';

export const pokemonFooterStatus = (): HTMLDivElement => {
  const div = document.createElement('div');
  div.id = 'footerStatus';
  div.classList.add('pokemon_footer__status');
  return div;
};

export const reRenderFooterStatus = (): void => {
  const selector = '#footerStatus';
  const div = document.querySelector(selector);
  if (!div) {
    return;
  }

  const limit = getLimit();
  const filtredArray = filterPokemon(pokemonArray, state.filters);
  const itemsCount = filtredArray.length;
  const lastPage = getPaginationLastPage(limit, itemsCount);
  const page = getPage();

  const start = (page - 1) * limit;
  const end = start + limit;
  const array = filtredArray.slice(start, end);

  div.innerHTML = `
    <ul>
      <li>Page <span class="pokemon_footer__page_status">${page}</span> of <span class="pokemon_footer__max_page_status">${lastPage}</span></li>
      <li>Limit <span class="pokemon_footer__limit_status">${limit}</span></li>
      <li>Showing on page <span class="pokemon_footer__pokemon_count_status">${array.length}</span>/<span class="pokemon_footer__max_pokemon_count_status">${filtredArray.length}</span> pokemon</li>
      <li><span class="pokemon_footer__max_pokemon_count_exists_status">${pokemonArray.length}</span> pokemon exists</li>
    </ul>
  `;
};
