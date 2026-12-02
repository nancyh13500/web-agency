// Filtre des projets du portfolio
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.filtre_btn');
  const figures = document.querySelectorAll('.card figure');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;

      // On cache la figure entière (image + légende), pas seulement l'image
      figures.forEach(figure => {
        figure.hidden = category !== 'all' && figure.dataset.category !== category;
      });

      buttons.forEach(btn => btn.classList.toggle('active', btn === button));
    });
  });
});
