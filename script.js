const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-button');
const navLinks = [...document.querySelectorAll('.site-nav a')];

// Mobile menu
function setMenu(open) {
  header.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', open);
}

menuButton.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
navLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && header.classList.contains('menu-open')) {
    setMenu(false);
    menuButton.focus();
  }
});

// Highlight the nav link for the section in the middle of the screen
const sectionObserver = new IntersectionObserver((entries) => {
  entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
    navLinks.forEach((link) => {
      if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main > section').forEach((section) => sectionObserver.observe(section));

// Fade cards in as they scroll into view. Without JavaScript they are just visible.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      entry.target.classList.remove('waiting');
      fadeObserver.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll('.card, .about').forEach((element) => {
    element.classList.add('fade', 'waiting');
    fadeObserver.observe(element);
  });
}
