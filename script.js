// ── Hamburger Menu ──
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('header nav ul');

hamburger.addEventListener('click', () => { // this notice to js when the user do click
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('open');
});

// Close the menu while click in a link
document.querySelectorAll('header nav ul li a').forEach(link => { // execute the callback function once for each element of the array
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
  });
});