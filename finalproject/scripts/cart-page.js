import { motorcycles } from "../data/motorcycles.mjs";
import { getCart, changeQuantity, removeFromCart, clearCart, updateCartBadge } from "../data/cart.mjs";
import { formatPrice } from "../data/ui.mjs";

const cartList = document.querySelector('#cart-items');
const cartEmpty = document.querySelector('#cart-empty');
const cartTotal = document.querySelector('#cart-total');
const cartSection = document.querySelector('#cart-section');
const form = document.querySelector('#checkout-form');
const submitButton = document.querySelector('#place-order');
const confirmation = document.querySelector('#confirmation');
const confirmationText = document.querySelector('#confirmation-text');

const cardNumber = document.querySelector('#card-number');
const cardExpiry = document.querySelector('#card-expiry');
const cardCvc = document.querySelector('#card-cvc');


/*  Cart list  */

function getItems() {
  return getCart()
    .map(entry => {
      const moto = motorcycles.find(item => item.id === entry.id);
      return moto ? { ...moto, qty: entry.qty } : null;
    })
    .filter(Boolean);
}

function getTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function createButton(text, label, onClick, className = 'qty-btn') {
  const button = document.createElement('button');
  button.setAttribute('type', 'button');
  button.classList.add(className);
  button.textContent = text;
  button.setAttribute('aria-label', label);
  button.addEventListener('click', onClick);
  return button;
}

function renderCart() {
  const items = getItems();
  const name = item => `${item.brand} ${item.model}`;

  cartList.replaceChildren();

  items.forEach(item => {
    const row = document.createElement('li');
    const img = document.createElement('img');
    const info = document.createElement('div');
    const title = document.createElement('h3');
    const unitPrice = document.createElement('p');
    const actions = document.createElement('div');
    const quantity = document.createElement('div');
    const qtyValue = document.createElement('span');
    const lineTotal = document.createElement('p');

    row.classList.add('cart-item');
    info.classList.add('cart-item-info');
    actions.classList.add('cart-item-actions');
    quantity.classList.add('quantity');
    lineTotal.classList.add('line-total');

    img.setAttribute('src', `images/${item.image}`);
    img.setAttribute('alt', '');
    img.setAttribute('width', '72');
    img.setAttribute('height', '48');
    img.addEventListener('error', () => img.setAttribute('src', 'images/placeholder.svg'), { once: true });

    title.textContent = name(item);
    unitPrice.textContent = `${formatPrice(item.price)} each`;

    qtyValue.textContent = item.qty;
    qtyValue.setAttribute('aria-label', `Quantity: ${item.qty}`);

    quantity.append(
      createButton('−', `Decrease quantity of ${name(item)}`, () => update(() => changeQuantity(item.id, -1))),
      qtyValue,
      createButton('+', `Increase quantity of ${name(item)}`, () => update(() => changeQuantity(item.id, 1)))
    );

    lineTotal.textContent = formatPrice(item.price * item.qty);

    const removeButton = createButton('Remove', `Remove ${name(item)} from the cart`, () => {
      update(() => removeFromCart(item.id));
      announce(`${name(item)} removed from the cart.`);
    }, 'remove-btn');

    actions.append(quantity, lineTotal, removeButton);
    info.append(title, unitPrice);
    row.append(img, info, actions);
    cartList.appendChild(row);
  });

  cartTotal.textContent = formatPrice(getTotal(items));
  cartEmpty.hidden = items.length > 0;
  submitButton.disabled = items.length === 0;
  updateCartBadge();
}

function update(change) {
  change();
  renderCart();
}

function isValidCardNumber(value) {
  const digits = value.replace(/\D/g, '');
  if (digits.length < 13 || digits.length > 19) return false;

  let sum = 0;
  let double = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i]);
    if (double) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    double = !double;
  }

  return sum % 10 === 0;
}

function isValidExpiry(value) {
  const match = value.match(/^(\d{2})\/(\d{2})$/);
  if (!match) return false;

  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  const now = new Date();

  if (month < 1 || month > 12) return false;
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1);
}


cardNumber.addEventListener('input', () => {
  const digits = cardNumber.value.replace(/\D/g, '').slice(0, 19);
  cardNumber.value = digits.replace(/(.{4})/g, '$1 ').trim();
  cardNumber.setCustomValidity(digits && !isValidCardNumber(digits) ? 'Enter a valid card number.' : '');
});

cardExpiry.addEventListener('input', () => {
  const digits = cardExpiry.value.replace(/\D/g, '').slice(0, 4);
  cardExpiry.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  cardExpiry.setCustomValidity(
    cardExpiry.value.length === 5 && !isValidExpiry(cardExpiry.value) ? 'This card is expired or the date is not valid.' : ''
  );
});

cardCvc.addEventListener('input', () => {
  cardCvc.value = cardCvc.value.replace(/\D/g, '').slice(0, 4);
});

form.addEventListener('submit', event => {

// This is a demo: nothing is sent anywhere and card data is never stored

  event.preventDefault();

  const items = getItems();
  if (items.length === 0) return;

  const customerName = document.querySelector('#full-name').value.trim();
  const email = document.querySelector('#email').value.trim();
  const orderNumber = `MZ-${Date.now().toString().slice(-6)}`;
  const total = formatPrice(getTotal(items));

  confirmationText.textContent =
    `Thank you, ${customerName}! Your order ${orderNumber} for ${total} was received. ` +
    `A confirmation will be sent to ${email}.`;

  clearCart();
  form.reset();
  updateCartBadge();

  cartSection.hidden = true;
  form.hidden = true;
  confirmation.hidden = false;
  confirmation.focus();
});

renderCart();



