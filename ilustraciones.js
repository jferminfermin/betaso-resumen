/* Betaso Resumen · ilustraciones centrales redibujadas en SVG por partes.
   Cada parte lleva su clase de movimiento (ver estilos.css, "Biblioteca de movimientos").
   Referencia: imágenes de la página "Betaso Wrapped" en Figma (Share-Cards). */
(function () {
  const ISO = 'M51.4624 40.0593V61.2112C51.4624 69.6063 44.766 76.4135 36.5075 76.4135H14.3156C6.40644 76.4135 0 69.9011 0 61.8544V14.5591C0 6.5124 6.40644 0 14.3156 0H19.74V24.8704H36.5141C44.7726 24.8704 51.4624 31.6709 51.4624 40.0593ZM12.7074 34.9204C10.651 33.3325 7.71146 33.7345 6.1428 35.8316C4.58074 37.922 4.9762 40.9102 7.03917 42.5048C9.09556 44.0927 12.0351 43.6907 13.6038 41.5936C15.1659 39.5032 14.7704 36.515 12.7074 34.9204ZM28.1831 53.1712C30.279 51.6369 30.7601 48.6621 29.2508 46.5248C27.7415 44.3875 24.8151 43.9051 22.7125 45.4394C20.6166 46.9737 20.1355 49.9485 21.6448 52.0858C23.1541 54.2164 26.0805 54.7055 28.1831 53.1712ZM44.1398 56.1125C42.0835 54.5246 39.1439 54.9266 37.5752 57.0237C36.0132 59.1141 36.4086 62.1023 38.4716 63.6969C40.528 65.2848 43.4676 64.8828 45.0362 62.7857C46.5983 60.6953 46.2028 57.7071 44.1398 56.1125Z';
  const TORNEO_BORDE = 'M70.1257 120.914C57.5236 120.914 43.2432 120.914 34.1126 111.661C28.6041 106.074 25.9144 98.127 25.9144 87.3826C25.9072 87.3539 25.8929 87.3252 25.8857 87.2893C24.3508 81.9673 22.1919 79.9016 19.3157 77.5634L17.5943 76.1863C13.7283 73.1236 9.3531 69.6593 4.92766 63.0176C-0.265224 55.2282 -3.02664 38.7889 5.30063 28.1807C8.3346 24.3219 13.5634 21.9192 18.9499 21.9192C19.1866 21.9192 19.4305 21.9192 19.6672 21.9335C19.079 20.6711 18.7419 19.2366 18.7419 17.7232V9.18797C18.7419 4.12419 22.4501 0 27.0118 0H113.232C117.794 0 121.502 4.12419 121.502 9.18797V17.7232C121.502 19.2366 121.172 20.6711 120.584 21.9335C120.742 21.9335 120.893 21.9263 121.05 21.9263C126.437 21.9263 131.666 24.3291 134.7 28.1879C143.027 38.796 140.266 55.2354 135.073 63.0247C130.647 69.6665 126.265 73.1308 122.399 76.1935L120.677 77.5706C118.289 79.5143 116.324 81.329 114.839 85.1232C114.394 120.921 88.8244 120.921 70.1113 120.921L70.1257 120.914Z';
  const TORNEO_COPA = 'M130.834 31.2218C126.186 25.3045 113.648 24.3434 109.502 34.9085L109.459 35.0232V21.9836H113.232C115.083 21.9836 116.582 20.0686 116.582 17.716V9.18072C116.582 6.82814 115.083 4.91309 113.232 4.91309H27.0188C25.1683 4.91309 23.6692 6.82814 23.6692 9.18072V17.716C23.6692 20.0686 25.1683 21.9836 27.0188 21.9836H30.7915V35.7046C30.7054 35.4392 30.605 35.1739 30.4974 34.9085C26.3517 24.3434 13.8214 25.2973 9.16642 31.2218C2.19475 40.1014 5.04941 54.3388 9.0158 60.2919C13.6708 67.278 18.3257 70.4195 22.4212 73.7476C25.7994 76.4946 28.7258 79.3923 30.6122 85.9265C30.6767 86.1416 30.7485 86.3425 30.8417 86.5361C30.4401 115.994 51.6922 115.994 70.1255 115.994C88.5588 115.994 109.919 115.994 109.94 84.2194C111.819 78.8687 114.516 76.2508 117.586 73.7547C121.674 70.4267 126.336 67.2851 130.991 60.2991C134.958 54.3459 137.812 40.1085 130.841 31.229L130.834 31.2218ZM30.7843 70.4482C29.7156 69.3652 26.7677 68.3897 25.5914 67.4286C21.9191 64.4377 17.6874 61.7049 13.5058 55.4362C10.9237 51.563 8.79345 42.2962 13.3265 36.5223C15.7221 33.474 21.2593 32.8141 23.3967 38.258C25.1467 42.7122 22.2921 47.0946 19.5092 46.0761C17.9456 45.5023 16.3102 46.6499 15.8655 48.6438C15.4137 50.6306 16.3174 52.7106 17.881 53.2844C22.1845 54.8624 28.8119 51.6276 30.7843 46.2984V70.4482ZM126.494 55.4433C122.313 61.7121 118.081 64.4448 114.408 67.4358C113.325 68.318 110.456 69.2217 109.467 70.2043V46.9296C111.568 51.8858 117.988 54.805 122.119 53.2916C123.683 52.7178 124.586 50.6378 124.134 48.651C123.683 46.6642 122.047 45.5166 120.491 46.0832C117.708 47.1017 114.853 42.7193 116.603 38.2652C118.741 32.8213 124.278 33.474 126.673 36.5295C131.214 42.3105 129.083 51.5702 126.494 55.4433Z';
  const TORNEO_B = 'M102.093 63.7777V90.1582C102.093 100.63 93.7445 109.115 83.4448 109.115H55.7662C45.904 109.115 37.9138 100.996 37.9138 90.9615V31.9749C37.9138 21.9406 45.904 13.8213 55.7662 13.8213H62.5298V44.8352H83.452C93.7517 44.8352 102.093 53.3131 102.093 63.7777ZM53.7579 57.3655C51.1901 55.3859 47.525 55.888 45.574 58.4988C43.6231 61.1024 44.118 64.8321 46.693 66.8189C49.2607 68.7985 52.9259 68.2964 54.8768 65.6856C56.8277 63.082 56.3328 59.3523 53.7579 57.3655ZM73.0591 80.1239C75.6698 78.2088 76.2723 74.5006 74.3931 71.8325C72.514 69.1643 68.8631 68.569 66.238 70.4769C63.6272 72.3919 63.0247 76.1001 64.9039 78.7683C66.7831 81.4221 70.4339 82.0318 73.0591 80.1239ZM92.9556 83.7962C90.3878 81.8166 86.7227 82.3187 84.7718 84.9294C82.8208 87.5331 83.3157 91.2628 85.8907 93.2495C88.4584 95.2291 92.1236 94.7271 94.0745 92.1163C96.0254 89.5127 95.5305 85.783 92.9556 83.7962Z';
  const HOLES = [[9.87, 38.7], [25.45, 49.3], [41.3, 59.9]];
  const s4 = (x, y, s) => `M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z`;
  const st = (o) => `style="${Object.entries(o).map(([k, v]) => `--${k}:${v}`).join(';')}"`;
  const lg = (id, c, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const rg = (id, c, cx = .35, cy = .3, r = .8) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${c.map((s, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${s}"/>`).join('')}</radialGradient>`;
  const glow = (u, c, cx = 100, cy = 100, r = 80, cls = 'bloom', o = {}) => `<radialGradient id="${u}-glw"><stop offset="0" stop-color="${c}" stop-opacity=".6"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><circle class="a ${cls}" ${st(Object.assign({ t: '3s', s: 1.12 }, o))} cx="${cx}" cy="${cy}" r="${r}" fill="url(#${u}-glw)"/>`;
  const sombra = (cx = 100, cy = 186, rx = 46) => `<ellipse class="a sombra" cx="${cx}" cy="${cy}" rx="${rx}" ry="7" fill="#000" opacity=".35"/>`;
  const sparks = (pts, c = '#ffd84a') => pts.map(([x, y, s], i) => `<path class="a brilla" ${st({ t: (1.3 + i * .25).toFixed(2) + 's', dl: `-${i * .4}s` })} d="${s4(x, y, s)}" fill="${c}"/>`).join('');
  const svg = (inner) => `<svg viewBox="0 0 200 200" aria-hidden="true">${inner}</svg>`;

  // --- piezas reutilizables ---
  const PIPS = { 1: [[23, 22]], 2: [[12, 11], [34, 33]], 3: [[12, 11], [23, 22], [34, 33]], 4: [[12, 11], [34, 11], [12, 33], [34, 33]], 5: [[12, 11], [34, 11], [23, 22], [12, 33], [34, 33]], 6: [[12, 11], [34, 11], [12, 22], [34, 22], [12, 33], [34, 33]] };
  const ficha = (u, a, b) => `<rect y="5" width="46" height="88" rx="10" fill="#b7bcc6"/><rect width="46" height="88" rx="10" fill="url(#${u}-fd)"/><rect x="6" y="43" width="34" height="2.4" rx="1.2" fill="#c3c7cf"/>`
    + PIPS[a].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.4" fill="#16181d"/>`).join('') + PIPS[b].map(([x, y]) => `<circle cx="${x}" cy="${y + 44}" r="4.4" fill="#16181d"/>`).join('');
  const fichaDefs = (u) => lg(`${u}-fd`, ['#ffffff', '#eceef2', '#d9dce2'], 1, 1);

  const carta = (u, tipo) => {
    const base = `<rect x="2" y="4" width="58" height="86" rx="7" fill="#000" opacity=".22"/><rect width="58" height="86" rx="7" fill="#fbfaf6" stroke="#e1ddd3" stroke-width="1"/>`;
    if (tipo === 'dorso') {
      let pat = '';
      for (let r = 0; r < 7; r++) for (let c = 0; c < 4; c++) pat += `<path d="M${12 + c * 11.5} ${12 + r * 10.5}l5 5l-5 5l-5-5z" fill="#8fb0ff" opacity=".55"/>`;
      return `<rect x="2" y="4" width="58" height="86" rx="7" fill="#000" opacity=".22"/><rect width="58" height="86" rx="7" fill="#fbfaf6"/><rect x="4" y="4" width="50" height="78" rx="5" fill="#1f3aa0"/>${pat}<rect x="4" y="4" width="50" height="78" rx="5" fill="none" stroke="#fff" stroke-opacity=".5"/>`;
    }
    if (tipo === 'rey') return base + `<text x="6" y="15" font-size="11" font-weight="700" fill="#1b1d22" font-family="Poppins">12</text>
      <path d="M20 22l4 6 5-7 5 7 4-6v8H20z" fill="#ffc93c" stroke="#e0a000" stroke-width=".8"/><circle cx="29" cy="35" r="6" fill="#f2c9a0"/><path d="M18 76V48c0-5 5-8 11-8s11 3 11 8v28z" fill="#d93a2b"/><path d="M24 48h10v28H24z" fill="#ffc93c" opacity=".85"/><circle cx="17" cy="52" r="6" fill="url(#${u}-oro)" stroke="#c98900" stroke-width=".8"/>`;
    if (tipo === 'caballo') return base + `<text x="6" y="15" font-size="11" font-weight="700" fill="#1b1d22" font-family="Poppins">11</text>
      <path d="M12 70c0-10 6-16 18-16h10l6-10 4 4-2 10c0 8-4 12-10 12z" fill="#9a6036"/><path d="M16 70v10M44 66v12" stroke="#7a4524" stroke-width="3" stroke-linecap="round"/><circle cx="31" cy="30" r="5" fill="#f2c9a0"/><path d="M25 52V40c0-3 3-5 6-5s6 2 6 5v12z" fill="#2f6fe8"/><path d="M30 24l4-4 4 4z" fill="#ffc93c"/><circle cx="18" cy="44" r="5" fill="url(#${u}-oro)" stroke="#c98900" stroke-width=".8"/>`;
    return base + `<text x="7" y="15" font-size="12" font-weight="700" fill="#1b1d22" font-family="Poppins">1</text>
      <path d="M48 9c2 3 2 5 0 7c-2-2-2-4 0-7zM44 14h8" stroke="#d93a2b" stroke-width="1.6" fill="#d93a2b" stroke-linecap="round"/>
      <g class="a pulso" ${st({ t: '1.8s', s: 1.06 })}><circle cx="29" cy="48" r="20" fill="url(#${u}-oro)" stroke="#c98900" stroke-width="1.5"/><circle cx="29" cy="48" r="14.5" fill="none" stroke="#c98900" stroke-width="1"/><path d="M24 40c4-3 10-1 10 5c0 4-2 6-1 9l-5 1c-1-3-5-4-5-8c0-3 0-5 1-7z" fill="#d79b00" opacity=".7"/></g>`;
  };
  const oroDefs = (u) => rg(`${u}-oro`, ['#ffe79a', '#ffc93c', '#e09b00']);

  const peon = (u, c1, c2, id) => `${lg(`${u}-${id}`, [c1, c2], 1, 1)}<ellipse cx="0" cy="0" rx="15" ry="5.5" fill="${c2}"/><path d="M-13 -1C-13 -11 -6 -18 -4 -24H4C6 -18 13 -11 13 -1Z" fill="url(#${u}-${id})"/><ellipse cx="0" cy="-25" rx="7.5" ry="3" fill="${c2}"/><circle cx="0" cy="-33" r="9" fill="url(#${u}-${id})"/><ellipse cx="-3" cy="-36" rx="3" ry="2" fill="#fff" opacity=".55"/><path d="M-7 -14C-6 -18 -4 -21 -3 -22" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round" fill="none"/>`;

  const copaOro = (u, emblema) => `${lg(`${u}-cg`, ['#ffe36b', '#ffc21f', '#f29b00'], 1, 1)}${lg(`${u}-base`, ['#a8592b', '#6e3315'])}
    <path d="M56 54C28 50 26 92 64 94" fill="none" stroke="#f5b000" stroke-width="9" stroke-linecap="round"/><path d="M144 54C172 50 174 92 136 94" fill="none" stroke="#f5b000" stroke-width="9" stroke-linecap="round"/>
    <path d="M52 36H148C148 88 128 112 100 112C72 112 52 88 52 36Z" fill="url(#${u}-cg)"/><ellipse cx="100" cy="37" rx="48" ry="7" fill="#ffe8a0"/>
    <path d="M64 46C66 74 76 94 92 102" stroke="#fff" stroke-opacity=".45" stroke-width="7" stroke-linecap="round" fill="none"/>
    <clipPath id="${u}-cc"><path d="M52 36H148C148 88 128 112 100 112C72 112 52 88 52 36Z"/></clipPath><g clip-path="url(#${u}-cc)"><rect class="a pasa" ${st({ t: '3.2s', x0: '-160%', x1: '360%' })} x="40" y="20" width="18" height="110" fill="#fff" opacity=".45"/></g>
    ${emblema || ''}
    <path d="M92 110H108L113 138H87Z" fill="#f5b000"/><rect x="60" y="138" width="80" height="38" rx="7" fill="url(#${u}-base)"/><rect x="60" y="138" width="80" height="8" rx="4" fill="#c06a35"/><rect x="82" y="154" width="36" height="10" rx="2" fill="#ffd23f"/>`;

  const ILUS = {
    logo: (u) => svg(`<defs>${lg(`${u}-lb`, ['#ffffff', '#f1f2f5'])}</defs>${glow(u, '#ffb066', 100, 100, 85)}
      <g class="a flota" ${st({ t: '3.2s', y: '-8px' })}><g transform="translate(66.4 52) scale(1.3)">
      ${HOLES.map(([x, y], i) => `<circle class="a punto-b" ${st({ t: '2.4s', dl: `${i * .25}s` })} cx="${x}" cy="${y}" r="5.4" fill="#ff7a0b"/>`).join('')}
      <path d="${ISO}" fill="url(#${u}-lb)"/></g></g>${sombra(100, 182, 34)}`),

    calendario: (u) => svg(`<defs>${lg(`${u}-cal`, ['#ffb15a', '#ff7a0b', '#e85c00'], 0, 1)}</defs>${glow(u, '#ffb066', 100, 110, 80)}
      ${sombra(100, 188, 62)}
      <g class="a flota" ${st({ t: '3.4s', y: '-5px' })}>
      <rect x="34" y="52" width="132" height="128" rx="20" fill="#d65400"/><rect x="34" y="46" width="132" height="124" rx="20" fill="url(#${u}-cal)"/>
      <rect x="46" y="74" width="108" height="88" rx="8" fill="#dfe2e9" transform="rotate(3 100 118)"/><rect x="46" y="70" width="108" height="88" rx="8" fill="#eef0f4" transform="rotate(-2 100 114)"/>
      <g class="a vaiven" ${st({ t: '2.6s', r: '5deg', o: '50% 0%' })}><rect x="46" y="64" width="108" height="90" rx="8" fill="#fff"/><rect x="46" y="64" width="108" height="16" rx="8" fill="#ffe2c7"/>
      ${[0, 1, 2, 3].map(c => [0, 1, 2].map(r => `<rect ${c === 2 && r === 1 ? `class="a pulso" ${st({ t: '1.4s', s: 1.25 })}` : ''} x="${56 + c * 23}" y="${90 + r * 19}" width="16" height="11" rx="2.5" fill="${c === 2 && r === 1 ? '#ff7a0b' : '#c9ced8'}"/>`).join('')).join('')}</g>
      ${[78, 122].map((x, i) => `<g class="a vaiven" ${st({ t: '1.8s', r: '9deg', o: '50% 100%', dl: `-${i * .9}s` })}><rect x="${x - 8}" y="26" width="16" height="36" rx="8" fill="none" stroke="#ff8a1f" stroke-width="7"/><rect x="${x - 8}" y="26" width="16" height="36" rx="8" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/></g>`).join('')}
      </g>${sparks([[24, 60, 7], [178, 140, 6], [170, 40, 5]])}`),

    partidas: (u) => svg(`<defs>${fichaDefs(u)}${lg(`${u}-tab`, ['#8e4cf0', '#5a22c0'], 1, 1)}${lg(`${u}-cr`, ['#fffaf0', '#f2e6cf'], 1, 1)}${oroDefs(u)}</defs>${glow(u, '#c8a2ff', 100, 110, 80)}
      <g transform="translate(22 30) rotate(-16)"><g class="a flota" ${st({ t: '2.8s', y: '-6px' })}><g transform="scale(.78)">${ficha(u, 5, 4)}</g></g></g>
      <g transform="translate(122 24) rotate(10)"><g class="a abanico" ${st({ t: '2.4s', o: '50% 100%', r0: '-3deg', r1: '4deg' })}><g transform="scale(.72)"><rect width="58" height="86" rx="7" fill="url(#${u}-cr)" stroke="#d9c9a8"/><path d="M20 30h18l-4 14h-10z" fill="#ffc93c"/><rect x="26" y="44" width="6" height="12" fill="#e0a000"/><rect x="20" y="56" width="18" height="5" rx="2" fill="#d93a2b"/></g></g></g>
      <g transform="translate(146 44) rotate(24)"><g class="a abanico" ${st({ t: '2.4s', o: '50% 100%', r0: '3deg', r1: '-3deg', dl: '-1.2s' })}><g transform="scale(.7)"><rect width="58" height="86" rx="7" fill="url(#${u}-cr)" stroke="#d9c9a8"/><path d="M27 18l4 50h-4z" fill="#3aa35b"/><path d="M22 18h14l-3 8h-8z" fill="#d93a2b"/></g></g></g>
      <g class="a pulso" ${st({ t: '2.6s', s: 1.03 })}>
      <rect x="46" y="84" width="108" height="78" rx="16" fill="url(#${u}-tab)"/><rect x="55" y="92" width="90" height="62" rx="8" fill="#fff4e4"/>
      <rect x="58" y="95" width="24" height="18" rx="3" fill="#e8413c"/><rect x="118" y="95" width="24" height="18" rx="3" fill="#2f6fe8"/><rect x="58" y="133" width="24" height="18" rx="3" fill="#2fb36b"/><rect x="118" y="133" width="24" height="18" rx="3" fill="#ffc93c"/>
      <path d="M86 123h28M100 96v54" stroke="#e7d4b6" stroke-width="3"/>
      <path class="a gira" ${st({ t: '6s' })} d="M100 111l3.5 7.2 7.9 1.1-5.7 5.6 1.3 7.9-7-3.7-7 3.7 1.3-7.9-5.7-5.6 7.9-1.1z" fill="#ffc93c" stroke="#e09b00"/></g>
      ${[['#ff5a4d', '#c81e1e', 40], ['#4f8dff', '#1c47c8', 80], ['#43d17e', '#178a46', 120], ['#ffd84a', '#e09b00', 160]].map(([a, b, x], i) => `<g transform="translate(${x} 186) scale(.8)"><g class="a salto" ${st({ t: '1.8s', y: '-14px', dl: `${i * .22}s`, o: '50% 100%' })}>${peon(u, a, b, 'p' + i)}</g></g>`).join('')}`),

    reloj: (u) => svg(`<defs>${rg(`${u}-rim`, ['#7aa0ff', '#3a63f0', '#1c3bb8'], .35, .3, .9)}${rg(`${u}-face`, ['#ffffff', '#ebe9f8', '#d8d4f0'], .4, .35, .8)}</defs>${glow(u, '#8fb0ff', 100, 100, 92)}
      <g class="a meneo" ${st({ t: '2.4s', r: '3deg', o: '50% 0%' })}>
      <circle cx="100" cy="104" r="80" fill="#1a33a0"/><circle cx="100" cy="100" r="80" fill="url(#${u}-rim)"/><circle cx="100" cy="100" r="64" fill="url(#${u}-face)"/>
      <path d="M56 70C66 52 84 42 104 42" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5" fill="none"/>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="98.5" y="${i % 3 ? 44 : 42}" width="3" height="${i % 3 ? 8 : 12}" rx="1.5" fill="#9aa1b8" transform="rotate(${i * 30} 100 100)"/>`).join('')}
      <g class="a gira" ${st({ t: '30s' })}><circle cx="100" cy="100" r="40" fill="none"/><rect x="96.5" y="66" width="7" height="38" rx="3.5" fill="#1d2140"/></g>
      <g class="a gira" ${st({ t: '5s' })}><circle cx="100" cy="100" r="54" fill="none"/><rect x="98" y="50" width="4" height="54" rx="2" fill="#2a2f55"/></g>
      <circle class="a pulso" ${st({ t: '1s', s: 1.25 })} cx="100" cy="100" r="7" fill="#2b9ed8"/><circle cx="98" cy="98" r="2" fill="#fff" opacity=".7"/></g>`),

    domino: (u) => svg(`<defs>${fichaDefs(u)}</defs>${glow(u, '#9fc2ff', 100, 100, 85)}${sombra(100, 176, 70)}
      <g transform="translate(26 60) rotate(-14)"><g class="a flota" ${st({ t: '2.6s', y: '-8px', dl: '-.4s' })}>${ficha(u, 5, 4)}</g></g>
      <g transform="translate(128 60) rotate(14)"><g class="a flota" ${st({ t: '2.6s', y: '-8px', dl: '-1.4s' })}>${ficha(u, 1, 3)}</g></g>
      <g transform="translate(77 38)"><g class="a flota" ${st({ t: '2.6s', y: '-11px', dl: '-.9s' })}>${ficha(u, 6, 3)}</g></g>`),

    dominoMesa: (u) => svg(`<defs>${fichaDefs(u)}</defs>${glow(u, '#9fc2ff', 100, 100, 85)}${sombra(100, 176, 70)}
      ${[[26, 62, -14, 5, 4, 0], [77, 40, 0, 6, 3, .25], [128, 62, 14, 1, 3, .5]].map(([x, y, r, a, b, d]) => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="a meneo" ${st({ t: '2.4s', r: '7deg', o: '50% 100%', dl: `${d}s` })}>${ficha(u, a, b)}</g></g>`).join('')}`),

    medalla: (u) => svg(`<defs>${rg(`${u}-md`, ['#ffe680', '#ffcc1f', '#efa300'], .35, .3, .85)}<clipPath id="${u}-mc"><circle cx="100" cy="74" r="56"/></clipPath></defs>${glow(u, '#ffd84a', 100, 80, 85)}
      <g class="a vaiven" ${st({ t: '2.8s', r: '6deg', o: '50% 0%' })}>
      <g class="a cinta" ${st({ t: '1.6s', k: '3deg', o: '50% 0%' })}><path d="M64 100H136V190L100 170L64 190Z" fill="#e3342f"/><path d="M88 100H112V176L100 170L88 176Z" fill="#fbfaf6"/><path d="M64 100H136V116H64Z" fill="#000" opacity=".12"/></g>
      <circle cx="100" cy="78" r="56" fill="#d98a00"/><circle cx="100" cy="74" r="56" fill="url(#${u}-md)"/><circle cx="100" cy="74" r="44" fill="none" stroke="#e8a400" stroke-width="3"/>
      <g clip-path="url(#${u}-mc)"><rect class="a pasa" ${st({ t: '2.8s', x0: '-260%', x1: '420%' })} x="70" y="10" width="20" height="130" fill="#fff" opacity=".55"/><rect class="a pasa" ${st({ t: '2.8s', x0: '-260%', x1: '420%', dl: '.12s' })} x="96" y="10" width="7" height="130" fill="#fff" opacity=".4"/></g>
      <path class="a pulso" ${st({ t: '1.8s', s: 1.12 })} d="M100 52l6.5 13.5 14.8 2.1-10.7 10.4 2.5 14.7-13.1-7-13.1 7 2.5-14.7-10.7-10.4 14.8-2.1z" fill="#fff2b8" opacity=".9"/></g>`),

    fuego: (u) => svg(`<defs>${lg(`${u}-f1`, ['#ff8a3d', '#f0480f'], 0, 1)}${lg(`${u}-f2`, ['#ffb347', '#ff7a1f'], 0, 1)}${lg(`${u}-f3`, ['#fff3a0', '#ffd23f'], 0, 1)}</defs>${glow(u, '#ff8a3d', 100, 120, 85, 'bloom', { t: '1.6s', s: 1.18 })}
      <g class="a llama" ${st({ t: '.9s', o: '50% 100%' })}><path d="M100 18C122 50 162 70 162 122C162 162 134 188 100 188C66 188 38 162 38 122C38 92 56 76 66 58C70 76 78 86 88 88C84 64 90 40 100 18Z" fill="url(#${u}-f1)"/></g>
      <g class="a llama" ${st({ t: '.7s', o: '50% 100%', dl: '-.3s' })}><path d="M102 56C118 80 146 96 146 132C146 160 126 180 100 180C74 180 54 160 54 132C54 110 66 98 74 86C78 100 84 106 92 108C90 90 94 72 102 56Z" fill="url(#${u}-f2)"/></g>
      <g class="a llama" ${st({ t: '.55s', o: '50% 100%', dl: '-.15s' })}><path d="M100 92C112 110 130 120 130 144C130 164 116 176 100 176C84 176 70 164 70 144C70 128 80 118 86 108C90 118 94 120 98 120C96 110 96 100 100 92Z" fill="url(#${u}-f3)"/></g>
      <path d="M70 120C68 140 76 158 90 166" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round" fill="none"/>
      ${[[56, 50, 5, 0], [146, 40, 4, .7], [158, 74, 3, 1.3], [44, 90, 3, .4]].map(([x, y, r, d]) => `<circle class="a sube" ${st({ t: '2s', y: '-36px', dl: `-${d}s` })} cx="${x}" cy="${y}" r="${r}" fill="#ff7a1f"/>`).join('')}`),

    buho: (u) => svg(`<defs>${lg(`${u}-bd`, ['#9a6542', '#6e4127'], 0, 1)}${lg(`${u}-hd`, ['#a26b46', '#7a4a2d'], 0, 1)}${lg(`${u}-al`, ['#c48a5a', '#9c6236'], 0, 1)}
      <radialGradient id="${u}-lu"><stop offset="0" stop-color="#ffd84a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd84a" stop-opacity="0"/></radialGradient></defs>
      ${glow(u, '#ffcf7a', 100, 100, 88)}
      <g class="a hoja" ${st({ t: '3s', r: '-12deg', o: '100% 50%' })}><ellipse cx="22" cy="168" rx="13" ry="6" fill="#6aa04a" transform="rotate(-25 22 168)"/></g>
      <g class="a hoja" ${st({ t: '3s', r: '12deg', o: '0% 50%', dl: '-1.5s' })}><ellipse cx="178" cy="166" rx="13" ry="6" fill="#6aa04a" transform="rotate(25 178 166)"/></g>
      <path d="M8 176C60 167 140 167 192 173L192 183C140 177 60 178 8 186Z" fill="#6b3a1f"/>
      <g class="a flota" ${st({ t: '3s', y: '-4px' })}>
        <g class="a aleteo" ${st({ t: '1.1s', r: '-16deg', o: '85% 10%' })}><path d="M58 92C36 98 30 132 44 156C52 150 64 130 66 106Z" fill="url(#${u}-al)"/><path d="M48 120C46 132 48 142 52 148" stroke="#7a4524" stroke-width="2" stroke-linecap="round" fill="none" opacity=".6"/></g>
        <g class="a aleteo-d" ${st({ t: '1.1s', r: '-16deg', o: '15% 10%' })}><path d="M142 92C164 98 170 132 156 156C148 150 136 130 134 106Z" fill="url(#${u}-al)"/><path d="M152 120C154 132 152 142 148 148" stroke="#7a4524" stroke-width="2" stroke-linecap="round" fill="none" opacity=".6"/></g>
        <ellipse cx="100" cy="122" rx="46" ry="48" fill="url(#${u}-bd)"/>
        <ellipse cx="100" cy="130" rx="31" ry="33" fill="#3e2416"/>
        <circle class="a bloom" ${st({ t: '2.4s', s: 1.3 })} cx="100" cy="130" r="20" fill="url(#${u}-lu)"/>
        <g class="a vaiven" ${st({ t: '3s', r: '8deg' })}><path d="M105 117A14 14 0 1 0 107 143A11 11 0 1 1 105 117Z" fill="#ffc93c"/></g>
        <path class="a brilla" ${st({ t: '1.6s' })} d="${s4(120, 118, 6)}" fill="#ffd84a"/><path class="a brilla" ${st({ t: '1.9s', dl: '-.8s' })} d="${s4(82, 144, 5)}" fill="#ffd84a"/>
        <circle class="a brilla" ${st({ t: '1.4s', dl: '-.4s' })} cx="84" cy="117" r="2.2" fill="#ffd84a"/><circle class="a brilla" ${st({ t: '1.7s', dl: '-1.1s' })} cx="118" cy="146" r="2.2" fill="#ffd84a"/>
        <g class="a meneo" ${st({ t: '2.2s', r: '7deg', o: '70% 100%' })}><path d="M58 44L50 12L80 30Z" fill="#6e4127"/></g>
        <g class="a meneo" ${st({ t: '2.2s', r: '7deg', o: '30% 100%', dl: '-1.1s' })}><path d="M142 44L150 12L120 30Z" fill="#6e4127"/></g>
        <path d="M52 64C52 34 72 24 100 24C128 24 148 34 148 64C148 92 128 102 100 102C72 102 52 92 52 64Z" fill="url(#${u}-hd)"/>
        <circle cx="78" cy="62" r="24" fill="#f6e0bb"/><circle cx="122" cy="62" r="24" fill="#f6e0bb"/>
        <g class="a ojos" ${st({ t: '2.6s', y: '3px' })}><path d="M65 64Q78 52 91 64" stroke="#3b2416" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M109 64Q122 52 135 64" stroke="#3b2416" stroke-width="5" stroke-linecap="round" fill="none"/></g>
        <g class="a bob" ${st({ t: '1.3s', y: '2px' })}><path d="M92 70H108L100 86Z" fill="#ffa31a"/><path d="M94 71H104L100 78Z" fill="#ffd27a"/></g>
      </g>
      ${[84, 116].map((x, i) => `<g class="a meneo" ${st({ t: '1.6s', r: '6deg', o: '50% 0%', dl: `-${i * .8}s` })}>${[-6, 0, 6].map(dx => `<ellipse cx="${x + dx}" cy="172" rx="3.6" ry="6" fill="#ffb020"/>`).join('')}</g>`).join('')}`),

    copa: (u) => svg(`<defs></defs>${glow(u, '#ffd84a', 100, 90, 88)}${sombra(100, 184, 50)}
      <g class="a flota" ${st({ t: '3s', y: '-5px' })}>${copaOro(u, `<g class="a pulso" ${st({ t: '1.6s', s: 1.14 })}><g class="a vaiven" ${st({ t: '2.4s', r: '8deg' })}><path d="M100 44l9 18 20 3-14.5 14 3.5 20-18-9.5-18 9.5 3.5-20-14.5-14 20-3z" fill="#fff6d6" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></g></g>`)}</g>
      ${sparks([[22, 60, 7], [180, 120, 6], [176, 40, 5], [30, 140, 4]])}`),

    // Vector original de Figma: "isotype torneos betaso orange" (238:32657). Partes: contorno, copa con asas, "b" y sus 3 puntos.
    torneo: (u) => svg(`<defs><linearGradient id="${u}-tg" x1="70" y1="116" x2="70" y2="4.9" gradientUnits="userSpaceOnUse"><stop stop-color="#F18B1C"/><stop offset="1" stop-color="#BC3A00"/></linearGradient>
      <clipPath id="${u}-tc"><path d="${TORNEO_COPA}" clip-rule="evenodd"/></clipPath></defs>${glow(u, '#ff9a3c', 100, 92, 88)}${sombra(100, 186, 46)}
      <g class="a vaiven" ${st({ t: '3s', r: '4deg', o: '50% 100%' })}><g transform="translate(30 38)">
        <path d="${TORNEO_BORDE}" fill="white" fill-rule="evenodd" clip-rule="evenodd"/>
        <path d="${TORNEO_COPA}" fill="url(#${u}-tg)" fill-rule="evenodd" clip-rule="evenodd"/>
        <g clip-path="url(#${u}-tc)"><rect class="a pasa" ${st({ t: '3s', x0: '-200%', x1: '900%' })} x="10" y="-10" width="16" height="140" fill="#fff" opacity=".35"/></g>
        <g class="a flota" ${st({ t: '2.4s', y: '-4px' })}>
          ${[[50.2, 62.1], [69.6, 75.3], [89.4, 88.5]].map(([x, y], i) => `<circle class="a punto-b" ${st({ t: '2.2s', dl: `${i * .22}s` })} cx="${x}" cy="${y}" r="6.2" fill="#F18B1C"/>`).join('')}
          <path d="${TORNEO_B}" fill="#F7F8F8"/></g>
      </g></g>`),

    copaFuego: (u) => svg(`<defs>${lg(`${u}-fe`, ['#ff7a5a', '#e3342f'], 0, 1)}</defs>${glow(u, '#ffb84a', 100, 90, 88)}${sombra(100, 184, 50)}
      <g class="a flota" ${st({ t: '3.2s', y: '-4px' })}>${copaOro(u, `<g class="a llama" ${st({ t: '.7s', o: '50% 100%' })}><path d="M100 46C108 58 122 64 122 80C122 92 112 100 100 100C88 100 78 92 78 80C78 70 84 66 88 60C90 66 94 70 97 70C96 62 97 54 100 46Z" fill="url(#${u}-fe)"/><path d="M100 70C104 76 110 80 110 86C110 92 106 96 100 96C94 96 90 92 90 86C90 82 93 80 95 76C96 80 98 80 99 80C99 77 99 74 100 70Z" fill="#ffd2c2"/></g>
        <g class="a cinta" ${st({ t: '1.4s', k: '-4deg', o: '0% 50%' })}><path d="M30 96C70 78 118 110 170 84L176 100C122 126 74 96 36 112Z" fill="#e3342f"/><path d="M30 96C70 78 118 110 170 84L171 88C120 114 72 82 31 100Z" fill="#ff6b5a"/></g>`)}</g>`),

    truco: (u) => svg(`<defs>${oroDefs(u)}</defs>${glow(u, '#ffb47a', 100, 100, 88)}
      ${[['dorso', 14, 62, -18, '-3deg', '-9deg'], ['rey', 50, 42, -7, '-2deg', '-6deg'], ['caballo', 88, 38, 5, '2deg', '6deg'], ['as', 120, 52, 16, '3deg', '9deg']].map(([t, x, y, r, a, b], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="a abanico" ${st({ t: '2.6s', o: '50% 100%', r0: a, r1: b, dl: `-${i * .15}s` })}>${carta(u, t)}</g></g>`).join('')}`),

    ludo: (u) => svg(`<defs>${lg(`${u}-dd`, ['#ffffff', '#e8eaef'], 1, 1)}</defs>${glow(u, '#7ef0c4', 100, 110, 86)}${sombra(100, 182, 72)}
      ${[['#43d17e', '#178a46', 74, 140, .9], ['#ffd84a', '#e09b00', 126, 140, .9], ['#ff5a4d', '#c81e1e', 40, 170, 1.15], ['#4f8dff', '#1c47c8', 160, 170, 1.15]].map(([a, b, x, y, s], i) => `<g transform="translate(${x} ${y}) scale(${s * 1.3})"><g class="a salto" ${st({ t: '1.6s', y: '-12px', dl: `${[.4, .6, 0, .2][i]}s`, o: '50% 100%' })}>${peon(u, a, b, 'q' + i)}</g></g>`).join('')}
      <g transform="translate(100 150)"><g class="a rueda" ${st({ t: '2.8s' })}><rect x="-27" y="-27" width="54" height="54" rx="12" fill="#c9ccd4"/><rect x="-27" y="-30" width="54" height="54" rx="12" fill="url(#${u}-dd)"/>${[[-13, -16], [13, -16], [-13, -3], [13, -3], [-13, 10], [13, 10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.6" fill="#16181d"/>`).join('')}</g></g>`),

    caida: (u) => svg(`<defs>${oroDefs(u)}</defs>${glow(u, '#d49bff', 100, 100, 88)}
      ${[['dorso', 30, 52, -12, '-3deg', '-8deg'], ['caballo', 72, 40, 0, '-2deg', '2deg'], ['as', 112, 50, 12, '3deg', '8deg']].map(([t, x, y, r, a, b], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="a abanico" ${st({ t: '2.8s', o: '50% 100%', r0: a, r1: b, dl: `-${i * .2}s` })}>${carta(u, t)}</g></g>`).join('')}`),

    guantes: (u) => {
      const guante = (g1, g2, id) => `${lg(`${u}-${id}`, [g1, g2], 1, 1)}<path d="M40 64C40 40 62 30 86 34C108 38 118 56 114 78C110 100 92 110 70 106L52 104C44 102 40 96 40 88Z" fill="url(#${u}-${id})"/>
        <ellipse cx="86" cy="104" rx="14" ry="9" fill="url(#${u}-${id})" transform="rotate(-20 86 104)"/><path d="M58 46C66 40 80 38 92 42" stroke="#fff" stroke-opacity=".45" stroke-width="6" stroke-linecap="round" fill="none"/>
        <rect x="20" y="60" width="26" height="50" rx="7" fill="${g2}"/><rect x="24" y="76" width="18" height="18" rx="3" fill="#f3c06b"/>`;
      return svg(`${glow(u, '#ffd84a', 100, 90, 80, 'bloom', { t: '1.6s', s: 1.2 })}
        <g class="a golpe-d" ${st({ t: '1.6s' })}><g transform="translate(-14 20)">${guante('#4f8dff', '#1c47c8', 'gl')}</g></g>
        <g class="a golpe-i" ${st({ t: '1.6s' })}><g transform="translate(214 20) scale(-1 1)">${guante('#ff6b5a', '#c81e1e', 'gr')}</g></g>
        <g class="a impacto" ${st({ t: '1.6s', o: '50% 50%' })}>${[[100, 38, 100, 24], [86, 42, 78, 30], [114, 42, 122, 30], [96, 120, 92, 134], [106, 120, 112, 134]].map(([a, b, c, d]) => `<path d="M${a} ${b}L${c} ${d}" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`);
    },

    emoji: (u) => svg(`<defs>${lg(`${u}-bb`, ['#ffffff', '#e3e6ec'], 1, 1)}${rg(`${u}-em`, ['#ffe66b', '#ffcc1f', '#f2a100'], .38, .32, .8)}</defs>${glow(u, '#c9b8ff', 100, 100, 86)}
      <g class="a flota" ${st({ t: '3.2s', y: '-6px', dl: '-1s' })}><g class="a vaiven" ${st({ t: '3s', r: '3deg', o: '20% 100%' })}><path d="M48 40H130C150 40 160 52 160 70V96C160 114 148 126 130 126H64L40 148L46 124C32 120 24 110 24 94V64C24 50 34 40 48 40Z" fill="url(#${u}-bb)"/><path d="M40 60C42 52 48 48 58 48" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/></g></g>
      <g class="a rebota" ${st({ t: '1.4s', y: '-6px', o: '50% 100%' })}><circle cx="128" cy="128" r="50" fill="url(#${u}-em)"/>
      <g class="a ojos" ${st({ t: '1.8s', y: '-2px' })}><path d="M104 118Q112 108 120 118" stroke="#5a2d0c" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M136 118Q144 108 152 118" stroke="#5a2d0c" stroke-width="5" stroke-linecap="round" fill="none"/></g>
      <g class="a boca" ${st({ t: '1.4s', o: '50% 0%' })}><path d="M106 134H150C150 150 140 160 128 160C116 160 106 150 106 134Z" fill="#6b1f1f"/><ellipse cx="128" cy="152" rx="11" ry="6" fill="#ff8a8a"/></g>
      <ellipse cx="108" cy="102" rx="10" ry="6" fill="#fff" opacity=".5" transform="rotate(-30 108 102)"/></g>`),

    estrella: (u) => {
      const star = (cx, cy, R, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; d += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`; } return d + 'Z'; };
      return svg(`<defs>${lg(`${u}-pu`, ['#8a4ee0', '#5a24a8', '#43177f'], 1, 1)}${lg(`${u}-or`, ['#ffc05a', '#ff8a1f'], 1, 1)}</defs>${glow(u, '#b08aff', 100, 84, 88)}${sombra(100, 186, 46)}
        <rect x="56" y="150" width="88" height="32" rx="8" fill="#3c1670"/><rect x="56" y="146" width="88" height="30" rx="8" fill="#5a24a8"/><rect x="84" y="156" width="32" height="9" rx="2" fill="#e8c46a"/><path d="M92 124H108L112 148H88Z" fill="#4a1c8c"/>
        <g class="a vaiven" ${st({ t: '3s', r: '6deg', o: '50% 100%' })}><path d="${star(100, 80, 64, 30)}" fill="url(#${u}-pu)" stroke="#6b32c0" stroke-width="12" stroke-linejoin="round"/>
        <path d="M70 52C76 44 86 40 94 40" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round" fill="none"/>
        <g class="a pulso" ${st({ t: '1.4s', s: 1.18 })}><path class="a gira" ${st({ t: '8s' })} d="${star(100, 80, 24, 11)}" fill="url(#${u}-or)" stroke="#ff9a2a" stroke-width="5" stroke-linejoin="round"/></g></g>
        ${sparks([[22, 60, 7], [182, 130, 6], [170, 40, 4], [34, 150, 4]])}`);
    },

    estrategia: (u) => svg(`<defs>${lg(`${u}-pz`, ['#8e4cf0', '#5a22c0'], 1, 1)}</defs>${glow(u, '#ffd27a', 100, 96, 88)}
      ${[[100, 148, 72, 196], [100, 148, 128, 196], [100, 148, 100, 198]].map(([a, b, c, d]) => `<path d="M${a} ${b}L${c} ${d}" stroke="#8a4a22" stroke-width="9" stroke-linecap="round"/>`).join('')}
      <g class="a vaiven" ${st({ t: '3.4s', r: '2deg', o: '50% 100%' })}>
      <rect x="24" y="38" width="152" height="114" rx="18" fill="url(#${u}-pz)"/><rect x="36" y="50" width="128" height="90" rx="8" fill="#fdf1de"/>
      <rect x="84" y="26" width="32" height="20" rx="7" fill="#ffc93c"/><rect x="92" y="30" width="16" height="6" rx="3" fill="#fff" opacity=".5"/>
      ${[[62, 74, 0], [124, 116, .6]].map(([x, y, d]) => `<g class="a pulso" ${st({ t: '1.6s', s: 1.18, dl: `${d}s` })}><path d="M${x - 10} ${y - 10}L${x + 10} ${y + 10}M${x + 10} ${y - 10}L${x - 10} ${y + 10}" stroke="#e3342f" stroke-width="8" stroke-linecap="round"/></g>`).join('')}
      ${[[136, 72, .3], [60, 118, .9]].map(([x, y, d]) => `<circle class="a rebota" ${st({ t: '1.6s', y: '-4px', dl: `${d}s` })} cx="${x}" cy="${y}" r="10" fill="none" stroke="#2f6fe8" stroke-width="7"/>`).join('')}
      <path class="a dibuja" ${st({ t: '3s', len: 90 })} d="M74 112C88 112 102 102 112 86" stroke="#ffb000" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path class="a pulso" ${st({ t: '1.5s', s: 1.2 })} d="M106 80L120 76L118 92Z" fill="#ffb000" stroke="#ffb000" stroke-width="3" stroke-linejoin="round"/></g>`),

    monedas: (u) => {
      const moneda = (cx, cy, estrella) => `<path d="M${cx - 46} ${cy}V${cy + 14}A46 15 0 0 0 ${cx + 46} ${cy + 14}V${cy}Z" fill="#e57c00"/><ellipse cx="${cx}" cy="${cy}" rx="46" ry="15" fill="url(#${u}-mo)"/><ellipse cx="${cx}" cy="${cy}" rx="36" ry="10.5" fill="none" stroke="#ffe08a" stroke-opacity=".7" stroke-width="2"/>`
        + (estrella ? `<path d="M${cx} ${cy - 9}l3.6 5.4 6.6.6-5 4 1.6 6-6.8-3.4-6.8 3.4 1.6-6-5-4 6.6-.6z" fill="#ffb000" stroke="#ffe08a" stroke-width="1.2" stroke-linejoin="round"/>` : '');
      return svg(`<defs>${lg(`${u}-mo`, ['#ffd45a', '#ffae1a'], 1, 1)}</defs>${glow(u, '#ffd84a', 100, 110, 88)}${sombra(100, 186, 56)}
        <g class="a bob" ${st({ t: '2s', y: '-2px', dl: '-.6s' })}>${moneda(98, 160, false)}</g>
        <g class="a bob" ${st({ t: '2s', y: '-4px', dl: '-.3s' })}>${moneda(104, 134, false)}</g>
        <g class="a bob" ${st({ t: '2s', y: '-5px' })}>${moneda(96, 108, false)}</g>
        <g class="a moneda" ${st({ t: '2.6s', y: '-22px', o: '50% 50%' })}>${moneda(102, 80, true)}<ellipse cx="86" cy="76" rx="10" ry="3" fill="#fff" opacity=".6"/></g>
        ${sparks([[30, 70, 7], [172, 60, 6], [160, 140, 5]])}`);
    },
  };


  // --- Imágenes originales de Figma separadas en capas (Magnific: segmentación + relleno de lo oculto) ---
  // Cada capa es el lienzo completo (misma posición que en la imagen original); "o" = origen de la transformación (centro/base de la pieza).
  const CAPAS = {
    calendario: [
      { f: 'calendario-base' },
      { f: 'calendario-hoja', c: 'hoja', o: '60% 33%', v: { t: '2.6s', r: '6deg' } },
      { f: 'calendario-anilloI', c: 'meneo', o: '53.2% 23.5%', v: { t: '2.4s', r: '5deg' } },
      { f: 'calendario-anilloD', c: 'meneo', o: '75.2% 31%', v: { t: '2.4s', r: '5deg', dl: '-1.2s' } },
      { g: [29.9, 29.7, 12, '#ffd84a'], v: { t: '1.9s', s: 1.3 } },
      { g: [87.4, 51, 12, '#ffd84a'], v: { t: '2.1s', s: 1.3, dl: '-1.1s' } },
      { f: 'calendario-estrellaI', c: 'destello', o: '29.9% 29.7%', v: { t: '1.9s' } },
      { f: 'calendario-estrellaIp', c: 'destello', o: '21.1% 34.9%', v: { t: '2.3s', dl: '-.7s' } },
      { f: 'calendario-estrellaD', c: 'destello', o: '87.4% 51%', v: { t: '2.1s', dl: '-1.1s' } },
      { f: 'calendario-estrellaDp', c: 'destello', o: '86.7% 63.3%', v: { t: '1.7s', dl: '-.4s' } },
      { f: 'calendario-punto1', c: 'pulso', o: '26.3% 20.2%', v: { t: '1.5s', s: 1.4 } },
      { f: 'calendario-punto2', c: 'pulso', o: '93.6% 58.9%', v: { t: '1.8s', s: 1.4, dl: '-.9s' } },
    ],
    partidas: [
      { f: 'partidas-base' },
      // las 3 cartas se mecen juntas desde un mismo punto (detrás del tablero), con amplitudes parecidas: no se ven cortes entre ellas
      { f: 'partidas-basto', c: 'vaiven', o: '62% 64%', v: { t: '3s', r: '6deg' } },
      { f: 'partidas-espada', c: 'vaiven', o: '62% 64%', v: { t: '3s', r: '5.5deg' } },
      { f: 'partidas-copa', c: 'vaiven', o: '62% 64%', v: { t: '3s', r: '5deg' } },
      { f: 'partidas-domino', c: 'vaiven', o: '14% 51%', v: { t: '3.4s', r: '6deg', dl: '-1.2s' } },
      { f: 'partidas-tablero' },
      { g: [50.1, 58.5, 14, '#ffd84a'], v: { t: '1.8s', s: 1.3 } },
      { f: 'partidas-estrella', c: 'pulso', o: '50.1% 58.5%', v: { t: '1.8s', s: 1.15 } },
      { f: 'partidas-rojo', c: 'salto', o: '27.8% 89%', v: { t: '1.6s', y: '-12px', dl: '0s' } },
      { f: 'partidas-azul', c: 'salto', o: '37.6% 91%', v: { t: '1.6s', y: '-12px', dl: '.2s' } },
      { f: 'partidas-amarillo', c: 'salto', o: '72.9% 89%', v: { t: '1.6s', y: '-12px', dl: '.6s' } },
      { f: 'partidas-verde', c: 'salto', o: '61.1% 91%', v: { t: '1.6s', y: '-12px', dl: '.4s' } },
    ],
    reloj: [
      { grupo: { c: 'respira', o: '50% 50%', v: { t: '5s' } }, capas: [
      { f: 'reloj-base' },
      { f: 'reloj-horario', c: 'gira', o: '50% 50%', v: { t: '36s' } },
      { f: 'reloj-minutero', c: 'gira', o: '50% 50%', v: { t: '6s' } },
      { f: 'reloj-centro', c: 'pulso', o: '50% 50%', v: { t: '1.6s', s: 1.08 } },
      ] },
    ],
    fuego: [
      { g: [47, 72, 34, '#ffcf3a'], v: { t: '2.4s', s: 1.25 } },
      { f: 'fuego-exterior', c: 'llama', o: '50% 99%', v: { t: '.9s' } },
      { f: 'fuego-medio', c: 'llama', o: '47.7% 97.6%', v: { t: '.75s', dl: '-.3s' } },
      { f: 'fuego-interior', c: 'llama', o: '46.4% 96.9%', v: { t: '.6s', dl: '-.15s' } },
      { f: 'fuego-gotaI', c: 'sube', o: '24.2% 24.8%', v: { t: '2.2s', y: '-16px' } },
      { f: 'fuego-gotaD', c: 'sube', o: '69.4% 15.3%', v: { t: '2.6s', y: '-18px', dl: '-1.1s' } },
    ],
    truco: [
      { f: 'truco-trasera', c: 'abanico', o: '44.3% 68.9%', v: { t: '3s', r0: '1deg', r1: '-5deg' } },
      { f: 'truco-dos', c: 'abanico', o: '50.8% 68.5%', v: { t: '3s', r0: '.5deg', r1: '-3.5deg', dl: '-.12s' } },
      { f: 'truco-seis', c: 'abanico', o: '56.3% 69.1%', v: { t: '3s', r0: '0deg', r1: '-2deg', dl: '-.24s' } },
      { f: 'truco-as' },
      { g: [69.3, 46.6, 26, '#ffd84a'], v: { t: '2s', s: 1.25 } },
      { f: 'truco-copa', c: 'pulso', o: '69.3% 46.6%', v: { t: '2s', s: 1.05 } },
    ],
    caida: [
      { f: 'caida-trasera', c: 'abanico', o: '45.3% 63.4%', v: { t: '3s', r0: '1deg', r1: '-5deg' } },
      { f: 'caida-doce', c: 'abanico', o: '48.1% 63.3%', v: { t: '3s', r0: '.5deg', r1: '-3.5deg', dl: '-.12s' } },
      { f: 'caida-once', c: 'abanico', o: '53.5% 65%', v: { t: '3s', r0: '0deg', r1: '-2deg', dl: '-.24s' } },
      { f: 'caida-as' },
      { g: [70.9, 49.8, 26, '#ffd84a'], v: { t: '2s', s: 1.25 } },
      { f: 'caida-moneda', c: 'pulso', o: '70.9% 49.8%', v: { t: '2s', s: 1.06 } },
    ],
    guantes: [
      { f: 'guantes-azul', c: 'golpe-d', o: '8% 55%', v: { t: '1.6s' } },
      { f: 'guantes-rojo', c: 'golpe-i', o: '92% 55%', v: { t: '1.6s' } },
      { f: 'guantes-impacto', c: 'impacto', o: '50% 45%', v: { t: '1.6s' } },
    ],
    emoji: [
      { grupo: { c: 'respira', o: '30% 85%', v: { t: '5s' } }, capas: [
        { f: 'emoji-burbuja', c: 'vaiven', o: '42% 80%', v: { t: '3.4s', r: '3deg' } },
      ] },
      { grupo: { c: 'rebota', o: '69% 92%', v: { t: '1.6s', y: '-8px', dl: '-.5s' } }, capas: [
        { f: 'emoji-cara' },
        { f: 'emoji-ojoI', c: 'ojos', o: '57.1% 57.3%', v: { t: '2s', y: '-3px' } },
        { f: 'emoji-ojoD', c: 'ojos', o: '82.7% 57.3%', v: { t: '2s', y: '-3px' } },
        { f: 'emoji-boca', c: 'boca-abre', o: '70.1% 65.5%', v: { t: '2s' } },
      ] },
    ],
    estrella: [
      { f: 'estrella-base' },
      { f: 'estrella-chispa1', c: 'pulso', o: '1.6% 43.5%', v: { t: '1.5s', s: 1.5, dl: '-.3s' } },
      { f: 'estrella-chispa2', c: 'destello', o: '9.9% 32.2%', v: { t: '1.9s' } },
      { f: 'estrella-chispa3', c: 'destello', o: '10.4% 49.7%', v: { t: '2.2s', dl: '-1.1s' } },
      { f: 'estrella-chispa4', c: 'destello', o: '82.8% 79.6%', v: { t: '1.7s', dl: '-.6s' } },
      { f: 'estrella-chispa5', c: 'destello', o: '95.7% 78.4%', v: { t: '2.1s', dl: '-1.4s' } },
      { f: 'estrella-chispa6', c: 'pulso', o: '96.8% 65.3%', v: { t: '1.7s', s: 1.5, dl: '-.9s' } },
      { f: 'estrella-estrella', c: 'vaiven', o: '50% 60%', v: { t: '3s', r: '3deg' } },
      { g: [54, 34, 30, '#ffb347'], v: { t: '2.4s', s: 1.3 } },
      { f: 'estrella-naranja', c: 'destello', o: '54% 34%', v: { t: '2.4s' } },
    ],
    estrategia: [
      { grupo: { c: 'vaiven', o: '50% 96%', v: { t: '3.6s', r: '2.5deg' } }, capas: [
      { f: 'estrategia-base' },
      { f: 'estrategia-flecha', c: 'pulso', o: '36% 50%', v: { t: '1.6s', s: 1.06 } },
      { f: 'estrategia-x1', c: 'pulso-vaiven', o: '33.2% 33%', v: { t: '1.8s', s: 1.1, r: '9deg' } },
      { f: 'estrategia-x2', c: 'pulso-vaiven', o: '62.3% 52.4%', v: { t: '1.8s', s: 1.1, r: '9deg', dl: '-.9s' } },
      { f: 'estrategia-o1', c: 'rebota', o: '68.5% 38.6%', v: { t: '1.4s', y: '-4px', dl: '-.3s' } },
      { f: 'estrategia-o2', c: 'rebota', o: '30.2% 62%', v: { t: '1.4s', y: '-4px', dl: '-1s' } },
      ] },
    ],
    monedas: [
      { f: 'monedas-m4', c: 'pila pila4', o: '50.6% 81%', v: { t: '3.4s' } },
      { f: 'monedas-m3', c: 'pila pila3', o: '55% 64%', v: { t: '3.4s' } },
      { f: 'monedas-m2', c: 'pila pila2', o: '44.5% 50%', v: { t: '3.4s' } },
      { f: 'monedas-m1', c: 'pila pila1', o: '51% 34%', v: { t: '3.4s' } },
    ],
    domino: [
      { f: 'domino-izq', c: 'flota', o: '27% 47%', v: { t: '2.8s', y: '-5px', dl: '-.93s' } },
      { f: 'domino-der', c: 'flota', o: '73% 47%', v: { t: '2.8s', y: '-5px', dl: '-1.87s' } },
      { f: 'domino-medio', c: 'flota', o: '50% 44%', v: { t: '2.8s', y: '-6px' } },
    ],
    dominoMesa: [
      { f: 'domino-izq', c: 'meneo', o: '27% 70%', v: { t: '2.4s', r: '4deg', dl: '-.5s' } },
      { f: 'domino-der', c: 'meneo', o: '73% 70%', v: { t: '2.4s', r: '4deg' } },
      { f: 'domino-medio', c: 'meneo', o: '50% 68%', v: { t: '2.4s', r: '3deg', dl: '-.25s' } },
    ],
    medalla: [
      { g: [50, 34, 72, '#ffd84a'], v: { t: '2.6s', s: 1.25 } },
      { f: 'medalla-cinta', c: 'cinta', o: '50% 58%', v: { t: '2.2s', k: '2deg', dl: '-.6s' } },
      { f: 'medalla-disco', c: 'vaiven', o: '50% 3%', v: { t: '2.6s', r: '3deg' } },
      { metal: 'medalla-disco', c: 'vaiven', o: '50% 3%', v: { t: '2.6s', r: '3deg' } },
    ],
    copa: [
      { f: 'copa-base' },
      { f: 'copa-cuerpo', c: 'pulso', o: '48% 66%', v: { t: '2.4s', s: 1.03 } },
      { g: [54.6, 29.5, 26, '#fff3c4'], v: { t: '2.4s', s: 1.3 } },
      { f: 'copa-estrella', c: 'pulso', o: '54.6% 29.5%', v: { t: '2.4s', s: 1.12 } },
      { f: 'copa-chispa1', c: 'destello', o: '9.5% 29%', v: { t: '1.9s', dl: '-.4s' } },
      { f: 'copa-chispa2', c: 'destello', o: '9.9% 46.2%', v: { t: '1.6s', dl: '-1.1s' } },
      { f: 'copa-punto1', c: 'pulso', o: '1% 40%', v: { t: '1.5s', s: 1.4, dl: '-.7s' } },
      { f: 'copa-punto2', c: 'pulso', o: '96.3% 61.9%', v: { t: '1.7s', s: 1.4, dl: '-.2s' } },
      { f: 'copa-chispa3', c: 'destello', o: '81.9% 76.3%', v: { t: '1.7s', dl: '-.9s' } },
      { f: 'copa-chispa4', c: 'destello', o: '95.5% 75%', v: { t: '2.1s', dl: '-1.5s' } },
    ],
    copaFuego: [
      { f: 'copaFuego-base' },
      { f: 'copaFuego-cinta', c: 'cinta', o: '49% 56%', v: { t: '2.2s', k: '2deg' } },
      { g: [49, 28, 38, '#ff7a3c'], v: { t: '1.6s', s: 1.3 } },
      { f: 'copaFuego-emblema', c: 'llama', o: '49% 44%', v: { t: '.9s' } },
    ],
    // Búho (vista 8): base sin piezas + 15 capas. g = brillo (bloom) que crece y se contrae detrás de la pieza.
    buho: [
      { f: 'buho-base' },
      { f: 'buho-hojaI', c: 'hoja', o: '22% 88%', v: { t: '3s', r: '-12deg' } },
      { f: 'buho-hojaD', c: 'hoja', o: '76% 88%', v: { t: '3s', r: '12deg', dl: '-1.5s' } },
      { f: 'buho-pataI', c: 'meneo', o: '39.3% 80.5%', v: { t: '1.8s', r: '5deg' } },
      { f: 'buho-pataD', c: 'meneo', o: '60.6% 80.3%', v: { t: '1.8s', r: '5deg', dl: '-.9s' } },
      { g: [50.1, 64.2, 30, '#ffd84a'], v: { t: '2.6s', s: 1.3 } },
      { g: [59.2, 56.6, 16, '#ffd84a'], v: { t: '1.9s', s: 1.4, dl: '-.6s' } },
      { g: [37.6, 71, 13, '#ffd84a'], v: { t: '2.2s', s: 1.4, dl: '-1.2s' } },
      { f: 'buho-luna', c: 'pulso', o: '50.1% 64.2%', v: { t: '2.6s', s: 1.07 } },
      { f: 'buho-estrellaG', c: 'destello', o: '59.2% 56.6%', v: { t: '1.9s', dl: '-.6s' } },
      { f: 'buho-estrellaP', c: 'destello', o: '37.6% 71%', v: { t: '2.2s', dl: '-1.2s' } },
      { f: 'buho-punto1', c: 'pulso', o: '38.1% 55%', v: { t: '1.5s', s: 1.45, dl: '-.3s' } },
      { f: 'buho-punto2', c: 'pulso', o: '63.5% 65%', v: { t: '1.7s', s: 1.45, dl: '-.9s' } },
      { f: 'buho-alaI', c: 'aleteo', o: '30% 47%', v: { t: '1.1s', r: '11deg' } },
      { f: 'buho-alaD', c: 'aleteo-d', o: '70% 47%', v: { t: '1.1s', r: '11deg' } },
      { f: 'buho-orejaI', c: 'meneo', o: '26% 20%', v: { t: '2.2s', r: '6deg' } },
      { f: 'buho-orejaD', c: 'meneo', o: '74% 20%', v: { t: '2.2s', r: '6deg', dl: '-1.1s' } },
      { f: 'buho-ojoI', c: 'ojos', o: '35% 31%', v: { t: '2.6s', y: '2.5px' } },
      { f: 'buho-ojoD', c: 'ojos', o: '64.6% 31%', v: { t: '2.6s', y: '2.5px' } },
    ],
    ludo: [
      { f: 'ludo-verde', c: 'salto', o: '37.8% 57%', v: { t: '1.6s', y: '-14px', dl: '.45s' } },
      { f: 'ludo-amarillo', c: 'salto', o: '61.4% 57%', v: { t: '1.6s', y: '-14px', dl: '.65s' } },
      { f: 'ludo-rojo', c: 'salto', o: '20.1% 68%', v: { t: '1.6s', y: '-16px', dl: '.05s' } },
      { f: 'ludo-azul', c: 'salto', o: '79.7% 68%', v: { t: '1.6s', y: '-16px', dl: '.25s' } },
      { f: 'ludo-dado', c: 'rueda', o: '49.4% 63.3%', v: { t: '2.8s' } },
    ],
  };
  const VER = 'r8'; // cambia esta versión cuando se rehagan capas, para que el navegador no use las viejas
  const vars = (L) => `--o:${L.o || '50% 50%'};${Object.entries(L.v || {}).map(([k, v]) => `--${k}:${v}`).join(';')}`;
  // Capa: { f } imagen · { g } brillo · { metal } reflejo metálico recortado con la forma de otra capa · { grupo, capas } piezas que se mueven juntas
  const capa = (L) => {
    if (L.capas) return `<div class="a grupo ${L.grupo.c || ''}" style="${vars(L.grupo)}">${L.capas.map(capa).join('')}</div>`;
    if (L.g) return `<span class="a bloom brillo-capa" style="left:${L.g[0]}%;top:${L.g[1]}%;width:${L.g[2]}%;--c:${L.g[3]};${vars(L)}"></span>`;
    if (L.metal) return `<span class="a metal ${L.c || ''}" style="--m:url(capas/${L.metal}.webp?v=${VER});${vars(L)}"><i></i></span>`;
    return `<img class="a ${L.c || ''}" src="capas/${L.f}.webp?v=${VER}" alt="" style="${vars(L)}" draggable="false">`;
  };
  window.capasHTML = (clave, glowColor) => CAPAS[clave] ? `<div class="glow-capas" style="--gc:${glowColor || '#ffd27a'}"></div>` + CAPAS[clave].map(capa).join('') : null;
  window.ilustracionSVG = (clave, u) => (ILUS[clave] ? ILUS[clave](u) : '');
  window.ISO_PATH = ISO;
})();
