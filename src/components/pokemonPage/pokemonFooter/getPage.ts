import { getPaginationLastPage } from '../../../utils/pagination/getPaginationLastPage';
import { getLimit } from './limitInput';
import pokemonArray from '../../../data/pokemon.json';
import { filterPokemon } from '../../../utils/filterPokemon';
import { state } from '../../../state';

export const getPage = (): number => {
  const params = new URLSearchParams(window.location.search);
  const page = Number(params.get('page')) || 1;

  const limit = getLimit();
  const itemsCount: number = filterPokemon(pokemonArray, state.filters).length;
  const lastPage = getPaginationLastPage(limit, itemsCount);

  if (page <= 0 || page > lastPage) {
    return 1;
  }

  return page;
};
