document.querySelectorAll('[data-modal]').forEach(button => {
    button.addEventListener('click', () => {
        document.getElementById(button.dataset.modal).showModal();
    });
});

document.querySelectorAll('dialog .close').forEach(button => {
    button.addEventListener('click', () => button.closest('dialog').close());
});


document.querySelectorAll('dialog').forEach(dialog => {
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
});


document.querySelector('#timestamp').value = new Date().toISOString();
