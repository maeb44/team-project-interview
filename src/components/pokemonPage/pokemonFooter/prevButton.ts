import { updateUrl } from '../../../utils/pagination/updateUrl';
import { renderPokemon } from '../pokemonContent/pokemonArrayDiv/pokemonArrayDiv';
import { getLimit } from './limitInput';
import { getPage } from './getPage';
import { rebuildFooter } from './pokemonFooter';

export const prevButton = (): HTMLSpanElement => {
  const spanId = 'pagination_prev_button';
  const span = document.createElement('span');
  span.setAttribute('id', spanId);
  return span;
};

export const reRenderPrevButton = (): void => {
  const page = getPage();
  const limit = getLimit();

  const selector = '#pagination_prev_button';
  const span = document.querySelector(selector);
  if (!span) {
    return;
  }

  const button = document.createElement('button');
  button.classList.add('pokemon_footer__prev_button');
  button.textContent = 'Prev';

  if (page <= 1) {
    button.setAttribute('disabled', 'true');
    button.style.cursor = 'not-allowed';
  } else {
    button.style.cursor = 'pointer';

    const prevPage = page - 1;

    button.addEventListener('click', () => {
      updateUrl(prevPage, limit);
      renderPokemon();
      rebuildFooter();
    });
  }

  span.replaceChildren();
  span.appendChild(button);
};
