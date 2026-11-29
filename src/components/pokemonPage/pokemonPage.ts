import './pokemonPage.css';
import { pokemonFooter } from './pokemonFooter/pokemonFooter';
import { pokemonContent } from './pokemonContent/pokemonContent';

export const pokemonPage = (): HTMLDivElement => {
  const div = document.createElement('div');
  div.classList.add('pokemon_page');
  div.appendChild(pokemonContent());
  div.appendChild(pokemonFooter());
  return div;
};
