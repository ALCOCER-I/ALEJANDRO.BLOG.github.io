const materiaButtons = document.querySelectorAll('.chip-btn');
const ordenSelect = document.getElementById('orden-fecha');
const pdfBox = document.getElementById('pdf-box');
const contadorEl = document.getElementById('contador-pdfs');
const emptyMsg = document.getElementById('empty-msg');

let materiaActiva = 'todas';

function actualizarVista() {
  const items = Array.from(pdfBox.querySelectorAll('.pdf-item'));
  const orden = ordenSelect.value;

  // Ordenar por atributo data-fecha (YYYY-MM-DD)
  items.sort((a, b) => {
    const fechaA = a.dataset.fecha || '';
    const fechaB = b.dataset.fecha || '';
    return orden === 'desc'
      ? fechaB.localeCompare(fechaA)
      : fechaA.localeCompare(fechaB);
  });

  // Reinsertar en el orden elegido y filtrar por materia
  let visibles = 0;
  items.forEach((item) => {
    pdfBox.appendChild(item);
    const coincide =
      materiaActiva === 'todas' || item.dataset.materia === materiaActiva;
    item.classList.toggle('hidden', !coincide);
    if (coincide) visibles++;
  });

  if (contadorEl) {
    contadorEl.textContent =
      visibles === 1 ? '1 PDF disponible' : `${visibles} PDFs disponibles`;
  }

  if (emptyMsg) {
    emptyMsg.hidden = visibles > 0;
  }
}

materiaButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    materiaButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    materiaActiva = btn.dataset.materia;
    actualizarVista();
  });
});

if (ordenSelect) {
  ordenSelect.addEventListener('change', actualizarVista);
}

// Cargar imagen de fondo de la franja desde data-franja-img
const bannerFranja = document.querySelector('.banner-franja');
if (bannerFranja && bannerFranja.dataset.franjaImg) {
  bannerFranja.style.backgroundImage = `url("${bannerFranja.dataset.franjaImg}")`;
}

// Orden inicial al cargar
actualizarVista();