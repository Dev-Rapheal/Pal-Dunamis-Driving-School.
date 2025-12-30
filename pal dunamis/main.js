const navMenu = document.querySelector('.nav_menu');
const navMenuOpen = document.querySelector('.nav_menu-open');
const navMenuClose = document.querySelector('.nav_menu-close');

navMenuOpen.addEventListener('click', () => {
  navMenu.style.display = 'flex';
  navMenuOpen.style.display = 'none';
  navMenuClose.style.display = 'inline-block';
})

navMenuClose.addEventListener('click', () => {
  navMenu.style.display = 'none';
  navMenuOpen.style.display = 'inline-block';
  navMenuClose.style.display = 'block';
})