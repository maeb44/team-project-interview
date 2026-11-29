import './pokemonFooter.css';
import { limitInput } from './limitInput';
import { prevButton, reRenderPrevButton } from './prevButton';
import { nextButton, reRenderNextButton } from './nextButton';
import { pokemonFooterStatus, reRenderFooterStatus } from './pokemonFooterStatus';

export const pokemonFooter = (): HTMLDivElement => {
  const div = document.createElement('div');
  div.classList.add('pokemon_footer');
  div.appendChild(prevButton());
  div.appendChild(nextButton());
  div.appendChild(limitInput());
  div.appendChild(pokemonFooterStatus());
  return div;
};

export function rebuildFooter(): void {
  reRenderPrevButton();
  reRenderNextButton();
  reRenderFooterStatus();
}
