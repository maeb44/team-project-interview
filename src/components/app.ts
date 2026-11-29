import { renderPokemon } from './pokemonPage/pokemonContent/pokemonArrayDiv/pokemonArrayDiv';
import { rebuildFooter } from './pokemonPage/pokemonFooter/pokemonFooter';
import { pokemonPage } from './pokemonPage/pokemonPage';

export const app = (): void => {
  const selector = '#app';
  const div = document.querySelector(selector);
  if (!div) {
    console.info(`Node is not found: ${selector}`);
    return;
  }

  div.replaceChildren();
  div.appendChild(pokemonPage());

  renderPokemon();
  rebuildFooter();
};
