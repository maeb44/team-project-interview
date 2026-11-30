import { getPaginationLastPage } from '../../../utils/pagination/getPaginationLastPage';
import { getLimit } from './limitInput';
import { getPage } from './getPage';
import pokemonArray from '../../../data/pokemon.json';
import { state } from '../../../state';
import { filterPokemon } from '../../../utils/filterPokemon';
import { updateUrl } from '../../../utils/pagination/updateUrl';
import { renderPokemon } from '../pokemonContent/pokemonArrayDiv/pokemonArrayDiv';
import { rebuildFooter } from './pokemonFooter';

export const nextButton = (): HTMLSpanElement => {
  const spanId = 'pagination_next_button';
  const span = document.createElement('span');
  span.setAttribute('id', spanId);
  return span;
};

export const reRenderNextButton = (): void => {
  const page = getPage();
  const limit = getLimit();
  const array = filterPokemon(pokemonArray, state.filters);
  const lastPage = getPaginationLastPage(limit, array.length);

  const selector = '#pagination_next_button';
  const span = document.querySelector(selector);
  if (!span) {
    return;
  }

  const button = document.createElement('button');
  button.classList.add('pokemon_footer__next_button');
  button.textContent = 'Next';

  if (page >= lastPage) {
    button.setAttribute('disabled', 'true');
    button.style.cursor = 'not-allowed';
  } else {
    button.style.cursor = 'pointer';
    const nextPage = page + 1;

    button.addEventListener('click', () => {
      updateUrl(nextPage, limit);
      renderPokemon();
      rebuildFooter();
    });
  }

  span.replaceChildren();
  span.appendChild(button);
};
