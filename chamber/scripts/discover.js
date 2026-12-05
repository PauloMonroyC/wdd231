import { places } from "../data/places.mjs";

const container = document.querySelector('#places');

const dialog = document.querySelector('#place-dialog');
const dialogTitle = document.querySelector('#place-dialog-title');
const dialogAddress = document.querySelector('#place-dialog-address');
const dialogText = document.querySelector('#place-dialog-text');

places.forEach((place, index) => {
    const card = document.createElement('article');
    const title = document.createElement('h2');
    const figure = document.createElement('figure');
    const img = document.createElement('img');
    const address = document.createElement('address');
    const description = document.createElement('p');
    const button = document.createElement('button');

    card.classList.add('place');

    title.textContent = place.name;

    img.setAttribute('src', `images/${place.image}`);
    img.setAttribute('alt', place.name);
    img.setAttribute('width', '300');
    img.setAttribute('height', '200');
    img.setAttribute('loading', index === 0 ? 'eager' : 'lazy');
    figure.appendChild(img);

    address.textContent = place.address;
    description.textContent = place.description;

    button.setAttribute('type', 'button');
    button.classList.add('learn-more'); 
    button.textContent = 'learn more';

    button.addEventListener('click', () => {
        dialogTitle.textContent = place.name;
        dialogAddress.textContent = place.address;
        dialogText.textContent = place.details;
        dialog.showModal();
    });

    dialog.querySelector('.close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });

    card.append(title, figure, address, description, button);
    container.appendChild(card);

});


//localStorage 

const visitMessage = document.querySelector('#visit-message');
const MS_PER_DAY = 1000 * 60 * 60 * 24;
const now = Date.now();

let lastVisit = null;
try {
  lastVisit = Number(localStorage.getItem('lastVisit')) || null;
} catch (error) {
  console.error(error);
}

if (!lastVisit) {
    visitMessage.textContent = 'Welcome! Let us know if you have any questions.';
} else {
  const difference = now - lastVisit;

    if (difference < MS_PER_DAY) {
        visitMessage.textContent = 'Back so soon! Awesome!';
    } else {
    const days = Math.floor(difference / MS_PER_DAY);
    visitMessage.textContent = `You last visited ${days} ${days === 1 ? 'day' : 'days'} ago.`;
  }
}

try {
    localStorage.setItem('lastVisit', now);
} catch (error) {
  console.error(error);
}
