const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav-links');

if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}


const search = document.querySelector('#pub-search');
const year = document.querySelector('#pub-year');
const cards = [...document.querySelectorAll('[data-publication]')];
const count = document.querySelector('#result-count');

function filterPubs() {
  if (!cards.length) return;
  const q = (search?.value || '').toLowerCase().trim();
  const y = year?.value || '';
  let visible = 0;

  cards.forEach(card => {
    const hay = (card.dataset.search || card.textContent).toLowerCase();
    const okQ = !q || hay.includes(q);
    const okY = !y || card.dataset.year === y;
    const show = okQ && okY;
    card.hidden = !show;
    if (show) visible++;
  });

  if (count) count.textContent = String(visible);
  const noResults = document.getElementById("no-results");
  if (noResults) noResults.hidden = visible !== 0;
}

search?.addEventListener('input', filterPubs);
year?.addEventListener('change', filterPubs);
filterPubs();
