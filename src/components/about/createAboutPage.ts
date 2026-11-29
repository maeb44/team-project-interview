import './about.css';

type Member = {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  github?: string;
};

const MEMBERS: Member[] = [
  {
    name: 'pavel Halanin',
    role: 'Frontend Developer',
    bio: 'Сбор данных из PokeApi, рендер страницы Покемон, пагинация, фильтрация, тесты',
    avatar: '👨‍💻',
    github: 'https://github.com/pavelhalanin',
  },
  {
    name: 'maeb44',
    role: 'Frontend Developer',
    bio: 'Добавление стилизации, фильтрация, создание страницы about Us',
    avatar: '👨‍💻',
    github: 'https://github.com/maeb44',
  },
];

const createProductCard = (): HTMLElement => {
  const card = document.createElement('article');
  card.classList.add('about__card', 'about__card--product');

  card.innerHTML = `
    <div class="about__card-icon">⚡</div>
    <h2 class="about__card-title">Pokédex</h2>
    <p class="about__card-text">
      Веб-приложение для просмотра покемонов: поиск, фильтрация по типам и статам,
      избранное. Данные — из открытого <a href="https://pokeapi.co/" target="_blank" rel="noopener">PokeAPI</a>.
    </p>
    <ul class="about__card-list">
      <li>Поиск по имени</li>
      <li>Фильтр по типу и диапазонам статов</li>
      <li>Избранное с сохранением</li>
    </ul>
  `;

  return card;
};

const createMemberCard = (member: Member): HTMLElement => {
  const card = document.createElement('article');
  card.classList.add('about__card', 'about__card--member');

  card.innerHTML = `
    <div class="about__avatar">${member.avatar}</div>
    <h3 class="about__card-title">${member.name}</h3>
    <p class="about__role">${member.role}</p>
    <p class="about__card-text">${member.bio}</p>
    ${
      member.github
        ? `<a class="about__link" href="${member.github}" target="_blank" rel="noopener">GitHub →</a>`
        : ''
    }
  `;

  return card;
};

export const createAboutPage = (): HTMLElement => {
  const page = document.createElement('section');
  page.classList.add('about');

  const productCard = createProductCard();
  const memberCards = MEMBERS.map(createMemberCard);

  page.innerHTML = `
    <header class="about__header">
      <h1 class="about__title">About Us</h1>
      <p class="about__subtitle">Небольшой проект о покемонах — и людях, которые его сделали.</p>
    </header>
  `;

  const productSection = document.createElement('div');
  productSection.classList.add('about__section');
  productSection.innerHTML = `<h2 class="about__section-title">Продукт</h2>`;
  productSection.appendChild(productCard);

  const teamSection = document.createElement('div');
  teamSection.classList.add('about__section');
  teamSection.innerHTML = `<h2 class="about__section-title">Команда</h2>`;
  const teamGrid = document.createElement('div');
  teamGrid.classList.add('about__grid');
  memberCards.forEach((c) => teamGrid.appendChild(c));
  teamSection.appendChild(teamGrid);

  page.append(productSection, teamSection);

  return page;
};
