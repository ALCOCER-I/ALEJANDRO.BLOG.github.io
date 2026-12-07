const yearButtons = document.querySelectorAll('.year-btn');
const yearGroups = document.querySelectorAll('#bitacora-scroll-box .year-group');
const contadorEl = document.getElementById('contador-entradas');
const scrollBox = document.getElementById('bitacora-scroll-box');
const progressBar = document.getElementById('scroll-progress-bar');

function filtrarPorAnio(anio) {
  let gruposVisibles = 0;
  let entradasVisibles = 0;

  yearGroups.forEach((group) => {
    const coincide = anio === 'todos' || group.dataset.year === anio;
    group.classList.toggle('hidden', !coincide);
    if (coincide) {
      gruposVisibles++;
      entradasVisibles += group.querySelectorAll('.entrada-personal').length;
    }
  });

  if (contadorEl) {
    if (anio === 'todos') {
      contadorEl.textContent = `${entradasVisibles} entradas · ${gruposVisibles} años`;
    } else {
      contadorEl.textContent = `Año ${anio} · ${entradasVisibles} entrada(s)`;
    }
  }

  if (scrollBox) {
    scrollBox.scrollTop = 0;
  }
}

yearButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    yearButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    filtrarPorAnio(btn.dataset.year);
  });
});

// Barra de progreso según el scroll de la caja o de la ventana
function actualizarProgresoScroll() {
  if (!progressBar) return;

  if (scrollBox && scrollBox.scrollHeight > scrollBox.clientHeight) {
    const pct = (scrollBox.scrollTop / (scrollBox.scrollHeight - scrollBox.clientHeight)) * 100;
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    return;
  }

  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pctPage = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, pctPage))}%`;
}

if (scrollBox) {
  scrollBox.addEventListener('scroll', actualizarProgresoScroll);
}
window.addEventListener('scroll', actualizarProgresoScroll);

// Imagen configurable en la franja desde data-franja-img
const bannerFranja = document.querySelector('.banner-franja');
if (bannerFranja && bannerFranja.dataset.franjaImg) {
  bannerFranja.style.backgroundImage = `url("${bannerFranja.dataset.franjaImg}")`;
}

filtrarPorAnio('todos');
actualizarProgresoScroll();