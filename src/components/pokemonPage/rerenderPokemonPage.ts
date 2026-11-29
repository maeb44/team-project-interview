import { updateUrl } from '../../utils/pagination/updateUrl';
import { renderPokemon } from './pokemonContent/pokemonArrayDiv/pokemonArrayDiv';
import { rebuildFooter } from './pokemonFooter/pokemonFooter';

export function rerenderPokemonPage() {
  updateUrl(1);
  renderPokemon();
  rebuildFooter();
}
