import { createHeader } from './header/header';
import { renderPokemon } from './pokemonPage/pokemonContent/pokemonArrayDiv/pokemonArrayDiv';
import { rebuildFooter } from './pokemonPage/pokemonFooter/pokemonFooter';
import { pokemonPage } from './pokemonPage/pokemonPage';
import { createAboutPage } from './about/createAboutPage';

export const app = (): void => {
  const selector = '#app';
  const div = document.querySelector(selector);
  if (!div) {
    console.info(`Node is not found: ${selector}`);
    return;
  }
  const header = createHeader();

  div.replaceChildren();
  div.appendChild(header);
  div.appendChild(pokemonPage());
  renderPokemon();
  rebuildFooter();

  header.querySelector('.header__nav')?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-route]');
    if (!btn) return;
    const route = btn.dataset.route;
    if (!route) return;
    div.lastElementChild?.remove();
    if (route === 'all') {
      div.appendChild(pokemonPage());
      renderPokemon();
    }
    if (route === 'about') {
      div.appendChild(createAboutPage());
    }
    if (route === 'favorites') {
      div.appendChild(pokemonPage());
      renderPokemon();
    }
  });
};
