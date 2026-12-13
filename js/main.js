// ===== MAIN SCRIPT =====

// ===== ДАННЫЕ КВЕСТОВ =====
const quests = [
  {
    name: 'Стоматология "Новая жизнь"',
    tags: ['интересные загадки', 'страшный'],
    genre: 'хоррор',
    age: '12+',
    loc: 'м. Профсоюзная',
    time: '60 мин',
    players: '2–8',
    difficulty: 'Средний',
    fear: 'Средний',
    desc: `Вы приходите в клинику на обычное обследование. Привычная стерильность, ровный свет, успокаивающий голос администратора. Но что-то не так. В воздухе витает напряжение, двери заперты, а персонал будто избегает встречаться с вами взглядом. Постепенно становится ясно: пациенты сюда заходят, но не все выходят обратно. 
Незнакомые звуки, странные записи, запертые двери… Выясняется, что пациенты здесь не просто лечатся, а исчезают без следа. Что за эксперименты скрыты от чужих глаз? Почему персонал избегает вопросов? И самое главное – почему двери больше не открываются? 
Каждый шаг вперед приближает вас к разгадке, но времени остается все меньше. Сможете ли вы выбраться до того, как станете частью чьего-то зловещего плана?
`,
    price: 7500,
    oldPrice: 7990,
    image: 'imeges/stomatologiya/1.webp'
  },
  {
    name: 'Рик и Морти',
    tags: ['приключения', 'для всей семьи'],
    genre: 'приключения',
    age: '12+',
    loc: 'м. Профсоюзная',
    time: '60 мин',
    players: '2–8',
    difficulty: 'Средний',
    fear: 'Низкий',
    desc: `Мир снова на грани разрушения! В этот раз Рик Санчез, сумасшедший ученый, затеял опасный эксперимент, который пошел не так, как планировалось. В результате Морти полностью исчез и остался только его голос. Но вот незадача – чтобы вернуть Морти тело нужен недостающий компонент, который находится в цитадели. 
Ваша цель – найти Рика и вернуть его домой, прежде чем его разработки уничтожат все вокруг!
`,
    price: 7500,
    oldPrice: 7990,
    image: 'imeges/rick-and-morty/1.webp'
  },
  {
    name: 'K-pop: последний стрим',
    tags: ['детективный', 'для подростков'],
    genre: 'детектив',
    age: '10+',
    loc: 'м. Профсоюзная',
    time: '60 мин',
    players: '2–8',
    difficulty: 'Средний',
    fear: 'Средний',
    desc: `Поклонники, фанаты и даже продюсер Шин Юны в замешательстве. Накануне долгожданного концерта Юна сбегает к любимому в Китай – так утверждают новости и полиция. 
Все уверены, Шин Юна не могла сбежать и не предупредить никого накануне своего главного выступления… Вам предстоит пробраться в ее квартиру и найти доказательства. 
`,
    price: 7990,
    oldPrice: 8500,
    image: 'imeges/k-pop/1.webp'
  },
  {
    name: 'Запретная дверь',
    tags: ['новинка', 'страшный'],
    genre: 'хоррор',
    age: '10+',
    loc: 'м. Измайловская',
    time: '60 мин',
    players: '2–6',
    difficulty: 'Средний',
    fear: 'Страшный',
    desc: `Взявшись за руки с тьмой, вы входите в заброшенный дом, где каждое эхо за вами напоминает о зловещих тайнах прошлого. Легенды гласят, что однажды за дверью этого места произошла трагедия, которая оставила след не только в стенах, но и в душах тех, кто осмеливался переступить порог.

Ваша задача – раскрыть тайну запретной двери, решая запутанные загадки и сталкиваясь с призраками, которые оживают из глубин страхов.`,
    price: 7500,
    oldPrice: 7990,
    image: 'imeges/zapretnaya-dver/IMG_6979.webp'
  },
  {
    name: 'Изнанка: в разуме Векны',
    tags: ['новинка', 'страшный'],
    genre: 'хоррор',
    age: '12+',
    loc: 'м. Измайловская',
    time: '60 мин',
    players: '2–10',
    difficulty: 'Средний',
    fear: 'Страшный',
    desc: `Хокинс, 1986 год. Город до сих пор не оправился от событий в торговом центре. "Старкорт", но тишина обманчива. Монстр, которого вы считали побеждённым, лишь ждал своего часа. Чтобы спасти мир, вам придётся проникнуть в разум Векны`,
    price: 7500,
    oldPrice: 7990,
    image: 'imeges/iznananka/Изнанка.webp'
  },
  {
    name: 'Невеста',
    tags: ['страшный', 'интерактив'],
    genre: 'хоррор',
    age: '12+',
    loc: 'м. Таганская',
    time: '60 мин',
    players: '2–10',
    difficulty: 'Простой',
    fear: 'Страшный',
    desc: 'В погоне за новой жизнью вы приобрели старинное поместье, овеянное романтичной легендой о великой любви. Прежние хозяева покинули его впопыхах, оставив все как есть. И теперь вы – счастливые обладатели этого уникального места. Но с первыми сумерками романтичный флер исчезает. Темнота распространяется по коридорам, по пустым залам плывет шлейф аромата увядших цветов, а в зеркалах мелькает тень в белом. Вы становитесь незваным гостем на свадьбе, которая так и не закончилась. Местные шепчутся о проклятой невесте, чья душа не может найти покой, и теперь она решила, что вы – недостающая часть ее вечного торжества. ',
    price: 7990,
    oldPrice: 8500,
    image: 'imeges/nevesta/1.webp'
  },
  {
    name: 'Рождество в Хогвартсе',
    tags: ['для детей', 'квест-анимация'],
    genre: 'детский',
    age: '6+',
    loc: 'м. Таганская',
    time: '60 мин',
    players: '2–10',
    difficulty: 'Низкая',
    fear: 'Не страшный',
    desc: 'Вы получили приглашение на бал в Хогвартс, но празднику грозит опасность. Чтобы спасти волшебство, вы должны пройти квест по замку, решая магические головоломки и находя скрытые артефакты. ',
    price: 7990,
    oldPrice: 8500,
    image: 'imeges/rozhdestvo-v-hogvartse/1.webp'
  },
  {
    name: 'Лабубу: волшебный мир',
    tags: ['для детей', 'квест-анимация'],
    genre: 'детский',
    age: '6+',
    loc: 'м. Таганская',
    time: '60 мин',
    players: '2–10',
    difficulty: 'Низкая',
    fear: 'Не страшный',
    desc: 'Вас приглашают в путешествие в самое сердце страны Лабубу! Когда-то здесь царили смех и веселье, но однажды король Лабубу пропал, а в замке появился волшебник, который вовсе не хочет, чтобы вы помогали отыскать короля… Помогите стране Лабубу вернуть своего короля. Верните радость в их мир! ',
    price: 7990,
    oldPrice: 8500,
    image: 'imeges/labubu/1.webp'
  },
  {
    name: 'Монастырь',
    tags: ['новинка', 'страшный'],
    genre: 'хоррор',
    age: '12+',
    loc: 'м. Таганская',
    time: '60 мин',
    players: '2–10',
    difficulty: 'Простой',
    fear: 'Страшный',
    desc: `«Я боюсь. Я нас самих боюсь. Я хочу домой. Господи, как я хочу домой». 
Брат Иеремия – главный монах. Он обещает помочь покаяться и уже ждет в своей келье накануне вашего последнего дня. Его цель: уничтожить зло и освободить ваши души. 
Это место ждало именно тебя. Оно не питается случайными душами – оно охотится на тех, кто уже сломлен грехом. Вы здесь не случайно. 
Сможете ли вы освободить себя и монастырь? На какие жертвы вы готовы? Выбрать себя или всех? 
Грань между мертвым и живым уже стерлась. Осталась только тьма. И выбор. 
`,
    price: 7990,
    oldPrice: 8500,
    image: 'imeges/monastyr/1.webp'
  },
  {
    name: 'Гринч',
    tags: ['новинка', 'приключения'],
    genre: 'приключения',
    age: '6+',
    loc: 'м. Таганская',
    time: '60 мин',
    players: '1–8',
    difficulty: '2/5',
    desc: 'Приключение по мотивам любимой истории.',
    price: 5500,
    oldPrice: 7500,
    image: 'imeges/grinch/1.webp'
  },
  {
    name: 'Хоррор-свидание',
    tags: ['романтика', 'хоррор'],
    genre: 'хоррор',
    age: '18+',
    loc: 'м. Профсоюзная',
    time: '60 мин',
    players: '2 игрока',
    difficulty: 'Средний',
    fear: 'Страшный',
    desc: 'Уникальное хоррор-свидание — адреналин и романтика! Вы просто пришли посмотреть кино... но что-то пошло не так. Тёплая атмосфера — мягкие диваны, мерцающие свечи, хоррор-фильм на большом экране... В какой-то момент кино становится реальностью! ',
    price: 10000,
    oldPrice: 15000,
    image: 'imeges/horror-svidanie/1.webp'
  },
  {
    name: 'Хоррор-вечер',
    tags: ['хоррор', 'мистика'],
    genre: 'хоррор',
    age: '16+',
    loc: 'м. Таганская',
    time: '60 мин',
    players: '2',
    difficulty: '4/5',
    desc: `Уникальный хоррор-вечер — адреналин и романтика! Вы просто пришли посмотреть кино... но что-то пошло не так. Тёплая атмосфера — мягкие диваны, мерцающие свечи, хоррор-фильм на большом экране... В какой-то момент кино становится реальностью!`, 
    price: 12000,
    oldPrice: 17000,
    image: 'imeges/horror-vecher/1.webp'
  },
  {
    name: 'Among Us',
    tags: ['экшен', 'игра', 'командная'],
    genre: 'экшен',
    age: '12+',
    loc: 'м. Измайловская',
    time: '60 мин',
    players: '5–15',
    difficulty: 'Средний',
    fear: 'Не страшный',
    desc: 'Вы — члены экипажа космического корабля. Но среди вас есть предатель! Вам предстоит выполнять задания, общаться, искать улики и вычислять самозванца.',
    price: 7990,
    oldPrice: 9990,
    image: 'imeges/amongus/1.webp'
  }
];

/*
 * Переходы на отдельные страницы квестов временно отключены.
 * Страницы и маршруты сохранены в проекте, чтобы их можно было вернуть позже.
const questDetailPages = {
  'Стоматология "Новая жизнь"': '/stomatologiya',
  'Рик и Морти': '/rick-and-morty',
  'K-pop: последний стрим': '/k-pop',
  'Запретная дверь': '/zapretnaya-dver',
  'Изнанка: в разуме Векны': '/iznanka',
  'Невеста': '/nevesta',
  'Рождество в Хогвартсе': '/rozhdestvo-v-hogvartse',
  'Лабубу: волшебный мир': '/labubu',
  'Монастырь': '/monastyr',
  'Гринч': '/grinch',
  'Хоррор-свидание': '/horror-svidanie',
  'Among Us': '/among-us'
};
*/

// ===== РЕНДЕР КВЕСТОВ =====
function renderQuests() {
  const grid = document.getElementById('questGrid');
  if (!grid) return;
  
  const filter = document.querySelector('.location-filter .loc-chip.active');
  const location = filter ? filter.dataset.location : 'all';
  
  const filtered = quests.filter(q => {
    const locMatch = location === 'all' || q.loc === location;
    const notAction = q.genre !== 'экшен' || q.name !== 'Among Us';
    const notHorrorSpecial = !['Хоррор-свидание', 'Хоррор-вечер'].includes(q.name);
    return locMatch && notAction && notHorrorSpecial;
  });
  
  grid.innerHTML = '';
  filtered.forEach(q => grid.appendChild(createQuestCard(q)));
}

function getQuestCardDescription(description, maxLength = 90) {
  const text = String(description || '').trim();
  if (text.length <= maxLength) return text;
  const shortened = text.slice(0, maxLength + 1);
  const lastSpace = shortened.lastIndexOf(' ');
  return `${shortened.slice(0, lastSpace > maxLength * 0.6 ? lastSpace : maxLength).trim()}…`;
}

const questCardImageObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        const image = element.dataset.bgImage;
        if (image) element.style.backgroundImage = `url('${image}')`;
        questCardImageObserver.unobserve(element);
      });
    }, { rootMargin: '250px 0px' })
  : null;

function createQuestCard(q) {
  const card = document.createElement('div');
  const discountPercent = q.oldPrice > q.price ? Math.round((1 - q.price / q.oldPrice) * 100) : 0;
  card.className = 'quest-card';
  card.classList.add('quest-card-clickable');
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `Забронировать квест «${q.name}»`);
  card.innerHTML = `
<div class="card-image"${q.image ? ` data-bg-image="${escapeAttr(q.image)}"` : ''} style="background-size: cover; background-position: center;">
  <div class="image-tags" style="position:absolute; top:8px; left:8px; z-index:2;">
    ${q.tags.map(t => `<span class="tag ${t === 'новинка' ? 'highlight' : ''}">${t}</span>`).join('')}
  </div>
  <span class="quest-age" aria-label="Возрастное ограничение ${q.age}">${q.age}</span>
  ${!q.image ? `<span class="image-emoji">${q.emoji || '🎭'}</span>` : ''}
</div>
    <div class="card-body">
      <div class="card-title">${q.name}</div>
      <div class="card-location">📍 ${q.loc}</div>
      <div class="card-meta">
        <span class="quest-stat"><small>Страх</small><strong>${q.fear || '—'}</strong></span>
        <span class="quest-stat"><small>Сложность</small><strong>${q.difficulty}</strong></span>
        <span class="quest-stat"><small>Время</small><strong>${q.time}</strong></span>
      </div>
      <div class="card-players">👥 ${q.players}</div>
      <div class="card-desc">${getQuestCardDescription(q.desc)}</div>
    </div>
    <div class="card-footer">
      <div class="card-price-block">
        <span class="price-label">Цена от</span>
        <span class="price">${Number(q.price).toLocaleString('ru-RU')} ₽</span>
        ${discountPercent ? `<span class="old-price">${Number(q.oldPrice).toLocaleString('ru-RU')} ₽</span><span class="discount-badge">−${discountPercent}%</span>` : ''}
      </div>
      <button class="btn-book-sm" data-quest-name="${escapeAttr(q.name)}" data-quest-desc="${escapeAttr(q.desc)}" data-quest-price="${q.price}">Забронировать</button>
    </div>
  `;
  const cardImage = card.querySelector('.card-image[data-bg-image]');
  if (cardImage) {
    if (questCardImageObserver) questCardImageObserver.observe(cardImage);
    else cardImage.style.backgroundImage = `url('${q.image}')`;
  }
  const btn = card.querySelector('.btn-book-sm');
  btn.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopImmediatePropagation();
    const name = this.dataset.questName;
    const desc = this.dataset.questDesc;
    const price = parseInt(this.dataset.questPrice);
    openBooking(name, desc, price, false);
  });
  card.addEventListener('click', function (event) {
    if (event.target.closest('button, a')) return;
    openBooking(q.name, q.desc, q.price, false);
  });
  card.addEventListener('keydown', function (event) {
    if ((event.key === 'Enter' || event.key === ' ') && event.target === card) {
      event.preventDefault();
      openBooking(q.name, q.desc, q.price, false);
    }
  });
  return card;
}

// ===== ФИЛЬТР ПО ЛОКАЦИЯМ =====
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.location-filter .loc-chip').forEach(chip => {
    chip.addEventListener('click', function() {
      document.querySelectorAll('.location-filter .loc-chip').forEach(c => c.classList.remove('active'));
      this.classList.add('active');
      renderQuests();
    });
  });
  
  renderQuests();
});

// ===== HERO CAROUSEL =====
(function initHeroPhoto() {
  const slides = document.querySelectorAll('.hero-photo-card .photo-slide');
  const dots = document.querySelectorAll('.hero-photo-card .photo-dot');
  const prevBtn = document.querySelector('.hero-photo-prev');
  const nextBtn = document.querySelector('.hero-photo-next');
  let current = 0;
  let interval = null;
  
  if (slides.length === 0) return;
  
  function goTo(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    current = index;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  }
  
  function next() { goTo(current + 1); }
  function startAutoplay() { if (interval) clearInterval(interval); interval = setInterval(next, 4000); }
  function stopAutoplay() { if (interval) { clearInterval(interval); interval = null; } }
  
  if (prevBtn) prevBtn.addEventListener('click', function() { stopAutoplay(); goTo(current - 1); startAutoplay(); });
  if (nextBtn) nextBtn.addEventListener('click', function() { stopAutoplay(); goTo(current + 1); startAutoplay(); });
  
  dots.forEach(dot => {
    dot.addEventListener('click', function() { stopAutoplay(); goTo(parseInt(this.dataset.index)); startAutoplay(); });
  });
  
  const card = document.querySelector('.hero-photo-card');
  if (card) {
    card.addEventListener('mouseenter', stopAutoplay);
    card.addEventListener('mouseleave', startAutoplay);
  }
  
  startAutoplay();
})();

// ===== ATMOSPHERE CAROUSEL =====
(function initAtmosphereCarousel() {
  const track = document.getElementById('atmosphereCarouselTrack');
  const slides = track ? track.querySelectorAll('.atmosphere-carousel-slide') : [];
  const dotsContainer = document.getElementById('atmosphereCarouselDots');
  const prevBtn = document.querySelector('.atmo-prev');
  const nextBtn = document.querySelector('.atmo-next');
  let current = 0;
  let interval = null;
  
  if (slides.length === 0 || !dotsContainer) return;
  
  function createDots() {
    dotsContainer.innerHTML = '';
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'atmosphere-carousel-dot' + (i === 0 ? ' active' : '');
      dot.dataset.index = i;
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });
  }
  
  function goTo(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    current = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    document.querySelectorAll('.atmosphere-carousel-dot').forEach((dot, i) => dot.classList.toggle('active', i === index));
  }
  
  function next() { goTo(current + 1); }
  function startAutoplay() { if (interval) clearInterval(interval); interval = setInterval(next, 4000); }
  function stopAutoplay() { if (interval) { clearInterval(interval); interval = null; } }
  
  if (prevBtn) prevBtn.addEventListener('click', function() { stopAutoplay(); goTo(current - 1); startAutoplay(); });
  if (nextBtn) nextBtn.addEventListener('click', function() { stopAutoplay(); goTo(current + 1); startAutoplay(); });
  
  const wrapper = document.querySelector('.atmosphere-carousel-wrapper');
  if (wrapper) {
    wrapper.addEventListener('mouseenter', stopAutoplay);
    wrapper.addEventListener('mouseleave', startAutoplay);
  }
  
  createDots();
  startAutoplay();
})();

// ===== PHONE BUTTON =====
document.addEventListener('DOMContentLoaded', function() {
  // Все элементы с data-phone
  document.querySelectorAll('[data-phone]').forEach(el => {
    el.addEventListener('click', function(e) {
      e.stopPropagation();
      const phone = this.dataset.phone;
      if (phone) {
        copyPhoneNumber(phone);
      }
    });
  });
});

// ===== КОПИРОВАНИЕ НОМЕРА ТЕЛЕФОНА =====
function copyPhoneNumber(phone) {
  // Убираем все лишние символы, оставляем только цифры и +
  const cleanPhone = phone.replace(/[^0-9+]/g, '');
  
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(cleanPhone).then(() => {
      showToast('Номер скопирован!');
    }).catch(() => {
      fallbackCopyPhone(cleanPhone);
    });
  } else {
    fallbackCopyPhone(cleanPhone);
  }
}

function fallbackCopyPhone(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  textarea.style.top = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    showToast('Номер скопирован!');
  } catch (e) {
    showToast('❌ Не удалось скопировать');
  }
  document.body.removeChild(textarea);
}

// ===== MOBILE HEADER =====
document.addEventListener('DOMContentLoaded', function() {
  const header = document.querySelector('.header');
  if (!header) return;
  if (header.dataset.mobileHeaderReady === 'true') return;

  const headerContainer = header.querySelector('.container');
  const logo = header.querySelector('.logo');
  const nav = header.querySelector('.nav');
  if (!headerContainer || !logo || !nav) return;

  let toggle = header.querySelector('.mobile-menu-toggle');
  if (!toggle) {
    toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'mobile-menu-toggle';
    toggle.setAttribute('aria-label', 'Open menu');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<span class="menu-icon" aria-hidden="true"></span>';
    logo.insertAdjacentElement('afterend', toggle);
  }

  function closeMenu() {
    header.classList.remove('mobile-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }

  function toggleMenu() {
    const isOpen = header.classList.toggle('mobile-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  }

  toggle.addEventListener('click', function(e) {
    e.stopPropagation();
    toggleMenu();
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', function(e) {
    if (!header.classList.contains('mobile-open')) return;
    if (!header.contains(e.target)) closeMenu();
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeMenu();
  });

  window.addEventListener('resize', function() {
    if (window.innerWidth >= 768) closeMenu();
  });
});

// ===== GLOW LINE =====
function updateGlowLine() {
  const line = document.getElementById('glowLine');
  if (!line) return;
  
  const scrollY = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? scrollY / maxScroll : 0;
  
  const colors = [
    { pos: 0, r: 124, g: 77, b: 255 },
    { pos: 0.25, r: 179, g: 136, b: 255 },
    { pos: 0.5, r: 255, g: 110, b: 199 },
    { pos: 0.75, r: 100, g: 200, b: 255 },
    { pos: 1, r: 124, g: 77, b: 255 }
  ];
  
  for (let i = 0; i < colors.length - 1; i++) {
    const c1 = colors[i];
    const c2 = colors[i + 1];
    if (progress >= c1.pos && progress <= c2.pos) {
      const t = (progress - c1.pos) / (c2.pos - c1.pos);
      const r = Math.round(c1.r + (c2.r - c1.r) * t);
      const g = Math.round(c1.g + (c2.g - c1.g) * t);
      const b = Math.round(c1.b + (c2.b - c1.b) * t);
      const color1 = `rgb(${c1.r},${c1.g},${c1.b})`;
      const color2 = `rgb(${c2.r},${c2.g},${c2.b})`;
      const mainColor = `rgb(${r},${g},${b})`;
      const gradient = `linear-gradient(90deg, ${color1}, ${mainColor} 40%, ${mainColor} 60%, ${color2})`;
      line.style.background = gradient;
      line.style.backgroundSize = '100% 100%';
      break;
    }
  }
}

let glowLineFrame = 0;
function scheduleGlowLineUpdate() {
  if (glowLineFrame) return;
  glowLineFrame = window.requestAnimationFrame(() => {
    glowLineFrame = 0;
    updateGlowLine();
  });
}

window.addEventListener('scroll', scheduleGlowLineUpdate, { passive: true });
window.addEventListener('load', scheduleGlowLineUpdate, { once: true });

// ===== КОНСТРУКТОР НА ГЛАВНОЙ =====
document.addEventListener('DOMContentLoaded', function() {
  initPackageTabs();
  initConstructorServiceDescriptions();

  document.querySelectorAll('.constructor-options .option-card').forEach(el => {
    el.addEventListener('click', function() {
      this.classList.toggle('active');
      updateConstructor();
    });
  });
  updateConstructor();
});

function initPackageTabs() {
  const tabs = document.querySelectorAll('.package-tab');
  const panels = document.querySelectorAll('.package-tab-panel');
  if (!tabs.length || !panels.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const target = this.dataset.packageTab;
      tabs.forEach(item => {
        const active = item === this;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
      });
      panels.forEach(panel => {
        const active = panel.dataset.packagePanel === target;
        panel.classList.toggle('active', active);
        panel.hidden = !active;
      });
    });
  });
}

function initConstructorServiceDescriptions() {
  const descriptions = {
    'Видеоролик': '5-7 минут ярких моментов вашего приключения.',
    'Кресло режиссёра': 'Наблюдение за игрой со стороны.',
    'Дополнительный актёр': 'Может уменьшить или увеличить уровень страха.',
    'Лофт': 'Украшенная зона для праздника с шарами и сервировкой. Стоимость — 5 500 ₽ в час.',
    'Настольная игра с ведущим': 'Игра с ведущим после квеста.',
    'Креативное поздравление': 'Поздравление для именинника в стиле сценария.',
    'Фотограф': 'Съёмка после квеста, исходники и фото в обработке.',
    'Шар с цифрой': 'Красивый шар с цифрой для именинника.',
    'Аквагрим / блеск-тату': 'Аквагрим, блеск-тату или бьюти-бар.',
    'Кенди-бар': 'Сладкий стол для вашего праздника.',
    'Пиньята': 'Пиньята с дизайном на ваш выбор.',
    'Бумажная дискотека': 'Яркое шоу с бумажным конфетти.',
    'Шар желаний': 'Красивый шар для праздничного желания.',
    'Шоу-программа': 'Крио-шоу или шоу хоррор-фокусов.',
    'Треш-коробка': 'Коробка с сюрпризами для именинника.',
    'Видеограф': 'Профессиональная видеосъёмка всего мероприятия.',
    'Мастер-класс': 'Роспись шоперов или создание коктейлей.'
  };

  document.querySelectorAll('.constructor-options .option-card').forEach(card => {
    if (card.dataset.descriptionReady) return;
    const description = card.dataset.desc || descriptions[card.dataset.name] || '';
    if (!description) return;

    card.dataset.descriptionReady = '1';
    card.insertAdjacentHTML('beforeend', `
      <button type="button" class="constructor-desc-toggle" aria-expanded="false">Описание</button>
      <div class="constructor-option-desc" hidden>${description}</div>
    `);

    const toggle = card.querySelector('.constructor-desc-toggle');
    const desc = card.querySelector('.constructor-option-desc');
    toggle.addEventListener('click', function(event) {
      event.stopPropagation();
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      this.textContent = expanded ? 'Описание' : 'Скрыть';
      desc.hidden = expanded;
    });
  });
}

// ===== АКТИВНАЯ НАВИГАЦИЯ =====
document.addEventListener('DOMContentLoaded', function() {
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
  const navLinks = Array.from(document.querySelectorAll('.nav a, .mobile-menu-links a'));

  function setActiveNavigation(activeHref) {
    navLinks.forEach(link => {
      const isActive = link.getAttribute('href') === activeHref;
      link.classList.toggle('active', isActive);
      if (isActive) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  if (currentPath === '/') {
    const questSection = document.getElementById('section-quests');
    const birthdaySection = document.getElementById('section-birthday');
    const updateHomeNavigation = () => {
      const birthdayStarted = birthdaySection && birthdaySection.getBoundingClientRect().top <= 180;
      const questsVisible = questSection && questSection.getBoundingClientRect().bottom > 180;
      setActiveNavigation(birthdayStarted && !questsVisible ? '/#section-birthday' : '/#section-quests');
    };
    updateHomeNavigation();
    window.addEventListener('scroll', updateHomeNavigation, { passive: true });
    window.addEventListener('hashchange', updateHomeNavigation);
  } else {
    const currentLink = navLinks.find(link => {
      const path = new URL(link.getAttribute('href'), window.location.origin).pathname.replace(/\/$/, '') || '/';
      return path === currentPath;
    });
    setActiveNavigation(currentLink?.getAttribute('href') || '');
  }
});

// ===== ПЛАВНЫЕ ПЕРЕХОДЫ МЕЖДУ СТРАНИЦАМИ =====
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('/') && !href.startsWith('/#')) {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        document.body.classList.add('page-transition');
        setTimeout(() => {
          window.location.href = this.getAttribute('href');
        }, 300);
      });
    }
  });
  
  document.body.classList.remove('page-transition');
});

// ===== ЭКШЕН ИГРЫ =====
document.addEventListener('DOMContentLoaded', function() {
  const actionGrid = document.getElementById('actionGrid');
  if (actionGrid) {
    const actionQuests = quests.filter(q => q.genre === 'экшен' || q.name === 'Among Us');
    actionGrid.innerHTML = '';
    actionQuests.forEach(q => actionGrid.appendChild(createQuestCard(q)));
    if (actionQuests.length === 0) {
      actionGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; color:#6f648a; padding:40px 0;">Скоро здесь появятся новые экшен-игры!</div>`;
    }
  }
});

// ===== КОПИРОВАНИЕ ПРОМОКОДА =====
function copyPromoCode() {
  const promoCode = 'КВЕСТ10';
  const btn = document.querySelector('.promo-code-btn');
  
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(promoCode).then(() => {
      showCopyTooltip(btn, '✅ Скопировано!');
    }).catch(() => {
      fallbackCopy(promoCode, btn);
    });
  } else {
    fallbackCopy(promoCode, btn);
  }
}

function fallbackCopy(text, btn) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  textarea.style.top = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    showCopyTooltip(btn, '✅ Скопировано!');
  } catch (e) {
    showCopyTooltip(btn, '❌ Не удалось скопировать');
  }
  document.body.removeChild(textarea);
}

function showCopyTooltip(btn, message) {
  let tooltip = btn.querySelector('.copy-tooltip');
  if (!tooltip) {
    tooltip = document.createElement('span');
    tooltip.className = 'copy-tooltip';
    btn.appendChild(tooltip);
  }
  tooltip.textContent = message;
  tooltip.classList.add('show');
  
  clearTimeout(tooltip._hideTimer);
  tooltip._hideTimer = setTimeout(() => {
    tooltip.classList.remove('show');
    setTimeout(() => {
      tooltip.textContent = '📋 Скопировать';
    }, 300);
  }, 2000);
}
