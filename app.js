// Servicios y precios: Booksy de Solo Tu, leído el 23/12/2026.
// k = palabras con las que una clienta lo buscaría.
const BOOKSY = 'https://booksy.com/es-es/182973_centro-de-estetica-y-bienestar-solo-tu_servicios-profesionales_48829_sant-feliu-de-llobregat';

const S = [
  // Manos
  ['manos','Manicura semipermanente con refuerzo','Ayuda a dar grosor a uñas quebradizas.','45 min',22,'uñas rompen quebradizas débiles finas frágiles manicura semipermanente refuerzo muerdo mordidas duren'],
  ['manos','Manicura semipermanente','Cortar, limar, retirar cutícula y esmaltado.','45 min',20,'manicura semipermanente uñas manos color duren esmalte'],
  ['manos','Manicura con esmalte tradicional','Cortar, limar, retirar cutículas y esmaltado clásico.','30 min',15,'manicura esmalte normal clásico uñas manos'],
  ['manos','Manicura sencilla, sin esmalte','Cortar, limar y arreglar cutículas.','20 min',8,'manicura sin esmalte natural cutículas uñas manos hombre'],
  ['manos','Cortar y limar','','10 min',5,'cortar limar uñas manos'],
  ['manos','Uñas artificiales, primera puesta','','1 h 30 min',45,'uñas largas artificiales acrílico gel postizas puesta'],
  ['manos','Relleno de uñas artificiales','','1 h 15 min',33,'relleno uñas artificiales largas'],
  ['manos','Decoración francesa','','10 min',4,'francesa decoración uñas'],
  ['manos','Decoración sencilla','Desde 1 €.','5 min',1,'decoración nail art dibujo uñas',true],
  ['manos','Reconstrucción de una uña artificial','','10 min',3,'rota reconstrucción uña artificial'],
  ['manos','Retirar esmalte semipermanente','Cortar, limar y retirar esmalte.','15 min',8,'retirar quitar semipermanente esmalte'],
  ['manos','Retirar uñas artificiales','Cortar, limar y retirar esmalte.','25 min',14,'retirar quitar artificiales'],
  // Pies
  ['pies','Pedicura semipermanente','Cortar, limar, retirar cutículas, suavizar talones, exfoliante y esmaltado semipermanente.','45 min',27,'pedicura pies semipermanente verano sandalias talones color secos'],
  ['pies','Pedicura con esmalte tradicional','Cortar, limar, suavizar talones, retirar cutículas, esmaltado clásico y exfoliar.','30 min',18,'pedicura pies esmalte talones secos'],
  ['pies','Pedicura sencilla','Cortar, limar, suavizar talones, retirar cutículas y exfoliar. No incluye esmaltado.','20 min',14,'pedicura pies talones duros asperezas secos sin esmalte'],
  ['pies','Pedicura infantil, sin esmalte (3 a 10 años)','','20 min',10,'niños niña infantil pedicura pies'],
  ['pies','Decoración francesa','','10 min',4,'francesa pies decoración'],
  // Mirada
  ['mirada','Hilo de cejas','El más reservado.','10 min',7,'cejas hilo diseño forma depilar arreglar'],
  ['mirada','Lifting de pestañas con tinte','Curvatura y efecto rímel.','45 min',30,'pestañas lifting rímel curvar rizar tinte mirada'],
  ['mirada','Lifting de pestañas sin tinte','','35 min',24,'pestañas lifting curvar rizar'],
  ['mirada','Tinte de pestañas','','10 min',6,'pestañas tinte color'],
  ['mirada','Tinte de cejas','','10 min',6,'cejas tinte color rellenar'],
  // Piel
  ['piel','Radiofrecuencia facial','Estimula colágeno y elastina para recuperar firmeza.','1 h',38,'flacidez firmeza arrugas colágeno radiofrecuencia cara descolgada'],
  ['piel','Bono de 4 sesiones de radiofrecuencia facial','Una sesión a la semana, caduca en un mes.','1 h',114,'bono radiofrecuencia flacidez firmeza'],
  ['piel','Higiene facial','','1 h',28,'facial higiene limpieza cutis puntos negros poros piel primera'],
  ['piel','Higiene Hidrafacial','Higiene facial profunda con tratamiento personalizado según tu tipo de piel.','1 h 10 min',44,'facial higiene hidrafacial profunda limpieza piel seca grasa poros'],
  ['piel','Dermapen iluminador e hidratante','Piel más hidratada, luminosa y jugosa.','1 h',44,'dermapen hidratar seca apagada luminosa piel'],
  ['piel','Dermapen despigmentante','Ayuda a difuminar manchas, unifica el tono y estimula colágeno.','1 h',45,'manchas sol tono despigmentante dermapen'],
  ['piel','Dermapen para líneas de expresión','Atenúa líneas de expresión y redensifica la piel.','1 h',45,'arrugas líneas expresión dermapen firmeza'],
  ['piel','Hidratación de labios con Dermapen','Labios más suaves, firmes y luminosos.','40 min',55,'labios hidratar secos dermapen'],
  ['piel','Tratamiento de imperfecciones de acné','Ayuda a rellenar cicatrices de acné, unifica el tono y cierra poros.','1 h',48,'acné granos marcas cicatrices poros dilatados'],
  ['piel','Peeling con punta de diamante','Renovación celular: elimina células muertas, ayuda a difuminar pequeñas manchas y mejora la textura.','1 h',40,'manchas textura peeling diamante apagada renovar piel'],
  ['piel','Peeling químico','Efecto piel de porcelana: elimina células muertas, ayuda a difuminar manchas y da luz.','40 min',32,'manchas peeling químico luminosa apagada piel'],
  ['piel','Maderoterapia facial','Efecto lifting natural, ayuda al drenaje y reduce tensión.','1 h',40,'lifting natural maderoterapia hinchazón tensión cara'],
  ['piel','Fotorrejuvenecimiento','Fechas concretas: consulta disponibilidad en Booksy.','45 min',100,'fotorrejuvenecimiento manchas rojeces ipl'],
  // Cuerpo
  ['cuerpo','Presoterapia','Alivia piernas cansadas y elimina retención de líquidos.','30 min',20,'piernas cansadas pesadas hinchadas retención líquidos presoterapia circulación'],
  ['cuerpo','Bono de 5 sesiones de presoterapia','Caduca en 3 meses.','30 min',90,'bono presoterapia piernas cansadas retención'],
  ['cuerpo','Bono de 10 sesiones de presoterapia','Caduca en 5 meses.','30 min',180,'bono presoterapia piernas cansadas retención'],
  ['cuerpo','Masaje drenante con vendas frías','Para piernas cansadas, edemas y arañas vasculares; también después de entrenar.','1 h',60,'piernas cansadas pesadas varices arañas vasculares vendas frías drenante deporte'],
  ['cuerpo','Drenaje linfático manual','','1 h',50,'drenaje linfático retención hinchazón piernas'],
  ['cuerpo','Cavitación y presoterapia','Grasa localizada, celulitis y retención de líquidos.','1 h',45,'grasa localizada barriga tripa cavitación celulitis figura'],
  ['cuerpo','Vacumterapia y presoterapia','Mejora la celulitis y activa la circulación.','1 h',45,'celulitis piel de naranja vacum circulación'],
  ['cuerpo','Radiofrecuencia corporal','Flacidez y piel de naranja: piel más firme y tersa.','45 min',45,'flacidez firmeza piel de naranja celulitis radiofrecuencia cuerpo'],
  ['cuerpo','Maderoterapia','Ayuda a romper nódulos de grasa, da firmeza y reduce la retención.','45 min',65,'maderoterapia celulitis grasa firmeza retención'],
  ['cuerpo','Peeling manual con envoltura corporal','Exfoliación, envoltura reafirmante y masaje relajante.','1 h 15 min',60,'exfoliación peeling corporal envoltura suave piel regalo'],
  // Masajes
  ['masajes','Masaje de 30 minutos','','40 min',25,'masaje relajante desconectar espalda contracturas estrés'],
  ['masajes','Masaje de 40 minutos','','50 min',35,'masaje relajante desconectar espalda contracturas estrés regalo'],
  ['masajes','Masaje de 60 minutos','','1 h 10 min',45,'masaje relajante desconectar espalda contracturas estrés regalo'],
];

// Depilación: zona, cera, láser (y hilo donde lo hay)
const D = [
  ['Cejas o entrecejo',7,16,7],['Labio',5,16,5],['Mentón',6,16,5],['Patillas',null,16,null],['Contorno facial',10,42,12],
  ['Axilas',7,16,null],['Línea alba',5,16,null],['Ingle bikini',8,16,null],['Ingle brasileña',12,42,null],['Pubis completo',16,58,null],
  ['Zona perianal',6,16,null],['Glúteos',8,42,null],['Medios brazos',12,42,null],['Brazos completos',17,58,null],
  ['Pecho completo',18,58,null],['Espalda completa',18,58,null],['Medias piernas',14,42,null],['Piernas completas',18,58,null],
];

// Guía: lo que preocupa → por dónde empezar (frases en voz de Paula; ella las revisa)
const G = [
  {t:'Noto la cara con menos firmeza', q:'firmeza', s:'Radiofrecuencia facial', n:'Estimula colágeno y elastina para recuperar firmeza. Si vas a venir cada semana, hay bono de 4 sesiones.'},
  {t:'Nunca me he hecho un facial', q:'higiene', s:'Higiene facial', n:'La base de todo: limpieza a fondo y vemos juntas qué necesita tu piel.'},
  {t:'Tengo manchas en la cara', q:'manchas', s:'Dermapen despigmentante', n:'Ayuda a difuminar las manchas y a unificar el tono. Si son pequeñas, puedes empezar por el peeling con punta de diamante.'},
  {t:'Noto celulitis o flacidez', q:'celulitis', s:'Vacumterapia y presoterapia', n:'Para la piel de naranja. Si lo que notas es flacidez, la radiofrecuencia corporal.'},
  {t:'Las piernas cansadas al final del día', q:'piernas cansadas', s:'Presoterapia', n:'Media hora y las piernas salen ligeras. Si vienes a menudo, el bono te sale mejor.'},
  {t:'Necesito desconectar un rato', q:'masaje', s:'Masaje de 40 minutos', n:'El que más se regala.'},
  {t:'Quiero quitarme el vello sin pensarlo cada mes', q:'depilación', s:null, n:'En la tabla tienes hilo, cera y láser en la misma fila, para que compares lo que cuesta cada uno.'},
  {t:'No sé qué forma darle a mis cejas', q:'cejas', s:'Hilo de cejas', n:'Es lo que más me reserváis. Diez minutos, y si quieres más intensidad, se suma el tinte.'},
  {t:'Quiero pestañas sin rímel', q:'pestañas', s:'Lifting de pestañas con tinte', n:'Curvatura y color para unas semanas sin tocar el rímel.'},
  {t:'Se me rompen las uñas', q:'quebradizas', s:'Manicura semipermanente con refuerzo', n:'El refuerzo le da grosor a la uña mientras crece. Si te las muerdes, también es por aquí.'},
];
const GRUPO = {manos:'Manos', pies:'Pies', mirada:'Cejas y pestañas', piel:'Facial', depi:'Depilación', cuerpo:'Corporal', masajes:'Masajes'};

const eur = n => n.toLocaleString('es-ES') + ' €';
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
// Buscador: entiende frases enteras ("tengo manchas en la cara")
const VACIAS = new Set(('a al algo algun alguna ahi ahora aqui asi aun aunque ayuda ayudar ayudas bastante bien buenas buenos busco cada casi como con cosa creo cual cuando cuanto cuesta da dan dar darle de deja del demasiado desde dia dias donde dos e el ella en entre era es esa ese eso esta estan estar estas este esto estos estoy final fue gracias gusta gustaria ha haber hace hacer hacerme hacia han hasta hay haces he hecho hola hoy igual ir la las le les lo los mal mas me mejor mejorar menos mi mia mio mis mes mismo mucha muchas mucho muchos muy nada necesito ni no noto nos nota notan nunca o os otra otro para parece pero poco poca por porque pone ponen precio problema problemas pues puede puedes puedo que quiero quisiera quitar quitarme quitarse rato recomiendas salen sale salido se ser servicio si siempre siento sin sobre solo son soy su sus tal tambien tan tanto te tengo tenia tener ti tiene tienes todo todos toda todas tratamiento tratamientos tu tus un una uno va vale van veo ver ves vez voy y ya yo').split(' '));
// Dicen dónde, no qué: acotan si pueden, pero no dejan la búsqueda a cero
const ZONAS = new Set(['cara','rostro','cuerpo','piel','espalda','pierna','piernas','mano','manos','pie','pies']);
const ZONA_DE = {piel:'cara rostro', cuerpo:'cuerpo', manos:'manos', pies:'pies', masajes:'duele duelen dolor cargada cuerpo'};
const VELLO_CARA = ['Cejas o entrecejo','Labio','Mentón','Patillas','Contorno facial'];
// Raíz sencilla: manchas/mancha, rompe/rompen, cansadas/cansado
const raiz = w => { if (w.length > 4) w = w.replace(/(s|n)$/, ''); return w.length > 4 ? w.replace(/[aeo]$/, '') : w; };
const encaja = (k, w) => { const x = raiz(w); return (' ' + k).includes(' ' + x) || (x.length > 5 && k.includes(x)); };

function entiende(q){
  // La ñ se mira antes de quitar acentos: "una" no es "uña"
  const tokens = q.toLowerCase().normalize('NFC').split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  let ps = [...new Set(tokens.filter(w => w.includes('ñ') || !VACIAS.has(norm(w))))];
  if (ps.length > 1) ps = ps.filter(w => w !== 'unas');
  ps = ps.map(norm).filter(w => w.length > 2);
  const filas = $$('[data-grupo] .fila');
  // A medio escribir ("ten…" de "tengo") todavía no cuenta
  const ult = ps[ps.length - 1];
  if (ult && /\p{L}$/u.test(q) && !filas.some(f => encaja(f.dataset.k, ult)) && [...VACIAS].some(v => v.startsWith(ult))) ps.pop();
  if (!ps.length) return {hay: false, ok: () => true};
  const conocidas = ps.filter(w => filas.some(f => encaja(f.dataset.k, w)));
  const todas = ws => f => ws.every(w => encaja(f.dataset.k, w));
  if (!conocidas.length) return {hay: true, ok: () => false};
  if (filas.some(todas(conocidas))) return {hay: true, ok: todas(conocidas), aprox: conocidas.length < ps.length};
  // Nada lo cumple todo: manda lo que preocupa, no la zona
  const claves = conocidas.filter(w => !ZONAS.has(w)), ws = claves.length ? claves : conocidas;
  const puntos = f => ws.filter(w => encaja(f.dataset.k, w)).length;
  const max = Math.max(...filas.map(puntos));
  return {hay: true, ok: f => puntos(f) === max, aprox: true};
}
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)');

function render(){
  $$('[data-grupo]').forEach(g => {
    const ul = $('.filas', g);
    if (!ul) return;
    S.filter(s => s[0] === g.dataset.grupo).forEach(s => {
      const li = document.createElement('li');
      li.className = 'fila';
      li.dataset.k = norm(s[1] + ' ' + s[2] + ' ' + s[5] + ' ' + (ZONA_DE[s[0]] || ''));
      li.dataset.nombre = s[1];
      li.style.setProperty('--n', ul.children.length);
      li.innerHTML = `<button type="button" class="fila-boton" aria-expanded="false"><span class="fila-txt"><span class="fila-nom">${s[1]}</span><span class="fila-marca">Por aquí empezaría</span></span><span class="fila-dur">${s[3]}</span><span class="fila-pre">${s[6] ? 'desde ' : ''}${eur(s[4])}</span><span class="fila-mas" aria-hidden="true"></span></button><div class="fila-abre"><div>${s[2] ? `<p>${s[2]}</p>` : ''}<a class="subrayado" href="${BOOKSY}" rel="noopener">Pedir esta cita en Booksy →</a></div></div>`;
      ul.appendChild(li);
    });
  });
  const tb = $('#tabla-depi tbody');
  const no = '<span class="no" aria-label="No se hace">—</span>';
  D.forEach(d => {
    const tr = document.createElement('tr');
    tr.className = 'fila';
    tr.dataset.k = norm('depilacion depilar vello pelo laser cera hilo para siempre ' + d[0] + (VELLO_CARA.includes(d[0]) ? ' cara rostro' : ''));
    tr.innerHTML = `<th scope="row">${d[0]}</th><td>${d[3] ? eur(d[3]) : no}</td><td>${d[1] ? eur(d[1]) : no}</td><td>${eur(d[2])}</td>`;
    tb.appendChild(tr);
  });
  // Frases de la guía, con cuántas opciones encuentra cada una en la carta
  const ol = $('.frases');
  G.forEach((g, i) => {
    const n = filtrar(g.q, null, true, true);
    const li = document.createElement('li');
    li.innerHTML = `<button type="button" class="frase" aria-expanded="false" aria-controls="sug-${i}" data-i="${i}"><q>${g.t}</q><span>${n.grupos.map(x => GRUPO[x]).join(', ')} · ${n.total} ${n.total === 1 ? 'opción' : 'opciones'}</span></button><div class="sug" id="sug-${i}" hidden></div>`;
    ol.appendChild(li);
  });
}

// Índice de la carta: un grupo cada vez
function elige(id, sinAnim){
  const carta = $('#carta'); carta.dataset.activo = id;
  $$('.indice button').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === id));
  const ind = $('.indice'), act = $('.indice button[aria-pressed="true"]');
  if (ind && act && ind.scrollWidth > ind.clientWidth) ind.scrollTo({ left: act.offsetLeft - ind.offsetLeft - (ind.clientWidth - act.offsetWidth) / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  $$('#carta [data-grupo]').forEach(g => {
    const si = g.dataset.grupo === id;
    g.classList.toggle('activo', si);
    if (si && !sinAnim) { g.classList.remove('cambia'); void g.offsetWidth; g.classList.add('cambia'); $$('[data-anim]', g).forEach(el => el.classList.add('visto')); }
  });
}

// Filtra la carta. Con soloContar no toca la página.
function filtrar(q, sugerencia, soloContar, todos){
  const limpia = x => norm(x).replace(/[^a-z0-9]+/g, ' ').trim();
  const g = G.find(g => limpia(g.t) === limpia(q)); // una de las frases, escrita a mano
  if (g && !sugerencia) sugerencia = g.s;
  const {hay, ok: vale, aprox} = entiende(g ? g.q : q);
  let total = 0; const grupos = [];
  $$('[data-grupo]').forEach(g => {
    let n = 0;
    $$('.fila', g).forEach(f => {
      const ok = vale(f);
      if (!soloContar) {
        if (ok && f.hidden) { f.classList.remove('entra'); void f.offsetWidth; f.classList.add('entra'); }
        f.hidden = !ok;
        f.classList.toggle('es-sugerida', !!sugerencia && f.dataset.nombre === sugerencia);
      }
      if (ok) n++;
    });
    if (!soloContar) g.hidden = n === 0;
    if (n && hay) grupos.push(g.dataset.grupo);
    total += n;
  });
  if (soloContar) return {total, grupos};
  const carta = $('#carta');
  carta.dataset.modo = hay ? 'busca' : 'grupo';
  if (!hay) elige(carta.dataset.activo || 'piel', true);
  const r = $('.resultado');
  r.textContent = hay ? (total ? aprox ? `Lo más parecido a «${q.trim()}»: ${total} ${total === 1 ? 'servicio' : 'servicios'}` : `${total} ${total === 1 ? 'servicio encaja' : 'servicios encajan'} con «${q.trim()}»` : `Con «${q.trim()}» no encuentro nada. Prueba con otra palabra o pregúntame en Booksy.`) : '';
  $('.ver-todo').hidden = !hay;
  $('.limpiar').hidden = !q.trim();
  return {total, grupos};
}

function cerrarFrases(){
  $$('.frase').forEach(b => { b.setAttribute('aria-expanded', 'false'); const s = b.nextElementSibling; s.hidden = true; s.classList.remove('abierta'); });
}

function abrir(i){
  const g = G[i], b = $(`.frase[data-i="${i}"]`), box = b.nextElementSibling;
  const yaAbierta = b.getAttribute('aria-expanded') === 'true';
  cerrarFrases();
  if (yaAbierta) { $('#busca').value = ''; filtrar(''); return; }
  const s = g.s ? S.find(x => x[1] === g.s) : null;
  box.innerHTML = `<p class="sug-pre">Para empezar, te recomendaría</p>
    <p class="sug-nom">${s ? s[1] : 'Hilo, cera o láser'}</p>
    <p class="sug-dato">${s ? `${eur(s[4])} · ${s[3]}` : 'Desde 5 €'}</p>
    <p class="sug-nota">${g.n}</p>
    <p class="sug-acc"><a class="pastilla oscura" href="${BOOKSY}" rel="noopener">Pedir cita en Booksy <b>→</b></a><a class="subrayado" href="#carta">Ver lo que encaja en la carta</a></p>`;
  box.hidden = false;
  b.setAttribute('aria-expanded', 'true');
  requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('abierta')));
  $('#busca').value = g.q;
  filtrar(g.q, g.s);
}

document.addEventListener('DOMContentLoaded', () => {
  render();
  const ind = $('.indice');
  $$('#carta [data-grupo]').forEach(g => {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.g = g.dataset.grupo;
    b.innerHTML = `${GRUPO[g.dataset.grupo]}<sup>${$$('.fila', g).length}</sup>`;
    ind.appendChild(b);
  });
  ind.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if ($('#carta').dataset.modo === 'busca') { $('#busca').value = ''; cerrarFrases(); filtrar(''); } elige(b.dataset.g); });
  $('#carta').dataset.modo = 'grupo'; elige('piel', true);
  // Enlace directo a un grupo desde otra página: index.html#cuerpo
  const destino = location.hash && $('#carta [data-grupo]' + location.hash);
  if (destino) { elige(destino.dataset.grupo, true); requestAnimationFrame(() => $('#carta').scrollIntoView({behavior: 'instant'})); }
  $('#carta').addEventListener('click', e => {
    const b = e.target.closest('.fila-boton'); if (!b) return;
    const abierta = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', !abierta); b.parentElement.classList.toggle('abierta', !abierta);
  });
  document.addEventListener('click', e => {
    const l = e.target.closest('a[data-ir]'); if (!l) return;
    if ($('#carta').dataset.modo === 'busca') { $('#busca').value = ''; cerrarFrases(); filtrar(''); }
    elige(l.dataset.ir);
  });
  const input = $('#busca');
  input.addEventListener('input', () => { cerrarFrases(); filtrar(input.value); });
  $('.frases').addEventListener('click', e => { const b = e.target.closest('.frase'); if (b) abrir(b.dataset.i); });
  const limpiar = () => { input.value = ''; cerrarFrases(); filtrar(''); };
  $('.limpiar').addEventListener('click', () => { limpiar(); input.focus(); });
  $('.ver-todo').addEventListener('click', limpiar);

  // Menú a pantalla completa
  const menu = $('#menu'), boton = $('.menu-boton');
  const ponMenu = abierto => {
    menu.hidden = false;
    boton.setAttribute('aria-expanded', abierto);
    boton.querySelector('.sr').textContent = abierto ? 'Cerrar menú' : 'Menú';
    document.documentElement.classList.toggle('con-menu', abierto);
    requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.toggle('abierto', abierto)));
    if (!abierto) setTimeout(() => { if (!menu.classList.contains('abierto')) menu.hidden = true; }, quieto.matches ? 0 : 700);
  };
  boton.addEventListener('click', () => ponMenu(boton.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => { if (e.target.closest('a')) ponMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') { ponMenu(false); boton.focus(); } });

  // Horario de hoy
  const h = ['Hoy domingo, cerrado','Hoy de 10 a 14 y de 16 a 20 h','Hoy de 10 a 14 y de 16 a 20 h','Hoy de 10 a 14 y de 16 a 20 h','Hoy de 10 a 14 y de 16 a 20 h','Hoy de 10 a 14 y de 16 a 20 h','Hoy sábado, de 9 a 13 h'];
  $$('.hoy').forEach(el => el.textContent = h[new Date().getDay()]);

  // Cabecera que se esconde al bajar y barra móvil que aparece pasada la portada
  const cab = $('.cab'), barra = $('.barra'), portada = $('.portada');
  let y0 = scrollY, pendiente = false;
  const alScroll = () => {
    const y = scrollY;
    // Con el índice de la carta pegado arriba, la cabecera no vuelve: lo taparía
    const pegado = ind.getBoundingClientRect().top < 90 && ind.parentElement.getBoundingClientRect().bottom > 90;
    cab.classList.toggle('oculta', (pegado || (y > y0 && y > 160)) && boton.getAttribute('aria-expanded') !== 'true');
    barra.classList.toggle('visible', y > portada.offsetHeight * .6);
    y0 = y; pendiente = false;
  };
  addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(alScroll); } }, {passive: true});
  alScroll();

  // Lo que se descubre al entrar en pantalla
  const marca = (sel, tipo) => $$(sel).forEach(el => el.dataset.anim = tipo);
  marca('.bloque .alta, .bloque .peque > div, .pares figure, .grupo figure > div', 'foto');
  marca('.visita-dcha > div, .op-total', 'titulo');
  marca('.bloque h2, .guia h2, .carta h2, .opiniones h2, .visita h2, .grupo h3', 'titulo');
  const vistos = $$('[data-anim], .datos, .frases');
  if ('IntersectionObserver' in window && !quieto.matches) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -12% 0px'});
    vistos.forEach(el => io.observe(el));
    // El observador no ve una foto recortada entera dentro de la columna fija: se mide también al hacer scroll
    let midiendo = false;
    const mide = () => { midiendo = false; vistos.forEach(el => { if (el.classList.contains('visto')) return; const r = el.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight * .88) { el.classList.add('visto'); io.unobserve(el); } }); };
    addEventListener('scroll', () => { if (!midiendo) { midiendo = true; requestAnimationFrame(mide); } }, {passive: true});
  } else vistos.forEach(el => el.classList.add('visto'));
  // Al ir a la carta desde la guía, el grupo filtrado ya se ve
  document.addEventListener('click', e => { if (e.target.closest('a[href="#carta"]')) $$('#carta [data-anim]').forEach(el => el.classList.add('visto')); });

  // El arco (de Venetian): sube estrecho y redondo y se abre hasta casi el ancho mientras entra
  const envoltura = $('.envoltura'), arco = $('#arco'), fondo = $('.arco-fondo'), foto = $('.ventana img');
  const ease = t => 1 - Math.pow(1 - t, 3);
  let pend = false;
  const pinta = () => {
    pend = false;
    const movil = innerWidth <= 760, r = arco.getBoundingClientRect(), hv = innerHeight;
    const p = ease(Math.min(1, Math.max(0, (hv - r.top) / (hv * 1.05))));
    const i0 = movil ? 17 : 33, i = i0 * (1 - p);
    fondo.style.setProperty('--i', i.toFixed(3) + '%');
    fondo.style.setProperty('--r', ((100 - 2 * i) / 2 * (movil ? .9 : .62)).toFixed(3) + 'vw');
    foto.style.setProperty('--z', (1.3 - .3 * p).toFixed(4));
    fondo.style.setProperty('--y', ((1 - p) * 60).toFixed(1) + 'px');
    fondo.style.setProperty('--o', (.35 + .65 * p).toFixed(3));
    envoltura.style.setProperty('--p', p.toFixed(3));
  };
  const activa = () => {
    if (quieto.matches) { fondo.style.removeProperty('--i'); fondo.style.removeProperty('--r'); foto.style.removeProperty('--z'); return; }
    pinta();
  };
  addEventListener('scroll', () => { if (!pend && !quieto.matches) { pend = true; requestAnimationFrame(pinta); } }, {passive: true});
  addEventListener('resize', activa);
  activa();
});
