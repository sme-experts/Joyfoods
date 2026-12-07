const search = document.querySelector('#search');
const cards = [...document.querySelectorAll('.category-card')];
const status = document.querySelector('#status');
document.querySelector('.catalogue-controls').hidden = false;

function filterCategories() {
  const query = search.value.trim().toLowerCase();
  for (const card of cards) {
    card.hidden = !card.textContent.trim().toLowerCase().includes(query);
  }
  status.hidden = cards.some(card => !card.hidden);
}

search.addEventListener('input', filterCategories);
window.addEventListener('pageshow', filterCategories);
const gallery = document.querySelector('.hero-gallery');
if (matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  gallery.addEventListener('pointermove', event => {
    const bounds = gallery.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    gallery.style.setProperty('--turn-x', (-y * 16) + 'deg');
    gallery.style.setProperty('--turn-y', (x * 20) + 'deg');
  });
  gallery.addEventListener('pointerleave', () => {
    gallery.style.removeProperty('--turn-x');
    gallery.style.removeProperty('--turn-y');
  });
}

if (matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  document.querySelectorAll('.range-card, .category-card').forEach(card => {
    card.addEventListener('pointermove', event => {
      const { left, top, width, height } = card.getBoundingClientRect();
      card.style.setProperty('--card-x', `${(0.5 - (event.clientY - top) / height) * 12}deg`);
      card.style.setProperty('--card-y', `${((event.clientX - left) / width - 0.5) * 14}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.removeProperty('--card-x');
      card.style.removeProperty('--card-y');
    });
  });
}
