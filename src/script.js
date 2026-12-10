document.documentElement.classList.add('js');

const search = document.querySelector('#search');
const genre = document.querySelector('#genre');
const reset = document.querySelector('#reset');
const count = document.querySelector('#count');
const cards = document.querySelectorAll('#grid li');
const menu = document.querySelector('#menu');
const menuBtn = document.querySelector('#menu-btn');

const normalize = (text) =>
  text.normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/’/g, "'").toLowerCase().trim();

function filterCards() {
  const query = normalize(search.value);
  let visible = 0;
  cards.forEach((card) => {
    const title = normalize(card.querySelector('h3').textContent);
    const match = title.includes(query) && (!genre.value || card.dataset.genre === genre.value);
    card.hidden = !match;
    if (match) visible++;
  });
  count.textContent = visible
    ? `${visible} titre${visible > 1 ? 's' : ''}`
    : 'Aucun titre trouvé. Essaie un autre mot ou réinitialise les filtres.';
}

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}

search.addEventListener('input', filterCards);
genre.addEventListener('change', filterCards);
reset.addEventListener('click', () => {
  search.value = '';
  genre.value = '';
  filterCards();
  search.focus();
});
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.matches('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    menuBtn.focus();
  }
});

filterCards();
