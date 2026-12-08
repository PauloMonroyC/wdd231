const STORAGE_KEY = 'motozone-cart';
const MAX_QTY = 5;

export function getCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.error(error);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error(error);
  }
}

export function addToCart(id) {
  const cart = getCart();
  const item = cart.find(entry => entry.id === id);

  if (item) {
    item.qty = Math.min(item.qty + 1, MAX_QTY);
  } else {
    cart.push({ id, qty: 1 });
  }

  saveCart(cart);
  return cart;
}

export function changeQuantity(id, change) {
  const cart = getCart();
  const item = cart.find(entry => entry.id === id);
  if (!item) return cart;

  item.qty = Math.min(Math.max(item.qty + change, 1), MAX_QTY);
  saveCart(cart);
  return cart;
}

export function removeFromCart(id) {
  const cart = getCart().filter(entry => entry.id !== id);
  saveCart(cart);
  return cart;
}

export function clearCart() {
  saveCart([]);
}

export function cartCount() {
  return getCart().reduce((sum, entry) => sum + entry.qty, 0);
}

// Updates the number shown on the cart icon of the header
export function updateCartBadge() {
  const count = cartCount();
  const badge = document.querySelector('#cart-count');
  const link = document.querySelector('.cart-link');

  if (badge) {
    badge.textContent = count;
    badge.hidden = count === 0;
  }

  if (link) {
    link.setAttribute('aria-label', `Shopping cart, ${count} ${count === 1 ? 'item' : 'items'}`);
  }
}