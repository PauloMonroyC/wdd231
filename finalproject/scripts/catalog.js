import { getMotorcycles } from '../data/data.mjs';
import { updateCartBadge } from '../data/cart.mjs';
import { createMotoCard,setupSpecsDialog } from '../data/ui.mjs';

const filtersContainer = document.querySelector('#filters');
const sortSelect = document.querySelector('#sort');
const catalogContainer = document.querySelector('#catalog');
const resultCount = document.querySelector('#result-count');

let motorcycles = [];
let activeCategory = 'All';

function sortMotorcycles(list, sortBy) {
  const sorted = [...list];

  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    default:
      return sorted;
  }
}

function renderCatalog() {
  const filtered = activeCategory === 'All'
    ? motorcycles
    : motorcycles.filter(moto => moto.category === activeCategory);

  const visible = sortMotorcycles(filtered, sortSelect.value);

  catalogContainer.replaceChildren();
  visible.forEach(moto => {
    catalogContainer.appendChild(createMotoCard(moto, { headingLevel: 'h2' }));
  });

  resultCount.textContent = `Showing ${visible.length} ${visible.length === 1 ? 'motorcycle' : 'motorcycles'}`;
}

function renderFilters() {
    
  const categories = ['All', ...new Set(motorcycles.map(moto => moto.category))];

  categories.forEach(category => {
    const button = document.createElement('button');

    button.setAttribute('type', 'button');
    button.classList.add('filter-btn');
    button.textContent = category;
    button.setAttribute('aria-pressed', category === activeCategory);

    button.addEventListener('click', () => {
      activeCategory = category;
      filtersContainer.querySelectorAll('.filter-btn').forEach(item => {
        item.setAttribute('aria-pressed', item === button);
      });
      renderCatalog();
    });

    filtersContainer.appendChild(button);
  });
}

async function init() {
  updateCartBadge();
  setupSpecsDialog();

  motorcycles = await getMotorcycles();

  if (motorcycles.length === 0) {
    resultCount.textContent = 'Sorry, the motorcycles could not be loaded. Please try again later.';
    return;
  }

  renderFilters();
  renderCatalog();
  sortSelect.addEventListener('change', renderCatalog);
}

init();