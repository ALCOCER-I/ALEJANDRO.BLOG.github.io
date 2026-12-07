// Copiar correo al portapapeles
const copyBtn = document.getElementById('copy-email');
if (copyBtn) {
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(copyBtn.dataset.email).then(() => {
      const original = copyBtn.textContent;
      copyBtn.textContent = '¡Correo copiado!';
      setTimeout(() => {
        copyBtn.textContent = original;
      }, 2000);
    });
  });
}

// Filtrar apartados
const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('#cards-grid .card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;
    cards.forEach((card) => {
      if (filter === 'todos' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});