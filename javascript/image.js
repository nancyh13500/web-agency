// Apparition de l'image des services quand elle arrive à l'écran
const imgServices = document.getElementById('imgServices');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                imgServices.classList.add('visible');
                observer.disconnect();
            }
        });
    }, { threshold: 0.2 });
    observer.observe(imgServices);
} else {
    imgServices.classList.add('visible');
}
