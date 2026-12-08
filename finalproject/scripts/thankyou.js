import { updateCartBadge } from './cart.mjs';
import { formatPrice } from './ui.mjs';

const params = new URLSearchParams(window.location.search);

const message = document.querySelector('#thanks-message');
const contactList = document.querySelector('#contact-list');
const orderItems = document.querySelector('#order-items');
const orderTotal = document.querySelector('#order-total');
const orderNumber = document.querySelector('#order-number');
const summary = document.querySelector('#order-summary');

const CONTACT_FIELDS = [
  ['full-name', 'Name'],
  ['email', 'Email'],
  ['phone', 'Phone'],
  ['address', 'Address'],
  ['city', 'City'],
  ['postal-code', 'Postal code']
];

function getLastOrder() {
  try {
    return JSON.parse(sessionStorage.getItem('motozone-last-order'));
  } catch (error) {
    console.error(error);
    return null;
  }
}

function showContact() {
  CONTACT_FIELDS.forEach(([key, label]) => {
    const value = params.get(key);
    if (!value) return;

    const term = document.createElement('dt');
    const detail = document.createElement('dd');
    term.textContent = label;
    detail.textContent = value;
    contactList.append(term, detail);
  });
}

function showOrder(order) {
  orderNumber.textContent = order.number;
  orderTotal.textContent = formatPrice(order.total);

  order.items.forEach(item => {
    const row = document.createElement('li');
    const name = document.createElement('span');
    const amount = document.createElement('span');

    row.classList.add('order-item');
    name.textContent = `${item.name} × ${item.qty}`;
    amount.textContent = formatPrice(item.price * item.qty);

    row.append(name, amount);
    orderItems.appendChild(row);
  });
}

updateCartBadge();
showContact();

const order = getLastOrder();

if (order && contactList.children.length > 0) {
  showOrder(order);
  message.textContent = `Thank you, ${params.get('full-name')}! We received your order.`;
} else {
  message.textContent = 'We did not find any order information. Choose a motorcycle in the catalog to start a new order.';
  summary.hidden = true;
}