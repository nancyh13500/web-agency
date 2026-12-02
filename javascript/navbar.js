// Menu burger (tablette et téléphone)
const burger = document.querySelector('.burger');
const menu = document.querySelector('#menu');

function toggleMenu(open) {
    menu.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
}

burger.addEventListener('click', () => {
    toggleMenu(!menu.classList.contains('open'));
});

// Ferme le menu quand on clique sur un lien
menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
});

// Ferme le menu si on repasse en affichage ordinateur
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) toggleMenu(false);
});
