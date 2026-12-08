import { getMotorcycles } from './data.mjs';
import { updateCartBadge } from './cart.mjs';
import {
  createMotoCard, createImage, createRating,
  formatPrice, handleAdd, openSpecs, setupSpecsDialog
} from './ui.mjs';

const heroContainer = document.querySelector('#hero');
const featuredContainer = document.querySelector('#featured');

const HERO_STATS = [
  ['torque', 'Torque'],
  ['transmission', 'Transmission'],
  ['cooling', 'Cooling'],
  ['abs', 'ABS']
];

function renderHero(moto) {
  const media = document.createElement('div');
  const content = document.createElement('div');
  const kicker = document.createElement('p');
  const name = document.createElement('h2');
  const description = document.createElement('p');
  const price = document.createElement('p');
  const actions = document.createElement('div');
  const addButton = document.createElement('button');
  const specsButton = document.createElement('button');
  const stats = document.createElement('ul');

  heroContainer.dataset.watermark = moto.model;

  media.classList.add('hero-media');
  content.classList.add('hero-content');
  kicker.classList.add('hero-kicker');
  price.classList.add('price');
  actions.classList.add('card-actions');
  stats.classList.add('hero-stats');

  media.appendChild(createImage(moto, { eager: true, width: 800, height: 533 }));

  kicker.textContent = moto.tagline;
  name.textContent = `${moto.brand} ${moto.model}`;
  description.textContent = moto.description;
  price.textContent = formatPrice(moto.price);

  addButton.setAttribute('type', 'button');
  addButton.classList.add('btn');
  addButton.textContent = 'Add to cart';
  addButton.addEventListener('click', () => handleAdd(moto, addButton));

  specsButton.setAttribute('type', 'button');
  specsButton.classList.add('btn', 'btn-outline');
  specsButton.textContent = 'View specs';
  specsButton.addEventListener('click', () => openSpecs(moto));

  actions.append(addButton, specsButton);

  HERO_STATS.forEach(([key, label]) => {
    const item = document.createElement('li');
    const value = document.createElement('strong');
    const caption = document.createElement('span');

    value.textContent = moto.specs[key];
    caption.textContent = label;

    item.append(value, caption);
    stats.appendChild(item);
  });

  content.append(kicker, name, createRating(moto), description, price, actions);
  heroContainer.append(media, content, stats);
}

function renderFeatured(motorcycles) {
  motorcycles
    .filter(moto => moto.featured)
    .slice(0, 3)
    .forEach(moto => featuredContainer.appendChild(createMotoCard(moto)));
}

async function init() {
  updateCartBadge();
  setupSpecsDialog();

  const motorcycles = await getMotorcycles();

  if (motorcycles.length === 0) {
    featuredContainer.textContent = 'Sorry, the motorcycles could not be loaded. Please try again later.';
    return;
  }

  const heroMoto = motorcycles.find(moto => moto.hero) ?? motorcycles[0];
  renderHero(heroMoto);
  renderFeatured(motorcycles);
}

init();