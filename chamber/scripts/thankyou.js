const params = new URLSearchParams(window.location.search);
const summary = document.querySelector('#summary');

const fields = [
    ['first', 'First Name'],
    ['Last', 'Last Name'],
    ['email', 'Email'],
    ['phone', 'Mobile Phone'],
    ['organization', 'Business Name'],
    ['timestamp', 'Date Submitted'],
];

fields.forEach(([key, label]) => {
    let value = params.get(key);
    if (!value) return;

    if (key === 'timestamp') {
        value = new Date(value)/toLocalString();
    }

    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = value;
    summary.append(dt, dd);

});

if (!summary.children.length) {
    summary.textContent = 'No form information was received.';
    
}