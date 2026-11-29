import './header.css';
import { state } from '../../state';

export const createHeader = (): HTMLElement => {
  const header = document.createElement('header');
  header.classList.add('header');

  const favoritesCount = state.favorites.length;

  header.innerHTML = `
    <div class="header__logo">
      <span class="header__logo-icon">⚡</span>
      Pokédex
    </div>
    <nav class="header__nav">
      <button type="button" class="header__link" data-route="about">About</button>
      <button type="button" class="header__link is-active" data-route="all">Pokemon</button>
      <button type="button" class="header__link" data-route="favorites">
        Favorites
        <span class="header__badge">${favoritesCount}</span>
      </button>
    </nav>
  `;

  header.querySelector('.header__nav')?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-route]');
    if (!btn) return;

    header.querySelectorAll('.header__link').forEach((el) => {
      el.classList.toggle('is-active', el === btn);
    });
  });

  return header;
};
