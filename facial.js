const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)');

// Menú a pantalla completa (igual que en la portada)
const menu = $('#menu'), boton = $('.menu-boton');
const abierto = () => boton.getAttribute('aria-expanded') === 'true';
const ponMenu = si => {
  menu.hidden = false;
  boton.setAttribute('aria-expanded', si);
  $('.sr', boton).textContent = si ? 'Cerrar menú' : 'Menú';
  document.documentElement.classList.toggle('con-menu', si);
  requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.toggle('abierto', si)));
  if (!si) setTimeout(() => { if (!abierto()) menu.hidden = true; }, quieto.matches ? 0 : 700);
};
boton.addEventListener('click', () => ponMenu(!abierto()));
menu.addEventListener('click', e => { if (e.target.closest('a')) ponMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && abierto()) { ponMenu(false); boton.focus(); } });
const d = new Date().getDay();
$$('.hoy').forEach(el => el.textContent = d === 0 ? 'Hoy domingo, cerrado' : d === 6 ? 'Hoy sábado, de 9 a 13 h' : 'Hoy de 10 a 14 y de 16 a 20 h');

// Sesión o bono, y para qué quieres el Dermapen
const elige = (caja, clave) => $$('button[data-' + clave + ']', caja).forEach(b => b.addEventListener('click', () => {
  $$('button[data-' + clave + ']', caja).forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('.op', caja).forEach(o => o.classList.toggle('activa', o.dataset[clave] === b.dataset[clave]));
  const foto = $('.derma-foto', caja); if (foto) foto.dataset.n = b.dataset.n;
}));
elige($('.radio'), 'v');
elige($('.derma'), 'n');

// Cabecera, barra móvil y foto de portada con el scroll
const cab = $('.cab'), barra = $('.barra'), portada = $('.f-portada');
let y0 = scrollY, pend = false;
const mueve = () => {
  const y = scrollY, alto = portada.offsetHeight;
  cab.classList.toggle('oculta', y > y0 && y > 160 && !abierto());
  barra.classList.toggle('visible', y > alto * .6);
  if (!quieto.matches) portada.style.setProperty('--p', Math.min(1, y / alto).toFixed(3));
  y0 = y; pend = false;
};
addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(mueve); } }, {passive: true});
mueve();

$$('.visita h2').forEach(el => el.dataset.anim = 'titulo');
const vistos = $$('[data-anim]');
const mide = () => vistos.forEach(el => { const r = el.getBoundingClientRect(); if (quieto.matches || r.top < innerHeight * .88) el.classList.add('visto'); });
addEventListener('scroll', mide, {passive: true}); addEventListener('resize', mide); mide();
