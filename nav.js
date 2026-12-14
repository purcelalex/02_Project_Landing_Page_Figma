const isRo = document.documentElement.lang === 'ro';
const menuLabels = isRo ? { open: 'Deschide meniul', close: 'Închide meniul' } : { open: 'Open navigation menu', close: 'Close navigation menu' };
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? menuLabels.open : menuLabels.close);
    navLinks.classList.toggle('is-open', !isOpen);
  });

  navLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', menuLabels.open);
      navLinks.classList.remove('is-open');
    }
  });
}
