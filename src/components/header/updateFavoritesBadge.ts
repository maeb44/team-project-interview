import { state } from '../../state';

export const updateFavoritesBadge = (): void => {
  const badge = document.querySelector<HTMLElement>('.header__badge');
  if (badge) badge.textContent = String(state.favorites.length);
};
