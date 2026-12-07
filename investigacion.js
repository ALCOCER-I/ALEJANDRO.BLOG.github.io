const tipoButtons = document.querySelectorAll('.tipo-btn');
const areaButtons = document.querySelectorAll('.area-btn');
const ordenSelect = document.getElementById('orden-fecha');
const textosBox = document.getElementById('textos-box');
const contadorEl = document.getElementById('contador-textos');
const emptyMsg = document.getElementById('empty-msg');

let tipoActivo = 'todos';
let areaActiva = 'todas';

function actualizarVista() {
  const items = Array.from(textosBox.querySelectorAll('.texto-item'));
  const orden = ordenSelect.value;

  // Ordenar por fecha (YYYY-MM-DD)
  items.sort((a, b) => {
    const fechaA = a.dataset.fecha || '';
    const fechaB = b.dataset.fecha || '';
    return orden === 'desc'
      ? fechaB.localeCompare(fechaA)
      : fechaA.localeCompare(fechaB);
  });

  let visibles = 0;
  items.forEach((item) => {
    textosBox.appendChild(item);
    const coincideTipo =
      tipoActivo === 'todos' || item.dataset.tipo === tipoActivo;
    const coincideArea =
      areaActiva === 'todas' || item.dataset.area === areaActiva;

    const mostrar = coincideTipo && coincideArea;
    item.classList.toggle('hidden', !mostrar);
    if (mostrar) visibles++;
  });

  if (contadorEl) {
    contadorEl.textContent =
      visibles === 1 ? '1 texto disponible' : `${visibles} textos disponibles`;
  }

  if (emptyMsg) {
    emptyMsg.hidden = visibles > 0;
  }
}

tipoButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    tipoButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    tipoActivo = btn.dataset.tipo;
    actualizarVista();
  });
});

areaButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    areaButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    areaActiva = btn.dataset.area;
    actualizarVista();
  });
});

if (ordenSelect) {
  ordenSelect.addEventListener('change', actualizarVista);
}

// Imagen configurable en la franja desde data-franja-img
const bannerFranja = document.querySelector('.banner-franja');
if (bannerFranja && bannerFranja.dataset.franjaImg) {
  bannerFranja.style.backgroundImage = `url("${bannerFranja.dataset.franjaImg}")`;
}

actualizarVista();
