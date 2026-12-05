import { places } from "../data/places.mjs";

const container = document.querySelector('#places');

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

    card.append(title, figure, address, description, button);
    container.appendChild(card);

});