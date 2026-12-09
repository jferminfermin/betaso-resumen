/* Betaso Resumen · prototipo. Datos de ejemplo (no son datos reales de jugadores). */
(function () {
  const G = { Dominó: '#0059ff', Truco: '#ff7a0b', Ludo: '#00a58b', Caída: '#ae36f9' };
  const GRAD = {
    naranja: ['#a1360b', '#812e0d'], morado: ['#3e3c73', '#1f132c'], oro: ['#574203', '#2a1f00'], azul: ['#01344d', '#1c2d57'],
    verde: ['#083c1b', '#07220e'], domino: ['#0649da', '#021468'], truco: ['#cb4403', '#250c01'], ludo: ['#008c7a', '#043b35'], caida: ['#6e00a4', '#360054'],
  };
  // Íconos 24 px estilo DS (icons/lineal). Los marcados "prov." no existen en el DS: provisorios hasta tener los de Magnific.
  const I = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="#D7DAE0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const ICON = {
    dado: I('<rect x="4" y="4" width="16" height="16" rx="2.5"/><circle cx="8.5" cy="8.5" r=".9" fill="#D7DAE0"/><circle cx="15.5" cy="8.5" r=".9" fill="#D7DAE0"/><circle cx="12" cy="12" r=".9" fill="#D7DAE0"/><circle cx="8.5" cy="15.5" r=".9" fill="#D7DAE0"/><circle cx="15.5" cy="15.5" r=".9" fill="#D7DAE0"/>'),
    trofeo: I('<path d="M8 5h8v6a4 4 0 0 1-8 0z"/><path d="M8 7H5v1a3 3 0 0 0 3 3M16 7h3v1a3 3 0 0 1-3 3M12 15v4M8.5 19.5h7"/>'),
    juego: I('<path d="M7 6h10a3 3 0 0 1 3 2.6l1 7.4a1.6 1.6 0 0 1-2.7 1.3L15.6 15H8.4l-2.7 2.3A1.6 1.6 0 0 1 3 16l1-7.4A3 3 0 0 1 7 6z"/><path d="M8.5 9v3M7 10.5h3"/><circle cx="15.5" cy="10" r=".9" fill="#D7DAE0"/>'),
    reloj: I('<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l4 2"/>'),
    megafono: I('<path d="M4 10v4h3l7 4V6l-7 4z"/><path d="M17 9.5a3.5 3.5 0 0 1 0 5M19.5 7.5a6.5 6.5 0 0 1 0 9"/>'),
    cartas: I('<rect x="5" y="6" width="9" height="13" rx="1.5" transform="rotate(-10 9.5 12.5)"/><rect x="10" y="5" width="9" height="13" rx="1.5" transform="rotate(8 14.5 11.5)"/>'),
    flor: I('<circle cx="12" cy="10" r="2"/><path d="M12 8a2.5 2.5 0 1 1 2.4-3.2M14 10a2.5 2.5 0 1 1 3.2 2.4M12 12a2.5 2.5 0 1 1-2.4 3.2M10 10a2.5 2.5 0 1 1-3.2-2.4M12 12v8"/>'),
    estrella: I('<path d="M12 4l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.4 7.2 18.9l.9-5.4L4.2 9.7l5.4-.8z"/>'),
    candado: I('<rect x="5" y="10.5" width="14" height="9" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'),
    pase: I('<path d="M5 12h12M13 8l4 4-4 4"/><path d="M5 7v10"/>'),
    robar: I('<rect x="7" y="3.5" width="10" height="17" rx="2"/><path d="M7 12h10M12 6.5v2.5M10.8 7.7h2.4"/>'),
    diana: I('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".9" fill="#D7DAE0"/>'),
    nota: I('<path d="M9 17V6l10-2v11"/><circle cx="6.5" cy="17" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/>'),
  };

  const TAM = 220; // tamaño por defecto; cada vista usa el de su ilustración en Figma × 1,1 (búho: 200 en Figma → 220)
  const SLIDES = [
    { grad: 'naranja', fondo: ['Rayos', 'Naranja'], dec: ['Oro', 1, 1], ilus: 'logo', w: 170, tam: 253, kicker: 'BETASO RESUMEN', titular: 'Tu año en Betaso', numero: '2026', numCls: 'naranja', sinCuenta: true, detalle: 'Participaste, competiste y te la pasaste bien. Mira todo lo que hiciste este año.', share: false, desliza: 'Desliza para empezar' },
    { grad: 'morado', fondo: ['Ondas', 'Morado'], dec: ['Morado', 1, 0], ilus: 'calendario', tam: 220, w: 190, kicker: 'TU ANTIGÜEDAD', titular: 'Llevas en Betaso', numero: '214 días', detalle: 'Desde el 2 de mayo de 2026. ¡Ya eres de la casa!' },
    { grad: 'oro', fondo: ['Fichas', 'Azul'], dec: ['Plata', 1, 0], ilus: 'partidas', tam: 220, w: 200, kicker: 'PARTIDAS', titular: 'Este año, competiste en', numero: '1.248 partidas', detalle: '812 para competir y 436 gratis.', chips: [['Dominó', '612'], ['Truco', '318'], ['Ludo', '198'], ['Caída', '120']] },
    { grad: 'azul', fondo: ['Burbujas', 'Azul'], dec: ['Oro', 1, 0], ilus: 'reloj', tam: 176, w: 180, kicker: 'TIEMPO EN LA MESA', titular: 'Le dedicaste', numero: '186 horas', detalle: 'Es como ver 124 partidos de fútbol completos.', chips: [['Dominó', '92 h'], ['Truco', '51 h'], ['Ludo', '28 h'], ['Caída', '15 h']] },
    { grad: 'domino', fondo: ['Escenario', 'Azul'], dec: ['Plata', 1, 0], ilus: 'domino', tam: 253, w: 190, ancha: true, kicker: 'TU JUEGO FAVORITO', titular: 'Tu juego del año fue', numero: 'Dominó', detalle: 'El 49 % de tus partidas fueron de dominó.', barras: [['Dominó', 49], ['Truco', 25], ['Ludo', 16], ['Caída', 10]] },
    { grad: 'morado', fondo: ['Confeti', 'Naranja'], dec: ['Oro', 1, 1], ilus: 'medalla', tam: 188, w: 180, kicker: 'VICTORIAS', titular: 'Obtuviste', numero: '684 victorias', detalle: 'Te llevas la victoria el 55 % de las veces. ¡Respeto!', chips: [['Dominó', '58 %'], ['Truco', '51 %'], ['Ludo', '49 %'], ['Caída', '60 %']] },
    { grad: 'azul', fondo: ['Patrón', 'Azul'], dec: ['Plata', 0, 1], ilus: 'buho', tam: 220, variantes: 'horario', w: 190, wc: 220, glow: '#ffcf7a', kicker: 'CUÁNDO COMPITES', titular: 'Eres un', numero: 'Búho nocturno', detalle: 'Tu hora favorita: 11 p. m. Tu mes más activo: octubre.', meses: [20, 26, 31, 28, 40, 44, 52, 61, 70, 96, 84, 45], mesTop: 9 },
    { grad: 'oro', fondo: ['Rayos', 'Oro'], dec: ['Oro', 1, 1], ilus: 'copa', tam: 220, w: 180, kicker: 'RANKINGS', titular: 'Subiste al podio', numero: '7 veces', detalle: 'Tu mejor puesto: #1 en el ranking diario de dominó.', chips: [['Top 3 diario', '5'], ['Top 3 quincenal', '2'], ['Bienvenida', '#2']] },
    { grad: 'naranja', fondo: ['Escenario', 'Naranja'], dec: ['Bronce', 1, 0], ilus: 'torneo', tam: 220, w: 180, kicker: 'TORNEOS', titular: 'Participaste en', numero: '23 torneos', detalle: 'Fuiste campeón en 2 y llegaste al top 10 en 9.', chips: [['Campeón', '2'], ['Top 10', '9'], ['Mejor puesto', '1.º']] },
    { grad: 'oro', fondo: ['Ondas', 'Oro'], dec: ['Oro', 1, 0], ilus: 'fuego', tam: 176, glow: '#ffb35a', w: 180, kicker: 'RACHA DIARIA', titular: 'Tu racha más larga', numero: '32 días', detalle: 'Un mes entero sin faltar. ¡Eso es constancia!', chips: [['Rachas completadas', '6'], ['Giros de ruleta', '14']] },
    { grad: 'truco', fondo: ['Fichas', 'Naranja'], dec: ['Bronce', 1, 0], ilus: 'truco', tam: 231, w: 160, ancha: true, chica: true, kicker: 'TUS MOMENTOS EN TRUCO', titular: 'En la mesa de truco', stats: [['megafono', '312', 'Trucos cantados'], ['cartas', '248', 'Envidos cantados'], ['flor', '41', 'Flores'], ['estrella', '33', 'Tu mejor envido']] },
    { grad: 'domino', fondo: ['Cuadrícula', 'Azul'], dec: ['Plata', 1, 0], ilus: 'dominoMesa', tam: 253, w: 160, ancha: true, chica: true, kicker: 'TUS MOMENTOS EN DOMINÓ', titular: 'En la mesa de dominó', stats: [['candado', '58', 'Tranques'], ['pase', '1.204', 'Pases'], ['robar', '873', 'Fichas robadas'], ['trofeo', '356', 'Victorias en dominó']] },
    { grad: 'ludo', fondo: ['Burbujas', 'Verde'], dec: ['Plata', 1, 0], ilus: 'ludo', tam: 242, w: 160, ancha: true, wc: 210, glow: '#7ef0c4', chica: true, kicker: 'TUS MOMENTOS EN LUDO', titular: 'En el tablero de ludo', stats: [['diana', '286', 'Fichas comidas'], ['dado', '1.530', 'Seises sacados'], ['dado', '410', 'Dobles'], ['trofeo', '97', 'Victorias en ludo']] },
    { grad: 'caida', fondo: ['Patrón', 'Morado'], dec: ['Morado', 1, 0], ilus: 'caida', tam: 231, w: 160, ancha: true, chica: true, kicker: 'TUS MOMENTOS EN CAÍDA', titular: 'En la mesa de caída', stats: [['nota', 'Cantos', 'Tu modo favorito'], ['juego', '120', 'Partidas de caída'], ['trofeo', '72', 'Victorias en caída'], ['reloj', '15 h', 'Horas en caída']] },
    { grad: 'verde', fondo: ['Confeti', 'Verde'], dec: ['Plata', 1, 0], ilus: 'guantes', tam: 231, w: 200, kicker: 'REVANCHAS', titular: 'Pediste la revancha', numero: '96 veces', detalle: 'Y te llevaste 54 de ellas. Nunca te rindes.' },
    { grad: 'morado', fondo: ['Ondas', 'Morado'], dec: ['Morado', 1, 0], ilus: 'emoji', tam: 165, w: 190, kicker: 'TU REACCIÓN FAVORITA', titular: 'Tu emoji del año lo mandaste', numero: '1.032 veces', detalle: 'Tus rivales ya lo conocen de memoria.' },
    { grad: 'naranja', fondo: ['Escenario', 'Naranja'], dec: ['Oro', 1, 1], ilus: 'estrategia', tam: 220, variantes: 'personalidad', w: 190, kicker: 'TU PERSONALIDAD BETASO', titular: 'Eres', numero: 'El Estratega', detalle: 'Piensas cada movimiento, compites de noche y no le temes a la revancha.', chips: [[null, 'Paciente'], [null, 'Nocturno'], [null, 'Competitivo']] },
    { grad: 'naranja', fondo: ['Confeti', 'Naranja'], dec: ['Oro', 1, 1], final: true, titular: '¡Qué año, Usuario!', detalle: 'Nos vemos en 2027. Mientras tanto, la mesa te espera.',
      resumen: [['Partidas', '1.248'], ['Horas en la mesa', '186 h'], ['Victorias', '684'], ['Juego favorito', 'Dominó'], ['Mejor racha', '11 seguidas'], ['Racha diaria', '32 días'], ['Personalidad', 'El Estratega', 'oro']] },
  ];

  // Intro "Desde que llegaste" (quien lleva menos de 1 año en Betaso). En el prototipo: ?nuevo
  if (new URLSearchParams(location.search).has('nuevo')) Object.assign(SLIDES[0], { titular: 'Desde que llegaste a Betaso', numero: '87 días', sinCuenta: false, detalle: 'Llegaste hace poco y ya tienes historia. Mírala.' });

  // SOLO PROTOTIPO: tocar la imagen central de estas vistas rota entre las variantes (en el producto, el jugador ve solo la suya)
  const VARIANTES = {
    horario: [
      { ilus: 'buho', tam: 220, numero: 'Búho nocturno', detalle: 'Tu hora favorita: 11 p. m. Tu mes más activo: octubre.' },
      { ilus: 'gallo', tam: 220, numero: 'Gallo madrugador', detalle: 'Tu hora favorita: 5 a. m. Tu mes más activo: octubre.' },
      { ilus: 'turpial', tam: 220, numero: 'Turpial mañanero', detalle: 'Tu hora favorita: 10 a. m. Tu mes más activo: octubre.' },
      { ilus: 'chiguire', tam: 209, numero: 'Chigüire de la tarde', detalle: 'Tu hora favorita: 4 p. m. Tu mes más activo: octubre.' },
    ],
    personalidad: [
      { ilus: 'estrategia', tam: 220, numero: 'El Estratega', detalle: 'Piensas cada movimiento, compites de noche y no le temes a la revancha.', chips: ['Paciente', 'Nocturno', 'Competitivo'] },
      { ilus: 'paciente', tam: 198, numero: 'El Paciente', detalle: 'Te tomas tu tiempo: cada movimiento cuenta y sabes esperar tu momento.', chips: ['Estratega', 'Nocturno', 'Competitivo'] },
      { ilus: 'competitivo', tam: 209, numero: 'El Competitivo', detalle: 'Vas por todas: rankings, torneos y revanchas son lo tuyo.', chips: ['Paciente', 'Nocturno', 'Estratega'] },
      { ilus: 'nocturno', tam: 198, numero: 'El Nocturno', detalle: 'Cuando todos duermen, tú estás en la mesa.', chips: ['Paciente', 'Estratega', 'Competitivo'] },
    ],
  };

  const $ = (s, r = document) => r.querySelector(s);
  const scroller = $('#scroller'), fondos = $('#fondos'), progreso = $('#progreso');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- render ----------
  SLIDES.forEach((s, i) => {
    const u = 's' + (i + 1);
    const [c0, c1] = GRAD[s.grad];
    const f = document.createElement('div');
    f.className = 'fondo';
    f.style.background = `linear-gradient(180deg, ${c0} 0%, ${c1} 50%, #1b1d22 100%)`;
    fondos.appendChild(f);

    let k = 0;
    const t = (cls, html, extra = '') => `<p class="t ${cls}" style="--i:${k++}" ${extra}>${html}</p>`;
    let textos = '';
    if (s.kicker) textos += t('antetitulo', esc(s.kicker));
    if (s.titular) textos += t('titular', esc(s.titular));
    if (s.numero) textos += t(`numero ${s.numCls || ''}`, esc(s.numero), s.sinCuenta ? '' : 'data-cuenta');
    if (s.detalle) textos += t('detalle', esc(s.detalle));

    let extra = '';
    if (s.chips) extra += `<div class="chips t" style="--i:${k++}">${s.chips.map(([l, v]) => `<span class="chip">${l ? `<span class="l">${esc(l)}</span>` : ''}<span class="v">${esc(v)}</span></span>`).join('')}</div>`;
    if (s.barras) extra += `<div class="barras t" style="--i:${k++}">${s.barras.map(([g, p], j) => `<div class="barra"><span class="n">${g}</span><span class="pista"><span class="relleno" style="--pct:${p}%;--c:${G[g]};--i:${j}"></span></span><span class="p">${p} %</span></div>`).join('')}</div>`;
    if (s.meses) extra += `<div class="meses t" style="--i:${k++}">${s.meses.map((v, j) => `<div class="mes ${j === s.mesTop ? 'top' : ''}" style="--i:${j};--h:${Math.max(4, 56 * v / Math.max(...s.meses))}px"><div class="b"></div><span>${'EFMAMJJASOND'[j]}</span></div>`).join('')}</div>`;
    if (s.stats) extra += `<div class="stats">${s.stats.map(([ic, v, l]) => `<div class="stat t" style="--i:${k++}"><div class="cab">${ICON[ic]}<span class="v" ${/^\d/.test(v) ? 'data-cuenta' : ''}>${esc(v)}</span></div><span class="l">${esc(l)}</span></div>`).join('')}</div>`;

    const heroe = s.final
      ? `<div class="heroe"><div class="celebra">${window.celebraSVG(s.dec[0], s.dec[1], s.dec[2], u + 'c')}</div><div class="ilus"><div class="tarjeta-resumen"><h3>Mi 2026 en Betaso</h3>${s.resumen.map(([l, v, c], j) => `<div class="fila t" style="--i:${j}"><span class="l">${esc(l)}</span><span class="v ${c || ''}">${esc(v)}</span></div>`).join('')}</div></div></div>`
      : `<div class="heroe"><div class="celebra ${s.chica ? 'chica' : ''}">${window.celebraSVG(s.dec[0], s.dec[1], s.dec[2], u + 'c')}</div>${window.capasHTML(s.ilus, s.glow) ? `<div class="ilus capas${s.ancha ? ' ancha' : ''}" style="--w:${s.tam || TAM}px">${window.capasHTML(s.ilus, s.glow)}</div>` : `<div class="ilus" style="--w:${s.tam || TAM}px">${window.ilustracionSVG(s.ilus, u + 'i')}</div>`}</div>`;

    const sec = document.createElement('section');
    sec.className = 'slide' + (s.final ? ' final' : '');
    sec.setAttribute('aria-label', `Vista ${i + 1} de ${SLIDES.length}`);
    sec.innerHTML = `<div class="slide-fondo" aria-hidden="true">${window.fondoSVG(s.fondo[0], s.fondo[1], u + 'f')}</div>` + heroe + (textos ? `<div class="textos">${textos}</div>` : '') + extra;
    if (s.final) sec.querySelectorAll('.textos .t').forEach((el, j) => el.style.setProperty('--i', s.resumen.length + j));
    if (s.variantes) prepararVariantes(sec, s);
    scroller.appendChild(sec);

    const b = document.createElement('button');
    b.setAttribute('aria-label', `Ir a la vista ${i + 1}`);
    b.addEventListener('click', () => ir(i));
    progreso.appendChild(b);
  });

  function prepararVariantes(sec, s) {
    const lista = VARIANTES[s.variantes]; let n = 0;
    const ilus = sec.querySelector('.ilus'); ilus.classList.add('rota'); ilus.setAttribute('role', 'button'); ilus.setAttribute('aria-label', 'Ver otra variante (solo prototipo)');
    ilus.addEventListener('click', () => {
      n = (n + 1) % lista.length; const v = lista[n];
      ilus.innerHTML = window.capasHTML(v.ilus, s.glow); ilus.style.setProperty('--w', v.tam + 'px');
      const num = sec.querySelector('.numero'), det = sec.querySelector('.detalle'), chips = sec.querySelector('.chips');
      num.textContent = v.numero; delete num.dataset.orig; det.textContent = v.detalle;
      if (chips && v.chips) chips.innerHTML = v.chips.map((c) => `<span class="chip"><span class="v">${esc(c)}</span></span>`).join('');
      const tx = sec.querySelector('.textos');
      [ilus, tx, chips].forEach((el) => { if (!el) return; el.classList.remove('cambia'); void el.offsetWidth; el.classList.add('cambia'); });
      if (chips) chips.style.animation = 'text-in .45s var(--ease-out) both';
    });
    // precarga de las capas de las otras variantes, solo cuando la vista se acerca (ver activar)
    sec._precargar = () => { sec._precargar = null; lista.slice(1).forEach((v) => { const d = document.createElement('div'); d.innerHTML = window.capasHTML(v.ilus); d.querySelectorAll('img').forEach((im) => { const i = new Image(); i.src = im.src; }); }); };
  }

  const slides = [...scroller.children], capas = [...fondos.children], puntos = [...progreso.children];

  // ---------- contador ----------
  const fmt = (n, dec) => n.toLocaleString('es-VE', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  function contar(el) {
    if (!el.dataset.orig) el.dataset.orig = el.textContent;
    const orig = el.dataset.orig, m = orig.match(/\d[\d.]*(,\d+)?/);
    if (!m) return;
    const dec = m[1] ? m[1].length - 1 : 0;
    const fin = parseFloat(m[0].replace(/\./g, '').replace(',', '.'));
    const t0 = performance.now() + parseFloat(getComputedStyle(el.closest('.t') || el).animationDelay || 0) * 1000, dur = 1300;
    const paso = (now) => {
      const p = Math.min(1, Math.max(0, (now - t0) / dur)), e = 1 - Math.pow(1 - p, 3);
      el.textContent = orig.replace(m[0], fmt(fin * e, dec));
      if (p < 1 && el.isConnected && el.closest('.slide').classList.contains('activo')) requestAnimationFrame(paso);
      else if (p >= 1 || !el.closest('.slide').classList.contains('activo')) el.textContent = orig;
    };
    el.textContent = orig.replace(m[0], fmt(0, dec));
    requestAnimationFrame(paso);
  }

  // ---------- activación ----------
  let actual = -1;
  const temaColor = document.querySelector('meta[name=theme-color]');
  const pieNormal = $('#pie-normal'), pieFinal = $('#pie-final'), btnCompartir = $('#btn-compartir'), desliza = $('#desliza-texto');
  function activar(i) {
    if (i === actual) return;
    actual = i;
    slides.forEach((s, j) => { s.classList.toggle('activo', j === i); s.classList.toggle('cerca', Math.abs(j - i) <= 1); });
    capas.forEach((c, j) => c.classList.toggle('activo', j === i));
    const [c0, c1] = GRAD[SLIDES[i].grad];
    document.documentElement.style.setProperty('--pag-0', c0); document.documentElement.style.setProperty('--pag-1', c1);
    temaColor.setAttribute('content', c0);
    puntos.forEach((p, j) => p.classList.toggle('activo', j === i));
    const s = SLIDES[i];
    pieFinal.hidden = !s.final; pieNormal.hidden = !!s.final;
    btnCompartir.classList.toggle('oculto', s.share === false);
    desliza.textContent = s.desliza || 'Desliza para seguir';
    slides[i].querySelectorAll('[data-cuenta]').forEach(contar);
    [i - 1, i, i + 1].forEach((j) => slides[j] && slides[j]._precargar && slides[j]._precargar());
    history.replaceState(null, '', '#' + (i + 1));
  }
  const io = new IntersectionObserver((ents) => {
    ents.forEach((e) => { if (e.isIntersecting && e.intersectionRatio >= .6) activar(slides.indexOf(e.target)); });
  }, { root: scroller, threshold: [.6] });
  slides.forEach((s) => io.observe(s));

  function ir(i) { i = Math.max(0, Math.min(slides.length - 1, i)); scroller.scrollTo({ top: slides[i].offsetTop, behavior: 'smooth' }); }
  document.addEventListener('keydown', (e) => {
    if (['ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); ir(actual + 1); }
    if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); ir(actual - 1); }
  });
  $('#desliza').addEventListener('click', () => ir(actual + 1));

  // ---------- compartir ----------
  const toast = $('#toast');
  function aviso(txt) { toast.textContent = txt; toast.classList.add('ver'); clearTimeout(aviso.t); aviso.t = setTimeout(() => toast.classList.remove('ver'), 2200); }
  async function compartir(i) {
    const nn = String(i + 1).padStart(2, '0');
    const url = `compartir/${nn}.jpg`;
    const texto = '¡Mira mi Betaso Resumen 2026! 🎉';
    try {
      const blob = await fetch(url).then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); });
      const file = new File([blob], `betaso-resumen-${nn}.jpg`, { type: 'image/jpeg' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Betaso Resumen 2026', text: texto });
        return;
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      aviso('Imagen descargada. ¡Compártela en tus redes!');
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      aviso('No se pudo compartir. Intenta de nuevo.');
    }
  }
  btnCompartir.addEventListener('click', () => compartir(actual));
  $('#btn-compartir-final').addEventListener('click', () => compartir(SLIDES.length - 1));

  // ---------- inicio ----------
  const inicial = Math.max(0, Math.min(SLIDES.length - 1, (parseInt(location.hash.slice(1), 10) || 1) - 1));
  const arrancar = () => { if (inicial) slides[inicial].scrollIntoView(); activar(inicial); };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(arrancar));
})();
