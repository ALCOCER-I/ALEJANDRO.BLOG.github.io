const formatoButtons = document.querySelectorAll('.chip-btn');
const bloques = document.querySelectorAll('#bloques-grid .bloque-card');
const contadorEl = document.getElementById('contador-bloques');

function filtrarBloques(formato) {
  let visibles = 0;
  bloques.forEach((bloque) => {
    const coincide = formato === 'todos' || bloque.dataset.formato === formato;
    bloque.classList.toggle('hidden', !coincide);
    if (coincide) visibles++;
  });

  if (contadorEl) {
    contadorEl.textContent =
      visibles === 1 ? '1 apartado visible' : `${visibles} apartados visibles`;
  }
}

formatoButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    formatoButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    filtrarBloques(btn.dataset.formato);
  });
});

// Imagen configurable en la franja desde data-franja-img
const bannerFranja = document.querySelector('.banner-franja');
if (bannerFranja && bannerFranja.dataset.franjaImg) {
  bannerFranja.style.backgroundImage = `url("${bannerFranja.dataset.franjaImg}")`;
}

filtrarBloques('todos');