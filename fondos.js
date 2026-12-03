/* Betaso Resumen · fondos animados (SVG + CSS).
   8 estilos = los del componente Figma "Resumen / Fondo (8 estilos)". */
(function () {
  const W = 375, H = 675, CX = 187.5, CY = 230;
  const COL = {
    Naranja: ['#ff9833', '#edbf30'],
    Oro: ['#f1cd5c', '#ff9833'],
    Morado: ['#7b7cd9', '#b7c0ee'],
    Azul: ['#2b9ed8', '#7b7cd9'],
    Verde: ['#3bb267', '#f1cd5c'],
  };
  let seed = 1;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const f1 = (n) => Math.round(n * 10) / 10;
  const star4 = (x, y, s) => `M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z`;

  function defs(u, A, B) {
    const rg = (id, c, a) => `<radialGradient id="${u}-${id}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
    return `<defs>${rg('ga', A, .55)}${rg('ga2', A, .3)}${rg('gb', B, .35)}${rg('gw', '#ffffff', .5)}${rg('bk', B, .9)}
      <radialGradient id="${u}-ray" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${A}" stop-opacity="1"/><stop offset=".5" stop-color="${A}" stop-opacity=".3"/><stop offset="1" stop-color="${A}" stop-opacity="0"/></radialGradient>
      <linearGradient id="${u}-vig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1d22" stop-opacity="0"/><stop offset="1" stop-color="#1b1d22" stop-opacity=".75"/></linearGradient>
      <linearGradient id="${u}-haz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="${u}-wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${A}" stop-opacity=".42"/><stop offset="1" stop-color="${A}" stop-opacity="0"/></linearGradient>
      <linearGradient id="${u}-wb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${B}" stop-opacity=".32"/><stop offset="1" stop-color="${B}" stop-opacity="0"/></linearGradient>
      <linearGradient id="${u}-wt" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${B}" stop-opacity=".28"/><stop offset="1" stop-color="${B}" stop-opacity="0"/></linearGradient>
      <linearGradient id="${u}-cono" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="${u}-conoB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${B}" stop-opacity=".34"/><stop offset="1" stop-color="${B}" stop-opacity="0"/></linearGradient>
      <linearGradient id="${u}-sol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${A}" stop-opacity=".65"/><stop offset="1" stop-color="${B}" stop-opacity=".12"/></linearGradient>
      <linearGradient id="${u}-telonL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1b1d22" stop-opacity=".6"/><stop offset="1" stop-color="#1b1d22" stop-opacity="0"/></linearGradient>
      <linearGradient id="${u}-telonR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#1b1d22" stop-opacity=".6"/><stop offset="1" stop-color="#1b1d22" stop-opacity="0"/></linearGradient>
      <linearGradient id="${u}-piso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${A}" stop-opacity=".22"/><stop offset="1" stop-color="${A}" stop-opacity="0"/></linearGradient>
    </defs>`;
  }
  const e = (d, inner) => `<g class="e" style="--d:${d}s">${inner}</g>`;
  const vignette = (u) => `<rect x="0" y="${H - 340}" width="${W}" height="340" fill="url(#${u}-vig)"/>`;

  // patrón del isotipo que baja sin fin (periodo = 2 filas)
  // Separa el SVG en dos para meter capas HTML en medio (mismo orden de dibujo que antes)
  const CORTE = '<!--corte-->';
  // Patrón de logos y rayos del estilo Rayos como capas HTML: el teléfono solo los mueve, no los redibuja.
  const tileLogos = (size, gap) => {
    const sc = (size / 77).toFixed(4);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${gap}" height="${gap * 2}" viewBox="0 0 ${gap} ${gap * 2}"><g fill="#fff"><path transform="translate(10 0) scale(${sc})" d="${window.ISO_PATH}"/><path transform="translate(${10 + gap / 2} ${gap}) scale(${sc})" d="${window.ISO_PATH}"/></g></svg>`;
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  };
  const rayosHTML = (A) => {
    const gap = 64, tw = gap / W * 100, th = gap * 2 / H * 100, alto = 100 + th * 2;
    return `<div class="e focos-e" style="--d:.1s"><div class="focos">
      <div class="patron-html" style="opacity:.06;top:${-th * 2}%;height:${alto}%;background-image:${tileLogos(22, gap)};background-size:${tw}% ${th / alto * 100}%;background-position:0 0;--p:${th / alto * 100}%"></div>
      </div></div><div class="e focos-e" style="--d:.15s"><div class="focos">
      <div class="rayos-html a gira" style="--t:90s;opacity:.22;left:${(CX - 420) / W * 100}%;top:${(CY - 420) / H * 100}%;width:${840 / W * 100}%;height:${840 / H * 100}%;--c:${A}"></div>
      </div></div>`;
  };
  function patron(op, size, gap, t) {
    let s = '';
    const sc = size / 77;
    for (let r = -2; r < Math.ceil(H / gap) + 2; r++) for (let c = -1; c < Math.ceil(W / gap) + 1; c++) {
      s += `<use href="#iso" transform="translate(${f1(c * gap + (r % 2 ? gap / 2 : 0) + 10)} ${f1(r * gap)}) scale(${f1(sc * 1000) / 1000})"/>`;
    }
    return `<g opacity="${op}"><g class="a deriva" style="--t:${t}s;--y:${gap * 2}px">${s}</g></g>`;
  }
  const brillos = (pts, c) => pts.map(([x, y, s, dl]) => `<path class="a brilla" style="--t:${(1.6 + (dl % 1.2)).toFixed(2)}s;--dl:-${dl}s" d="${star4(x, y, s)}" fill="${c || '#fff'}"/>`).join('');

  const ESTILOS = {
    Rayos(u, A, B) {
      let rays = '';
      for (let i = 0; i < 28; i++) {
        const a0 = (i / 28) * Math.PI * 2, a1 = a0 + Math.PI / 40, R = 420;
        rays += `M${CX} ${CY}L${f1(CX + R * Math.cos(a0))} ${f1(CY + R * Math.sin(a0))}L${f1(CX + R * Math.cos(a1))} ${f1(CY + R * Math.sin(a1))}Z`;
      }
      const sq = [[24, 92, 64, 18, .10], [290, 128, 52, -14, .09], [-14, 470, 78, 24, .07], [300, 540, 60, -20, .08], [150, 22, 30, 10, .12]]
        .map(([x, y, s, r, a], i) => `<g transform="translate(${x + s / 2} ${y + s / 2}) rotate(${r})"><g class="a flota" style="--t:${5 + i}s;--y:-12px;--dl:-${i}s"><rect class="a vaiven" style="--t:${6 + i}s;--r:12deg" x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="${s * .22}" fill="#fff" fill-opacity=".03" stroke="#fff" stroke-opacity="${a}" stroke-width="1.5"/></g></g>`).join('');
      const sqf = [[62, 180, 14, A], [318, 250, 10, B], [40, 380, 9, B], [330, 410, 16, A], [210, 70, 8, A]]
        .map(([x, y, s, c], i) => `<rect class="a brilla" style="--t:${2 + i * .4}s;--dl:-${i * .5}s" x="${x}" y="${y}" width="${s}" height="${s}" rx="${s / 4}" fill="${c}" opacity=".75"/>`).join('');
      const bokeh = [[40, 60, 9], [70, 110, 5], [320, 340, 8], [290, 300, 4], [30, 560, 7], [80, 600, 4], [340, 90, 5], [250, 30, 6]]
        .map(([x, y, r], i) => `<circle class="a brilla" style="--t:${2.4 + i * .3}s;--dl:-${i * .7}s" cx="${x}" cy="${y}" r="${r * 1.8}" fill="url(#${u}-bk)"/>`).join('');
      return e(0, `<ellipse class="a bloom" style="--t:6s;--s:1.08" cx="${CX}" cy="${CY - 20}" rx="290" ry="290" fill="url(#${u}-ga)"/>`)
        + e(.05, `<circle class="a flota" style="--t:7s;--y:-20px" cx="360" cy="620" r="190" fill="url(#${u}-gb)"/><circle class="a flota" style="--t:9s;--y:16px" cx="-10" cy="390" r="160" fill="url(#${u}-ga2)"/>`)
        + CORTE
        + e(.2, [150, 215, 290, 370].map((r, i) => `<circle class="a pulso" style="--t:${3 + i}s;--s:1.04;--dl:-${i * .6}s" cx="${CX}" cy="${CY}" r="${r}" fill="none" stroke="#fff" stroke-opacity="${[.14, .09, .06, .04][i]}" stroke-width="1.5"/>`).join(''))
        + e(.25, `<path class="a bloom" style="--t:5s;--s:1" d="M240 -20L330 -20L120 420L60 420Z" fill="url(#${u}-haz)"/>`)
        + e(.3, sq + sqf) + e(.35, bokeh) + vignette(u);
    },
    Ondas(u, A, B) {
      const wave = (y, a, close) => {
        const P = 375; let d = `M${-P} ${y}Q${-P + P / 4} ${y - a} ${-P + P / 2} ${y}`;
        for (let x = 0; x <= 2 * P; x += P / 2) d += `T${x} ${y}`;
        return d + (close === 'top' ? `L${2 * P} -10L${-P} -10Z` : close === 'none' ? '' : `L${2 * P} ${H + 10}L${-P} ${H + 10}Z`);
      };
      let dots = '';
      for (let r = 0; r < 7; r++) {
        let row = '';
        for (let c = 0; c < 13; c++) row += `<circle cx="${14 + c * 28 + (r % 2 ? 14 : 0)}" cy="${24 + r * 26}" r="1.6" fill="#fff"/>`;
        dots += `<g class="a parpadea" style="--t:2.6s;--dl:-${r * .35}s" opacity="${.22 - r * .025}">${row}</g>`;
      }
      return e(0, `<ellipse class="a bloom" style="--t:6s;--s:1.1" cx="${CX}" cy="70" rx="250" ry="220" fill="url(#${u}-ga)"/>`)
        + e(.05, dots)
        + e(.1, `<path class="a deriva" style="--t:16s;--x:375px;--y:0px" d="${wave(130, 24, 'top')}" fill="url(#${u}-wt)" stroke="#fff" stroke-opacity=".12" stroke-width="1.5"/>`)
        + e(.15, `<path class="a deriva" style="--t:10s;--x:-375px;--y:0px" d="${wave(420, 28)}" fill="url(#${u}-wa)" stroke="#fff" stroke-opacity=".18" stroke-width="1.5"/>`)
        + e(.2, `<path class="a deriva" style="--t:14s;--x:375px;--y:0px" d="${wave(495, 22)}" fill="url(#${u}-wb)" stroke="#fff" stroke-opacity=".14" stroke-width="1.5"/>`)
        + e(.25, `<path class="a deriva" style="--t:12s;--x:-375px;--y:0px" d="${wave(570, 30)}" fill="url(#${u}-wa)" stroke="#fff" stroke-opacity=".1" stroke-width="1.5"/>`)
        + e(.3, `<path class="a deriva" style="--t:20s;--x:-375px;--y:0px" d="${wave(360, 16, 'none')}" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="1"/>`)
        + e(.35, `<circle class="a flota" style="--t:8s;--y:-18px" cx="330" cy="300" r="140" fill="url(#${u}-gb)"/>`)
        + vignette(u);
    },
    Confeti(u, A, B) {
      const cs = [A, B, '#fff'];
      let p = '';
      for (let i = 0; i < 46; i++) {
        const x = f1(rnd() * W), k = rnd(), c = cs[Math.floor(rnd() * 3)], t = (5 + rnd() * 5).toFixed(1), dl = (rnd() * 10).toFixed(1), r = Math.round(300 + rnd() * 500) * (rnd() < .5 ? -1 : 1);
        const shape = k < .45 ? `<rect x="-2.5" y="-6" width="5" height="12" rx="1.5"/>` : k < .75 ? `<rect x="-3.5" y="-3.5" width="7" height="7" rx="1"/>` : `<circle r="3.2"/>`;
        p += `<g transform="translate(${x} 0)"><g class="a cae" style="--t:${t}s;--dl:-${dl}s;--r:${r}deg" fill="${c}" opacity="${(.55 + rnd() * .4).toFixed(2)}">${shape}</g></g>`;
      }
      const paths = ['M0 0C30 20 10 50 40 70C70 90 50 120 80 140', 'M0 0C-25 25 5 45 -20 75C-45 105 -10 120 -30 150', 'M0 0C35 10 30 45 60 50C90 55 85 90 115 95', 'M0 0C20 30 -15 50 10 85C35 120 0 135 20 165'];
      const ser = [[30, 40, A], [330, 70, B], [20, 330, B], [300, 380, A]].map(([x, y, c], i) => `<g transform="translate(${x} ${y})"><path class="a vaiven" style="--t:${2.4 + i * .4}s;--r:10deg;--o:0% 0%" d="${paths[i]}" fill="none" stroke="${c}" stroke-opacity=".65" stroke-width="3" stroke-linecap="round"/></g>`).join('');
      return e(0, `<circle class="a flota" style="--t:7s;--y:18px" cx="320" cy="80" r="170" fill="url(#${u}-ga)"/><circle class="a flota" style="--t:8s;--y:-18px" cx="10" cy="420" r="170" fill="url(#${u}-gb)"/><circle class="a bloom" style="--t:6s;--s:1.1" cx="270" cy="620" r="160" fill="url(#${u}-ga2)"/>`)
        + e(.1, ser) + e(.15, p) + vignette(u);
    },
    'Patrón'(u, A, B) {
      let st = '';
      for (let i = 0; i < 7; i++) st += `<rect x="${-260 + i * 120}" y="-300" width="70" height="1300" fill="#fff" fill-opacity="${i % 2 ? .07 : .04}"/>`;
      const corners = [[14, 14], [W - 14, 14], [14, H - 14], [W - 14, H - 14]].map(([x, y], i) => `<path class="a brilla" style="--t:2.2s;--dl:-${i * .5}s" d="${star4(x, y, 10)}" fill="${A}"/>`).join('');
      return e(0, `<g transform="rotate(-30 ${CX} ${H / 2})">${st}<g class="a pasa" style="--t:3.4s;--x0:520px;--x1:-640px"><rect x="0" y="-300" width="46" height="1300" fill="#fff" fill-opacity=".14"/><rect x="62" y="-300" width="14" height="1300" fill="#fff" fill-opacity=".1"/></g></g>`)
        + e(.05, patron(.12, 37, 109, 22))
        + e(.1, `<circle class="a bloom" style="--t:5s;--s:1.12" cx="${CX}" cy="${CY}" r="230" fill="url(#${u}-ga)"/><ellipse class="a flota" style="--t:8s;--y:-14px" cx="190" cy="600" rx="270" ry="180" fill="url(#${u}-gb)"/>`)
        + e(.15, `<rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="22" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="1.5"/><rect class="marcha" x="18" y="18" width="${W - 36}" height="${H - 36}" rx="16" fill="none" stroke="${A}" stroke-opacity=".35" stroke-dasharray="6 8"/>`)
        + e(.2, corners + brillos([[60, 120, 5, .2], [300, 170, 4, .9], [320, 330, 6, 1.4], [44, 300, 4, .6]]))
        + vignette(u);
    },
    Escenario(u, A, B) {
      const rings = [[100, 20], [150, 31], [210, 44], [280, 59]].map(([rx, ry], i) => `<ellipse class="a ondea" style="--t:3.2s;--dl:-${i * .8}s" cx="${CX}" cy="335" rx="${rx}" ry="${ry}" fill="none" stroke="#fff" stroke-opacity="${[.35, .2, .12, .07][i]}" stroke-width="1.5"/>`).join('');
      return e(0, `<circle class="a bloom" style="--t:4.5s;--s:1.12" cx="${CX}" cy="${CY - 20}" r="230" fill="url(#${u}-ga)"/>`)
        + e(.15, `<ellipse class="a pulso" style="--t:2.4s;--s:1.1" cx="${CX}" cy="335" rx="100" ry="20" fill="url(#${u}-ga)"/>${rings}`)
        + e(.2, `<rect x="0" y="0" width="70" height="${H}" fill="url(#${u}-telonL)"/><rect x="${W - 70}" y="0" width="70" height="${H}" fill="url(#${u}-telonR)"/>`)
        + e(.25, brillos([[46, 76, 6, 0], [324, 100, 5, .4], [74, 214, 4, .8], [306, 256, 7, 1.2], [166, 44, 4, 1.6], [254, 154, 3, .2], [36, 426, 5, .9], [344, 444, 4, 1.3]], '#fff'))
        + vignette(u);
    },
    'Cuadrícula'(u, A, B) {
      let scan = ''; for (let i = 0; i < 90; i++) scan += `<rect x="0" y="${i * 8}" width="${W}" height="1" fill="#fff" fill-opacity=".03"/>`;
      let lines = ''; for (let i = 0; i < 9; i++) lines += `<rect class="a avanza" style="--t:4.5s;--dl:-${(i * .5).toFixed(1)}s" x="0" y="355" width="${W}" height="1.2" fill="${A}"/>`;
      let fuga = ''; for (let k = -9; k <= 9; k++) fuga += `M${CX + k * 14} 355L${CX + k * 110} ${H}`;
      const cuts = [[150, 3], [178, 4], [203, 5], [225, 6]].map(([y, h], i) => `<rect class="a deriva" style="--t:3s;--y:-24px;--dl:-${i * .75}s" x="${CX - 130}" y="${CY - 130 + y}" width="260" height="${h}" fill="#1b1d22" fill-opacity=".55"/>`).join('');
      return e(0, `<g class="a deriva" style="--t:1.2s;--y:8px">${scan}</g>`)
        + e(.05, `<g class="a pulso" style="--t:4s;--s:1.04"><circle cx="${CX}" cy="${CY}" r="120" fill="url(#${u}-sol)"/></g><clipPath id="${u}-sc"><circle cx="${CX}" cy="${CY}" r="120"/></clipPath><g clip-path="url(#${u}-sc)">${cuts}</g>`)
        + e(.1, [140, 170].map((r, i) => `<circle class="a pulso" style="--t:${3 + i}s;--s:1.06" cx="${CX}" cy="${CY - 10}" r="${r}" fill="none" stroke="#fff" stroke-opacity="${[.12, .07][i]}"/>`).join(''))
        + e(.15, `<ellipse class="a bloom" style="--t:3.5s;--s:1.1" cx="${CX}" cy="352" rx="320" ry="56" fill="url(#${u}-ga)"/>`)
        + e(.2, `<rect x="0" y="355" width="${W}" height="140" fill="url(#${u}-piso)"/><path d="${fuga}" stroke="${A}" stroke-opacity=".22" fill="none"/>${lines}`)
        + e(.25, brillos([[50, 60, 4, 0], [310, 90, 5, .6], [90, 170, 3, 1.1], [280, 30, 3, 1.5]]))
        + vignette(u).replace('.75', '.6');
    },
    Burbujas(u, A, B) {
      const bs = [[40, 60, 100, A], [325, 115, 75, B], [85, 295, 45, '#fff'], [340, 320, 60, A], [45, 515, 85, B], [310, 610, 110, A], [170, 180, 30, '#fff'], [365, 595, 35, B], [125, 625, 25, A], [40, 160, 20, B]];
      const bub = bs.map(([x, y, r, c], i) => `<g class="a flota" style="--t:${5 + (i % 4)}s;--y:-${14 + (i % 3) * 8}px;--dl:-${i * .7}s"><circle class="a vaiven" style="--t:${4 + i % 3}s;--r:6deg;--o:50% 0%" cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity="${c === '#fff' ? .07 : .16}" stroke="#fff" stroke-opacity=".14"/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .22}" fill="#fff" fill-opacity=".14"/></g>`).join('');
      let dots = ''; for (let i = 0; i < 26; i++) { const s = 1 + rnd() * 2; dots += `<circle class="a brilla" style="--t:${(1.8 + rnd() * 2).toFixed(1)}s;--dl:-${(rnd() * 3).toFixed(1)}s" cx="${f1(rnd() * W)}" cy="${f1(rnd() * H * .85)}" r="${f1(s)}" fill="${[A, B, '#fff'][i % 3]}"/>`; }
      return e(0, `<circle class="a bloom" style="--t:5s;--s:1.1" cx="${CX}" cy="${CY}" r="210" fill="url(#${u}-ga)"/>`)
        + e(.05, bub)
        + e(.1, [[CX, CY, 150, .1], [285, 435, 55, .12], [45, 95, 35, .12]].map(([x, y, r, a], i) => `<circle class="a pulso" style="--t:${3 + i}s;--s:1.08" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-opacity="${a}" stroke-width="2"/>`).join(''))
        + e(.15, dots) + vignette(u);
    },
    Fichas(u, A, B) {
      const pip = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff" fill-opacity=".5"/>`;
      const P = { 1: [[17, 16]], 2: [[8, 7], [26, 25]], 3: [[8, 7], [17, 16], [26, 25]], 4: [[8, 7], [26, 7], [8, 25], [26, 25]], 5: [[8, 7], [26, 7], [17, 16], [8, 25], [26, 25]], 6: [[8, 7], [26, 7], [8, 16], [26, 16], [8, 25], [26, 25]] };
      const domino = (a, b) => `<rect width="34" height="64" rx="7" fill="#fff" fill-opacity=".05" stroke="#fff" stroke-opacity=".38" stroke-width="1.5"/><rect x="5" y="31" width="24" height="1.5" fill="#fff" fill-opacity=".38"/>${P[a].map(([x, y]) => pip(x, y)).join('')}${P[b].map(([x, y]) => pip(x, y + 32)).join('')}`;
      const card = `<rect width="44" height="64" rx="6" fill="#fff" fill-opacity=".05" stroke="#fff" stroke-opacity=".38" stroke-width="1.5"/><rect x="6" y="6" width="32" height="52" rx="3" fill="none" stroke="${A}" stroke-opacity=".55"/><path d="${star4(22, 32, 7)}" fill="${A}" fill-opacity=".75"/>`;
      const dice = `<rect width="40" height="40" rx="9" fill="#fff" fill-opacity=".05" stroke="#fff" stroke-opacity=".38" stroke-width="1.5"/>${[[10, 10], [30, 10], [20, 20], [10, 30], [30, 30]].map(([x, y]) => pip(x, y)).join('')}`;
      const token = `<circle cx="13" cy="13" r="13" fill="${B}" fill-opacity=".25" stroke="${B}" stroke-opacity=".7" stroke-width="2"/><circle cx="13" cy="13" r="5" fill="#fff" fill-opacity=".45"/>`;
      const items = [[20, 70, -22, .9, domino(6, 3)], [315, 300, 18, .8, domino(5, 5)], [-6, 470, 35, .5, domino(2, 4)], [300, 60, 16, .85, card], [40, 300, -14, .6, card], [250, 470, 24, .6, dice], [150, 20, -12, .7, dice], [80, 200, 0, .9, token], [330, 200, 0, .7, token], [200, 600, 0, .5, token]];
      const it = items.map(([x, y, r, o, s], i) => `<g transform="translate(${x} ${y}) rotate(${r})" opacity="${o}"><g class="a flota" style="--t:${4 + (i % 3)}s;--y:-${8 + (i % 3) * 4}px;--dl:-${i * .6}s"><g class="a vaiven" style="--t:${5 + (i % 4)}s;--r:${6 + (i % 3) * 3}deg">${s}</g></g></g>`).join('');
      return e(0, `<circle class="a bloom" style="--t:5s;--s:1.1" cx="${CX}" cy="${CY}" r="220" fill="url(#${u}-ga)"/><circle class="a flota" style="--t:8s;--y:-16px" cx="310" cy="580" r="160" fill="url(#${u}-gb)"/>`)
        + e(.1, it)
        + e(.2, brillos([[124, 114, 4, 0], [264, 134, 5, .7], [64, 404, 4, 1.2], [334, 384, 5, .4]]))
        + vignette(u);
    },
  };

  // Reflectores del estilo Escenario: divs con desenfoque (más suaves y baratos de animar que un filtro SVG)
  const hexA = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  // Reflectores del estilo Escenario. El desenfoque va "horneado" dentro del SVG (se dibuja una vez);
  // el teléfono solo mueve la capa. Antes era un filtro CSS que se recalculaba en cada cuadro.
  const cono = (u, k, pts, c, sd) => `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs>
      <linearGradient id="${u}-fc${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>
      <filter id="${u}-fb${k}" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="${sd}"/></filter></defs>
      <polygon points="${pts}" fill="url(#${u}-fc${k})" filter="url(#${u}-fb${k})"/></svg>`;
  const focos = (B, u) => `<div class="e focos-e" style="--d:.05s"><div class="focos">
    <div class="foco a vaiven" style="left:-10.7%;top:-4.4%;width:80%;height:77%;--o:15% 0%;--t:5s;--r:9deg">${cono(u, 1, '0,0 20,0 100,100 40,100', 'rgba(255,255,255,.3)', '5.3 2.5')}</div>
    <div class="foco a vaiven" style="left:30.7%;top:-4.4%;width:80%;height:77%;--o:85% 0%;--t:5s;--r:-9deg;--dl:-2.5s">${cono(u, 2, '80,0 100,0 60,100 0,100', 'rgba(255,255,255,.3)', '5.3 2.5')}</div>
    <div class="foco a vaiven" style="left:20.5%;top:-5.9%;width:58.7%;height:71.1%;--o:50% 0%;--t:7s;--r:5deg">${cono(u, 3, '40.9,0 59.1,0 100,100 0,100', hexA(B, .4), '7.3 2.7')}</div></div></div>`;
  window.fondoSVG = function (estilo, color, u) {
    seed = 7 + u.length * 13 + u.charCodeAt(u.length - 1);
    const [A, B] = COL[color] || COL.Naranja;
    const cuerpo = ESTILOS[estilo](u, A, B);
    const abrir = `<svg class="deco" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">`;
    if (cuerpo.includes(CORTE)) {
      const [abajo, arriba] = cuerpo.split(CORTE);
      return `${abrir}${defs(u, A, B)}${abajo}</svg>` + rayosHTML(A) + `${abrir}${arriba}</svg>`;
    }
    return `${abrir}${defs(u, A, B)}${cuerpo}</svg>` + (estilo === 'Escenario' ? focos(B, u) : '');
  };

  // Decoración de celebración detrás de la imagen central ("Decoración / Compartir")
  const DEC = { Oro: ['#ffd25a', '#fff1b8'], Plata: ['#e6e9ef', '#ffffff'], Bronce: ['#f0a35e', '#ffd2a8'], Morado: ['#b39bff', '#e4dbff'] };
  window.celebraSVG = function (color, rayos, brillo, u) {
    const [c, c2] = DEC[color] || DEC.Oro;
    const C = 229;
    let rays = '';
    for (let i = 0; i < 22; i++) { const a0 = (i / 22) * Math.PI * 2, a1 = a0 + Math.PI / 70, R = 225; rays += `M${C} ${C}L${f1(C + R * Math.cos(a0))} ${f1(C + R * Math.sin(a0))}L${f1(C + R * Math.cos(a1))} ${f1(C + R * Math.sin(a1))}Z`; }
    const sp = [[90, 120, 9], [372, 96, 11], [400, 260, 7], [64, 300, 8], [140, 400, 6], [330, 392, 9], [230, 48, 6], [300, 160, 5], [150, 180, 4], [388, 340, 5]];
    const conf = [[100, 150, '#fff'], [356, 140, c], [380, 300, '#fff'], [80, 260, c2], [170, 380, c], [300, 410, '#fff'], [250, 80, c2], [130, 90, c], [400, 200, c2], [60, 360, '#fff'], [220, 420, c2], [340, 60, '#fff']];
    return `<svg class="celebra-svg" viewBox="0 0 458 458" aria-hidden="true"><defs>
      <radialGradient id="${u}-cg"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset=".6" stop-color="${c}" stop-opacity=".12"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>
      <radialGradient id="${u}-cr"><stop offset=".15" stop-color="${c2}" stop-opacity=".9"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>
      ${brillo ? `<circle class="a bloom" style="--t:3s;--s:1.12" cx="${C}" cy="${C}" r="170" fill="url(#${u}-cg)"/>` : `<circle class="a pulso" style="--t:3s;--s:1.06" cx="${C}" cy="${C}" r="150" fill="url(#${u}-cg)" opacity=".7"/>`}
      ${rayos ? `<path class="a gira" style="--t:40s" d="${rays}" fill="url(#${u}-cr)" opacity=".55"/>` : ''}
      <g class="a gira-r" style="--t:60s">${conf.map(([x, y, cc], i) => `<rect class="a vaiven" style="--t:${1.6 + (i % 4) * .4}s;--r:${30 + i * 8}deg" x="${x}" y="${y}" width="${i % 3 ? 7 : 5}" height="${i % 3 ? 4 : 9}" rx="1" fill="${cc}" opacity=".75"/>`).join('')}</g>
      ${sp.map(([x, y, s], i) => `<path class="a brilla" style="--t:${1.4 + (i % 5) * .3}s;--dl:-${i * .37}s" d="${star4(x, y, s)}" fill="${i % 3 ? c : '#fff'}"/>`).join('')}
      ${[[180, 110, 2.5], [300, 330, 3], [110, 220, 2], [350, 230, 2.5]].map(([x, y, r], i) => `<circle class="a brilla" style="--t:2s;--dl:-${i * .5}s" cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('')}
    </svg>`;
  };
})();
