import './pokemonFooter.css';
import pokemonArray from './../../../data/pokemon.json';
import { getLimit, limitInput } from './limitInput';
import { getPage, pageInput } from './pageInput';
import { getPaginationLastPage } from '../../../utils/pagination/getPaginationLastPage';
import { filterPokemon } from '../../../utils/filterPokemon';
import { state } from '../../../state';

export const pokemonFooter = (): HTMLDivElement => {
  const div = document.createElement('div');
  div.classList.add('pokemon_footer');
  div.appendChild(limitInput());
  div.appendChild(pageInput());
  div.appendChild(pokemonFooterStatus());
  return div;
};

const pokemonFooterStatus = (): HTMLDivElement => {
  const limit = getLimit();
  const itemsCount = filterPokemon(pokemonArray, state.filters).length;
  const lastPage = getPaginationLastPage(limit, itemsCount);
  const page = getPage();

  const div = document.createElement('div');
  div.id = 'footerStatus';
  div.textContent = `${page}/${lastPage}`;
  return div;
};

export function rebuildFooter() {
  const footerStatus = document.getElementById('footerStatus');
  const pageInput = document.querySelector<HTMLInputElement>('#page');
  if (!footerStatus || !pageInput) return;
  pageInput.value = '1';
  const limit = getLimit();
  const itemsCount = filterPokemon(pokemonArray, state.filters).length;
  const lastPage = getPaginationLastPage(limit, itemsCount);
  const page = getPage();
  footerStatus.textContent = `${page}/${lastPage}`;
}
