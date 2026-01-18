const cards = document.querySelectorAll('.experience-card');
const modal = document.getElementById('galleryModal');
const images = document.querySelectorAll('.modal-image');
const closeBtn = document.querySelector('.modal-close');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');

let currentIndex = 0;

function showImage(index) {
  images.forEach(img => img.classList.remove('active'));
  images[index].classList.add('active');
}

cards.forEach(card => {
  card.addEventListener('click', (e) => {
    e.preventDefault();
    // Modal desativado propositalmente
  });
});


closeBtn.addEventListener('click', () => {
  modal.classList.remove('active');
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('active');
  }
const header = document.getElementById('mainHeader');

window.addEventListener('scroll', () => {
  // Se rodar mais de 50px para baixo, adiciona o fundo escuro
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ... resto do seu código de galeria ...
});
