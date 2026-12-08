const themeToggle = document.querySelector('#theme-toggle');
const root = document.documentElement;
const brandLogo = document.querySelector('#brand-logo')

function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    themeToggle.setAttribute('aria-pressed', theme === 'light');
    
    if (brandLogo) {
    brandLogo.setAttribute(
      'src',
      theme === 'light' ? 'images/logo-icon-light.svg' : 'images/logo-icon-dark.svg'
    );
  }
}

let savedTheme = null;
try {
    savedTheme = localStorage.getItem('theme');
} catch (error) {
    console.error(error);
}

applyTheme(savedTheme || 'dark');

themeToggle.addEventListener('click', () => {
    const newTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);

    try {
        localStorage.setItem('theme', newTheme);
    } catch (error) {
        console.error(error);
    }
});