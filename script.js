document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.carrossel-slide');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  let currentIndex = 0;

  function showSlide(index) {
    // Ajusta índice para ciclo infinito
    if (index < 0) {
      currentIndex = slides.length - 1;
    } else if (index >= slides.length) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }

    // Esconde todos os slides
    slides.forEach(slide => slide.classList.remove('active'));

    // Mostra o slide atual
    slides[currentIndex].classList.add('active');
  }

  // Eventos dos botões
  prevBtn.addEventListener('click', () => {
    showSlide(currentIndex - 1);
  });

  nextBtn.addEventListener('click', () => {
    showSlide(currentIndex + 1);
  });

  // Inicializa o carrossel
  showSlide(currentIndex);
});
