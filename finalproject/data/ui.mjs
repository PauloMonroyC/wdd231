import { addToCart, updateCartBadge } from './cart.mjs';

const FALLBACK_IMAGE = 'images/placeholder.svg';

const SPEC_LABELS = {
  engine: 'Engine',
  power: 'Power',
  torque: 'Torque',
  transmission: 'Transmission',
  cooling: 'Cooling',
  abs: 'ABS',
  weight: 'Weight'
};

export function formatPrice(value) {
  return `$${value.toLocaleString('en-US')}`;
}

export function createStars(rating) {
  const stars = document.createElement('span');
  stars.classList.add('stars');
  stars.setAttribute('role', 'img');
  stars.setAttribute('aria-label', `Rated ${rating} out of 5 stars`);
  stars.style.setProperty('--rating', rating);
  return stars;
}

export function createRating(moto) {
  const wrapper = document.createElement('p');
  const text = document.createElement('span');

  wrapper.classList.add('rating');
  text.textContent = `${moto.rating.toFixed(1)} (${moto.reviews} reviews)`;

  wrapper.append(createStars(moto.rating), text);
  return wrapper;
}

export function announce(message) {
  const status = document.querySelector('#cart-status');
  if (!status) return;

  status.textContent = '';
  setTimeout(() => {
    status.textContent = message;
  }, 50);
}

export function createImage(moto, { eager = false, width = 600, height = 400 } = {}) {
  const img = document.createElement('img');

  img.setAttribute('src', `images/${moto.image}`);
  img.setAttribute('alt', `${moto.brand} ${moto.model}`);
  img.setAttribute('width', width);
  img.setAttribute('height', height);
  img.setAttribute('loading', eager ? 'eager' : 'lazy');
  if (eager) img.setAttribute('fetchpriority', 'high');

  // If the photo is missing, show the placeholder instead of a broken icon
  img.addEventListener('error', () => {
    img.setAttribute('src', FALLBACK_IMAGE);
  }, { once: true });

  return img;
}

export function handleAdd(moto, button) {
  addToCart(moto.id);
  updateCartBadge();
  announce(`${moto.brand} ${moto.model} added to the cart.`);

  if (!button) return;

  const originalText = button.textContent;
  button.textContent = 'Added ✓';
  setTimeout(() => {
    button.textContent = originalText;
  }, 1200);
}

export function createMotoCard(moto, { headingLevel = 'h3', eager = false } = {}) {
  const card = document.createElement('article');
  const figure = document.createElement('figure');
  const body = document.createElement('div');
  const title = document.createElement(headingLevel);
  const category = document.createElement('p');
  const features = document.createElement('ul');
  const price = document.createElement('p');
  const actions = document.createElement('div');
  const specsButton = document.createElement('button');
  const addButton = document.createElement('button');

  card.classList.add('moto-card');
  body.classList.add('moto-body');
  category.classList.add('category');
  features.classList.add('features');
  price.classList.add('price');
  actions.classList.add('card-actions');

  figure.appendChild(createImage(moto, { eager }));

  title.textContent = `${moto.brand} ${moto.model}`;
  category.textContent = moto.category;

  moto.features.forEach(feature => {
    const item = document.createElement('li');
    item.textContent = feature;
    features.appendChild(item);
  });

  price.textContent = formatPrice(moto.price);

  specsButton.setAttribute('type', 'button');
  specsButton.classList.add('btn', 'btn-outline');
  specsButton.textContent = 'Specs';
  specsButton.setAttribute('aria-label', `View specifications of ${moto.brand} ${moto.model}`);
  specsButton.addEventListener('click', () => openSpecs(moto));

  addButton.setAttribute('type', 'button');
  addButton.classList.add('btn');
  addButton.textContent = 'Add to cart';
  addButton.setAttribute('aria-label', `Add ${moto.brand} ${moto.model} to the cart`);
  addButton.addEventListener('click', () => handleAdd(moto, addButton));

  actions.append(specsButton, addButton);
  body.append(title, category, createRating(moto), features, price, actions);
  card.append(figure, body);

  return card;
}

/* ---------- Specs modal ---------- */

let currentMoto = null;

export function setupSpecsDialog() {
  const dialog = document.querySelector('#specs-dialog');
  if (!dialog) return;

  dialog.querySelector('.close').addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  dialog.querySelector('#specs-add').addEventListener('click', event => {
    if (currentMoto) handleAdd(currentMoto, event.currentTarget);
  });
}

export function openSpecs(moto) {
  const dialog = document.querySelector('#specs-dialog');
  const title = document.querySelector('#specs-title');
  const rating = document.querySelector('#specs-rating');
  const list = document.querySelector('#specs-list');
  const price = document.querySelector('#specs-price');

  currentMoto = moto;

  title.textContent = `${moto.brand} ${moto.model}`;
  price.textContent = formatPrice(moto.price);

  rating.replaceChildren(...createRating(moto).childNodes);

  list.replaceChildren();
  Object.entries(SPEC_LABELS).forEach(([key, label]) => {
    if (!moto.specs[key]) return;

    const term = document.createElement('dt');
    const detail = document.createElement('dd');
    term.textContent = label;
    detail.textContent = moto.specs[key];
    list.append(term, detail);
  });

  dialog.showModal();
}