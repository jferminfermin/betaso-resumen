/* Betaso Resumen · ilustraciones centrales redibujadas en SVG por partes.
   Cada parte lleva su clase de movimiento (ver estilos.css, "Biblioteca de movimientos").
   Referencia: imágenes de la página "Betaso Wrapped" en Figma (Share-Cards). */
(function () {
  const ISO = 'M51.4624 40.0593V61.2112C51.4624 69.6063 44.766 76.4135 36.5075 76.4135H14.3156C6.40644 76.4135 0 69.9011 0 61.8544V14.5591C0 6.5124 6.40644 0 14.3156 0H19.74V24.8704H36.5141C44.7726 24.8704 51.4624 31.6709 51.4624 40.0593ZM12.7074 34.9204C10.651 33.3325 7.71146 33.7345 6.1428 35.8316C4.58074 37.922 4.9762 40.9102 7.03917 42.5048C9.09556 44.0927 12.0351 43.6907 13.6038 41.5936C15.1659 39.5032 14.7704 36.515 12.7074 34.9204ZM28.1831 53.1712C30.279 51.6369 30.7601 48.6621 29.2508 46.5248C27.7415 44.3875 24.8151 43.9051 22.7125 45.4394C20.6166 46.9737 20.1355 49.9485 21.6448 52.0858C23.1541 54.2164 26.0805 54.7055 28.1831 53.1712ZM44.1398 56.1125C42.0835 54.5246 39.1439 54.9266 37.5752 57.0237C36.0132 59.1141 36.4086 62.1023 38.4716 63.6969C40.528 65.2848 43.4676 64.8828 45.0362 62.7857C46.5983 60.6953 46.2028 57.7071 44.1398 56.1125Z';
  const TORNEO_BORDE = 'M70.1257 120.914C57.5236 120.914 43.2432 120.914 34.1126 111.661C28.6041 106.074 25.9144 98.127 25.9144 87.3826C25.9072 87.3539 25.8929 87.3252 25.8857 87.2893C24.3508 81.9673 22.1919 79.9016 19.3157 77.5634L17.5943 76.1863C13.7283 73.1236 9.3531 69.6593 4.92766 63.0176C-0.265224 55.2282 -3.02664 38.7889 5.30063 28.1807C8.3346 24.3219 13.5634 21.9192 18.9499 21.9192C19.1866 21.9192 19.4305 21.9192 19.6672 21.9335C19.079 20.6711 18.7419 19.2366 18.7419 17.7232V9.18797C18.7419 4.12419 22.4501 0 27.0118 0H113.232C117.794 0 121.502 4.12419 121.502 9.18797V17.7232C121.502 19.2366 121.172 20.6711 120.584 21.9335C120.742 21.9335 120.893 21.9263 121.05 21.9263C126.437 21.9263 131.666 24.3291 134.7 28.1879C143.027 38.796 140.266 55.2354 135.073 63.0247C130.647 69.6665 126.265 73.1308 122.399 76.1935L120.677 77.5706C118.289 79.5143 116.324 81.329 114.839 85.1232C114.394 120.921 88.8244 120.921 70.1113 120.921L70.1257 120.914Z';
  const TORNEO_COPA = 'M130.834 31.2218C126.186 25.3045 113.648 24.3434 109.502 34.9085L109.459 35.0232V21.9836H113.232C115.083 21.9836 116.582 20.0686 116.582 17.716V9.18072C116.582 6.82814 115.083 4.91309 113.232 4.91309H27.0188C25.1683 4.91309 23.6692 6.82814 23.6692 9.18072V17.716C23.6692 20.0686 25.1683 21.9836 27.0188 21.9836H30.7915V35.7046C30.7054 35.4392 30.605 35.1739 30.4974 34.9085C26.3517 24.3434 13.8214 25.2973 9.16642 31.2218C2.19475 40.1014 5.04941 54.3388 9.0158 60.2919C13.6708 67.278 18.3257 70.4195 22.4212 73.7476C25.7994 76.4946 28.7258 79.3923 30.6122 85.9265C30.6767 86.1416 30.7485 86.3425 30.8417 86.5361C30.4401 115.994 51.6922 115.994 70.1255 115.994C88.5588 115.994 109.919 115.994 109.94 84.2194C111.819 78.8687 114.516 76.2508 117.586 73.7547C121.674 70.4267 126.336 67.2851 130.991 60.2991C134.958 54.3459 137.812 40.1085 130.841 31.229L130.834 31.2218ZM30.7843 70.4482C29.7156 69.3652 26.7677 68.3897 25.5914 67.4286C21.9191 64.4377 17.6874 61.7049 13.5058 55.4362C10.9237 51.563 8.79345 42.2962 13.3265 36.5223C15.7221 33.474 21.2593 32.8141 23.3967 38.258C25.1467 42.7122 22.2921 47.0946 19.5092 46.0761C17.9456 45.5023 16.3102 46.6499 15.8655 48.6438C15.4137 50.6306 16.3174 52.7106 17.881 53.2844C22.1845 54.8624 28.8119 51.6276 30.7843 46.2984V70.4482ZM126.494 55.4433C122.313 61.7121 118.081 64.4448 114.408 67.4358C113.325 68.318 110.456 69.2217 109.467 70.2043V46.9296C111.568 51.8858 117.988 54.805 122.119 53.2916C123.683 52.7178 124.586 50.6378 124.134 48.651C123.683 46.6642 122.047 45.5166 120.491 46.0832C117.708 47.1017 114.853 42.7193 116.603 38.2652C118.741 32.8213 124.278 33.474 126.673 36.5295C131.214 42.3105 129.083 51.5702 126.494 55.4433Z';
  const TORNEO_B = 'M102.093 63.7777V90.1582C102.093 100.63 93.7445 109.115 83.4448 109.115H55.7662C45.904 109.115 37.9138 100.996 37.9138 90.9615V31.9749C37.9138 21.9406 45.904 13.8213 55.7662 13.8213H62.5298V44.8352H83.452C93.7517 44.8352 102.093 53.3131 102.093 63.7777ZM53.7579 57.3655C51.1901 55.3859 47.525 55.888 45.574 58.4988C43.6231 61.1024 44.118 64.8321 46.693 66.8189C49.2607 68.7985 52.9259 68.2964 54.8768 65.6856C56.8277 63.082 56.3328 59.3523 53.7579 57.3655ZM73.0591 80.1239C75.6698 78.2088 76.2723 74.5006 74.3931 71.8325C72.514 69.1643 68.8631 68.569 66.238 70.4769C63.6272 72.3919 63.0247 76.1001 64.9039 78.7683C66.7831 81.4221 70.4339 82.0318 73.0591 80.1239ZM92.9556 83.7962C90.3878 81.8166 86.7227 82.3187 84.7718 84.9294C82.8208 87.5331 83.3157 91.2628 85.8907 93.2495C88.4584 95.2291 92.1236 94.7271 94.0745 92.1163C96.0254 89.5127 95.5305 85.783 92.9556 83.7962Z';
  const HOLES = [[9.87, 38.7], [25.45, 49.3], [41.3, 59.9]];
  const st = (o) => `style="${Object.entries(o).map(([k, v]) => `--${k}:${v}`).join(';')}"`;
  const lg = (id, c, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
  const glow = (u, c, cx = 100, cy = 100, r = 80, cls = 'bloom', o = {}) => `<radialGradient id="${u}-glw"><stop offset="0" stop-color="${c}" stop-opacity=".6"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><circle class="a ${cls}" ${st(Object.assign({ t: '3s', s: 1.12 }, o))} cx="${cx}" cy="${cy}" r="${r}" fill="url(#${u}-glw)"/>`;
  const sombra = (cx = 100, cy = 186, rx = 46) => `<ellipse class="a sombra" cx="${cx}" cy="${cy}" rx="${rx}" ry="7" fill="#000" opacity=".35"/>`;
  const svg = (inner) => `<svg viewBox="0 0 200 200" aria-hidden="true">${inner}</svg>`;

  // --- piezas reutilizables ---
  const ILUS = {
    logo: (u) => svg(`<defs>${lg(`${u}-lb`, ['#ffffff', '#f1f2f5'])}</defs>${glow(u, '#ffb066', 100, 100, 85)}
      <g class="a flota" ${st({ t: '3.2s', y: '-8px' })}><g transform="translate(66.4 52) scale(1.3)">
      ${HOLES.map(([x, y], i) => `<circle class="a punto-b" ${st({ t: '2.4s', dl: `${i * .25}s` })} cx="${x}" cy="${y}" r="5.4" fill="#ff7a0b"/>`).join('')}
      <path d="${ISO}" fill="url(#${u}-lb)"/></g></g>${sombra(100, 182, 34)}`),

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
      // segundo dominó (detrás de las cartas): se tambalea igual que el de adelante
      { f: 'partidas-domino2', c: 'vaiven', o: '24% 50%', v: { t: '3.4s', r: '5deg', dl: '-.5s' } },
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
      { f: 'guantes-azul', c: 'choque-i', o: '8% 55%', v: { t: '2.4s' } },
      { f: 'guantes-rojo', c: 'choque-d', o: '92% 55%', v: { t: '2.4s' } },
      { f: 'guantes-impacto', c: 'chispas', o: '50% 45%', v: { t: '2.4s' } },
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
    // Perfiles por horario (vista 6) y personalidades (vista 16). Todo idle: se mueve solo, en bucle.
    gallo: [
      { grupo: { c: 'paso', o: '50% 95%', v: { t: '1.2s', y: '-6px', r: '1.5deg' } }, capas: [
      { f: 'gallo-cola', c: 'hoja', o: '38% 62%', v: { t: '1.2s', r: '-7deg', dl: '-.3s' } },
      { f: 'gallo-base' },
      { f: 'gallo-pataI', c: 'zanca', o: '45% 86%', v: { t: '1.2s', r: '14deg' } },
      { f: 'gallo-pataD', c: 'zanca', o: '70% 76.5%', v: { t: '1.2s', r: '12deg', dl: '-.6s' } },
      { f: 'gallo-ala', c: 'aleteo', o: '52% 52%', v: { t: '1.2s', r: '-9deg' } },
      { grupo: { c: 'picotea', o: '58% 44%', v: { t: '1.2s', x: '4px', r: '3deg' } }, capas: [
        { f: 'gallo-cabeza' },
        { f: 'gallo-cresta', c: 'meneo', o: '58% 19%', v: { t: '1.2s', r: '6deg', dl: '-.2s' } },
        { f: 'gallo-barbilla', c: 'meneo', o: '72% 36%', v: { t: '.6s', r: '9deg' } },
      ] },
      ] },
    ],
    turpial: [
      { grupo: { c: 'vuela', o: '50% 60%', v: { t: '1.8s', y: '-12px' } }, capas: [
      // el ala derecha va detrás del cuerpo (su raíz queda tapada); la izquierda va encima de todo
      { f: 'turpial-alaD', c: 'aletea', o: '71% 50%', v: { t: '.6s', r: '-26deg' } },
      { f: 'turpial-base' },
      { f: 'turpial-pataI', c: 'vaiven', o: '34% 79%', v: { t: '1.8s', r: '9deg' } },
      { f: 'turpial-pataD', c: 'vaiven', o: '51% 83%', v: { t: '1.8s', r: '9deg', dl: '-.5s' } },
      { f: 'turpial-copete', c: 'meneo', o: '57% 19%', v: { t: '.9s', r: '10deg' } },
      { f: 'turpial-alaI', c: 'aletea', o: '32% 50%', v: { t: '.6s', r: '26deg' } },
      ] },
    ],
    chiguire: [
      { grupo: { c: 'paso', o: '50% 95%', v: { t: '1.4s', y: '-4px', r: '1deg' } }, capas: [
      { f: 'chiguire-base' },
      { f: 'chiguire-pataTD', c: 'zanca', o: '31% 78%', v: { t: '1.4s', r: '10deg', dl: '-.7s' } },
      { f: 'chiguire-pataDD', c: 'zanca', o: '70% 66%', v: { t: '1.4s', r: '10deg' } },
      { f: 'chiguire-pataTI', c: 'zanca', o: '12% 70%', v: { t: '1.4s', r: '10deg' } },
      { f: 'chiguire-pataDI', c: 'zanca', o: '45% 68%', v: { t: '1.4s', r: '10deg', dl: '-.7s' } },
      { grupo: { c: 'vaiven', o: '52% 56%', v: { t: '1.4s', r: '3deg', dl: '-.2s' } }, capas: [
        { f: 'chiguire-orejaI', c: 'meneo', o: '54% 22%', v: { t: '1.6s', r: '9deg' } },
        { f: 'chiguire-orejaD', c: 'meneo', o: '78% 18%', v: { t: '1.6s', r: '9deg', dl: '-.8s' } },
        { f: 'chiguire-cabeza' },
      ] },
      ] },
    ],
    paciente: [
      { grupo: { c: 'vaiven', o: '50% 95%', v: { t: '3.6s', r: '4deg' } }, capas: [
      { f: 'paciente-base' },
      { f: 'paciente-arenaI', c: 'llena', o: '50% 80%', v: { t: '4.5s', s: .7 } },
      { f: 'paciente-arenaS', c: 'vacia', o: '50% 45%', v: { t: '4.5s', s: .55 } },
      { f: 'paciente-chorro', c: 'fluye', o: '50% 46%', v: { t: '.6s' } },
      ] },
    ],
    competitivo: [
      { grupo: { c: 'flota', o: '50% 50%', v: { t: '2.8s', y: '-7px' } }, capas: [
      { f: 'competitivo-base' },
      { f: 'competitivo-laurelI', c: 'hoja', o: '25% 86%', v: { t: '2.6s', r: '-7deg' } },
      { f: 'competitivo-laurelD', c: 'hoja', o: '75% 86%', v: { t: '2.6s', r: '7deg', dl: '-1.3s' } },
      { f: 'competitivo-postes' },
      { f: 'competitivo-banderaD', c: 'cinta', o: '54% 38%', v: { t: '1.3s', k: '-6deg' } },
      { f: 'competitivo-banderaI', c: 'cinta', o: '45% 40%', v: { t: '1.3s', k: '6deg', dl: '-.65s' } },
      ] },
    ],
    nocturno: [
      { grupo: { c: 'flota', o: '50% 50%', v: { t: '3.2s', y: '-5px' } }, capas: [
      { grupo: { c: 'timbre', o: '50% 95%', v: { t: '3.2s', r: '4deg' } }, capas: [
        // campanas y botón detrás del cuerpo del reloj
        { f: 'nocturno-campanaI', c: 'timbre', o: '30% 30%', v: { t: '3.2s', r: '12deg', dl: '-.05s' } },
        { f: 'nocturno-campanaD', c: 'timbre', o: '70% 30%', v: { t: '3.2s', r: '-12deg', dl: '-.05s' } },
        { f: 'nocturno-boton', c: 'timbre-y', o: '50% 15%', v: { t: '3.2s', y: '-5px' } },
        { f: 'nocturno-base' },
        { f: 'nocturno-luna', c: 'vaiven', o: '50% 56%', v: { t: '3.2s', r: '7deg' } },
        { f: 'nocturno-estrellaG', c: 'destello', o: '64% 40.5%', v: { t: '1.8s' } },
        { f: 'nocturno-estrellaC', c: 'destello', o: '58.3% 52%', v: { t: '1.5s', dl: '-.5s' } },
        { f: 'nocturno-estrellaI', c: 'destello', o: '28.5% 67%', v: { t: '2.1s', dl: '-1s' } },
      ] },
      ] },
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
    // Búho (vista 6): base sin piezas + 10 capas; panza mate y limpia. g = brillo (bloom) que crece y se contrae detrás de la pieza.
    buho: [
      { grupo: { c: 'vaiven', o: '50% 88%', v: { t: '3.2s', r: '2.5deg' } }, capas: [
      { f: 'buho-base' },
      { f: 'buho-hojaI', c: 'hoja', o: '22% 88%', v: { t: '3s', r: '-12deg' } },
      { f: 'buho-hojaD', c: 'hoja', o: '76% 88%', v: { t: '3s', r: '12deg', dl: '-1.5s' } },
      { f: 'buho-pataI', c: 'meneo', o: '39.3% 80.5%', v: { t: '1.8s', r: '5deg' } },
      { f: 'buho-pataD', c: 'meneo', o: '60.6% 80.3%', v: { t: '1.8s', r: '5deg', dl: '-.9s' } },
      { f: 'buho-alaI', c: 'aleteo', o: '30% 47%', v: { t: '1.1s', r: '11deg' } },
      { f: 'buho-alaD', c: 'aleteo-d', o: '70% 47%', v: { t: '1.1s', r: '11deg' } },
      { f: 'buho-orejaI', c: 'meneo', o: '26% 20%', v: { t: '2.2s', r: '6deg' } },
      { f: 'buho-orejaD', c: 'meneo', o: '74% 20%', v: { t: '2.2s', r: '6deg', dl: '-1.1s' } },
      { f: 'buho-ojoI', c: 'ojos', o: '35% 31%', v: { t: '2.6s', y: '2.5px' } },
      { f: 'buho-ojoD', c: 'ojos', o: '64.6% 31%', v: { t: '2.6s', y: '2.5px' } },
      ] },
    ],
    ludo: [
      { f: 'ludo-verde', c: 'salto', o: '37.8% 57%', v: { t: '1.6s', y: '-14px', dl: '.45s' } },
      { f: 'ludo-amarillo', c: 'salto', o: '61.4% 57%', v: { t: '1.6s', y: '-14px', dl: '.65s' } },
      { f: 'ludo-rojo', c: 'salto', o: '20.1% 68%', v: { t: '1.6s', y: '-16px', dl: '.05s' } },
      { f: 'ludo-azul', c: 'salto', o: '79.7% 68%', v: { t: '1.6s', y: '-16px', dl: '.25s' } },
      { f: 'ludo-dado', c: 'rueda', o: '49.4% 63.3%', v: { t: '2.8s' } },
    ],
  };
  const VER = 'r33'; // cambia esta versión cuando se rehagan capas, para que el navegador no use las viejas
  const vars = (L) => `--o:${L.o || '50% 50%'};${Object.entries(L.v || {}).map(([k, v]) => `--${k}:${v}`).join(';')}`;
  // Capa: { f } imagen · { g } brillo · { metal } reflejo metálico recortado con la forma de otra capa · { grupo, capas } piezas que se mueven juntas
  const capa = (L) => {
    if (L.capas) return `<div class="a grupo ${L.grupo.c || ''}" style="${vars(L.grupo)}">${L.capas.map(capa).join('')}</div>`;
    if (L.g) return `<span class="a bloom brillo-capa" style="left:${L.g[0]}%;top:${L.g[1]}%;width:${L.g[2]}%;--c:${L.g[3]};${vars(L)}"></span>`;
    if (L.metal) return `<span class="a metal ${L.c || ''}" style="--m:url(capas/${L.metal}.webp?v=${VER});${vars(L)}"><i></i></span>`;
    return `<img class="a ${L.c || ''}" src="capas/${L.f}.webp?v=${VER}" alt="" style="${vars(L)}" draggable="false" loading="lazy" decoding="async">`;
  };
  window.capasHTML = (clave, glowColor) => CAPAS[clave] ? `<div class="glow-capas" style="--gc:${glowColor || '#ffd27a'}"></div>` + CAPAS[clave].map(capa).join('') : null;
  window.ilustracionSVG = (clave, u) => (ILUS[clave] ? ILUS[clave](u) : '');
  window.ISO_PATH = ISO;
})();
