import { state } from '../../../../state';
import type { Category } from '../../../../types';

export function onChange(filterName: string, value: string) {
  if (filterName === 'name') {
    state.filters.name = value;
    return;
  }

  const [key, pos] = filterName.split('-') as [string, 'min' | 'max'];

  if (pos !== 'min' && pos !== 'max') return;

  const n = value.trim() === '' ? 0 : Number(value);
  if (pos === 'max' && n === 0) {
    console.log(n);
  }
  const f = state.filters;

  switch (key) {
    case 'hp':
      if (pos === 'min' && n > f.hp.max) return;
      if (pos === 'max' && n < f.hp.min) return;

      f.hp[pos] = n;
      break;
    case 'attack':
      if (pos === 'min' && n > f.attack.max) return;
      if (pos === 'max' && n < f.attack.min) return;
      f.attack[pos] = n;
      break;
    case 'defense':
      if (pos === 'min' && n > f.defense.max) return;
      if (pos === 'max' && n < f.defense.min) return;
      f.defense[pos] = n;
      break;
    case 'specialAttack':
      if (pos === 'min' && n > f.specAttack.max) return;
      if (pos === 'max' && n < f.specAttack.min) return;
      f.specAttack[pos] = n;
      break;
    case 'specialDefense':
      if (pos === 'min' && n > f.specDefense.max) return;
      if (pos === 'max' && n < f.specDefense.min) return;
      f.specDefense[pos] = n;
      break;
    case 'speed':
      if (pos === 'min' && n > f.speed.max) return;
      if (pos === 'max' && n < f.speed.min) return;
      f.speed[pos] = n;
      break;
  }
}

export function onClick(type: Category) {
  let filterTypes = state.filters.filterTypes;
  if (filterTypes.includes(type)) {
    filterTypes = filterTypes.filter((x) => x !== type);
  } else {
    filterTypes.push(type);
  }
  state.filters.filterTypes = filterTypes;
  console.log(state.filters.filterTypes);
}
