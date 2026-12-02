// Carrousel de la bannière
const imgBan = document.querySelector('.ban');
const slides = document.querySelectorAll('.ban img');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

let currentImg = 0;
let autoSlide;

// Le déplacement se fait en % : il reste juste quelle que soit la taille de l'écran
function updateImg() {
    if (currentImg >= slides.length) {
        currentImg = 0;
    } else if (currentImg < 0) {
        currentImg = slides.length - 1;
    }
    imgBan.style.transform = `translateX(-${currentImg * (100 / slides.length)}%)`;
}

function resetAutoSlide() {
    clearInterval(autoSlide);
    autoSlide = setInterval(() => {
        currentImg++;
        updateImg();
    }, 5000);
}

prev.addEventListener('click', () => {
    currentImg--;
    updateImg();
    resetAutoSlide();
});

next.addEventListener('click', () => {
    currentImg++;
    updateImg();
    resetAutoSlide();
});

// Initialisation
updateImg();
resetAutoSlide();
