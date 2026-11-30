// PRAXIS — Etapa 2 · Sistema de identidad, parte 1.
// Reglas del logotipo (area de seguridad, tamanos minimos, usos incorrectos), color, tipografia
// y primeras aplicaciones (fachada, recepcion, redes sociales y web).
// Uso: node etapa2/build_sistema.js   (desde la carpeta _fuente)

const fs = require('fs');
const path = require('path');
const S = require('../etapa1/symbols');
const R = require('./referencia');

const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(ROOT, '02_Etapa_2_Identidad_Visual', 'sistema_parte_1');
const INK = '#111111', GRAPHITE = '#3A3A3C', MINERAL = '#8C8E90', MIST = '#E6E6E3', BONE = '#F3F3F0';
const f = S.f;
const TOTAL = 11;

const LOGO = R.logo(), XI = R.isotipo(), WM = R.wordmark(), WMP = R.wordmarkPlain(), XP = R.isotipoPlain();
const b64 = p => fs.readFileSync(path.join(__dirname, 'assets', p)).toString('base64');
const GLOW_LOGO = `data:image/jpeg;base64,${b64('logo_brillo_1600.jpg')}`;   // 1600 x 715 aprox.
const GLOW_X = `data:image/jpeg;base64,${b64('x_brillo_700.jpg')}`;

// coloca una composicion del logo dentro de un SVG
const place = (L, x, y, w, fill, extra = '') => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(w / L.w)})" fill="${fill}" ${extra}>${L.inner}</g>`;
const hOf = (L, w) => L.h * w / L.w;
const inline = (L, style = '') => `<svg class="lock" style="${style}" viewBox="0 0 ${f(L.w)} ${f(L.h)}" fill="currentColor">${L.inner}</svg>`;
const li = a => a.map(x => `<li>${x}</li>`).join('');
const hd = n => `<div class="hd"><span>PRAXIS — Manual de marca</span><span>Etapa 2 · Sistema · Parte 1</span><span>${String(n).padStart(2, '0')} / ${TOTAL}</span></div>`;
const ft = l => `<div class="ft"><span>${l}</span><span>Para revisión · v1.0</span></div>`;
const page = (n, cls, inner, foot) => `<section class="page ${cls}">${hd(n)}<div class="body">${inner}</div>${ft(foot)}</section>`;
const mk = (name, svg, cls = '') => `<div class="mk ${cls}" data-name="${name}">${svg}</div>`;

// ---------------------------------------------------------------- 01 Portada
function pCover() {
  return `<section class="page dark">${hd(1)}
    <div class="cv-logo">${inline(LOGO)}</div>
    <div class="cv-t"><div class="mono">Etapa 2 · Sistema de identidad · Parte 1</div><h1>Reglas del logo,<br>color y primeras<br>aplicaciones</h1>
    <p>Área de seguridad, tamaños mínimos, usos incorrectos, paleta, tipografía y las aplicaciones que usted priorizó: fachada, recepción, redes sociales y web.</p></div>${ft('Portada')}</section>`;
}

// ---------------------------------------------------------------- 02 Area de seguridad
function pClear() {
  // en coordenadas del logo: letras en y 131..231, H = 100. Area de seguridad = 1 H alrededor de todo el logo (incluida la linea).
  const C = 100, W = LOGO.w, Hh = LOGO.h;
  const hbox = (x, y) => `<rect x="${x}" y="${y}" width="100" height="100" fill="${MIST}"/><text x="${x + 50}" y="${y + 60}" text-anchor="middle" class="t">H</text>`;
  const svg = `<svg viewBox="${-C - 20} ${-C - 20} ${W + 2 * C + 40} ${Hh + 2 * C + 40}">
    <rect x="${-C}" y="${-C}" width="${W + 2 * C}" height="${Hh + 2 * C}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="10 8"/>
    <rect x="0" y="0" width="${W}" height="${Hh}" fill="none" stroke="${MINERAL}" stroke-width="1.4"/>
    ${hbox(-C, -C)}${hbox(W, -C)}${hbox(-C, Hh)}${hbox(W, Hh)}
    <g fill="${INK}">${LOGO.inner}</g>
    <g stroke="${INK}" stroke-width="1.6"><line x1="-60" y1="131" x2="-60" y2="231"/><line x1="-70" y1="131" x2="-50" y2="131"/><line x1="-70" y1="231" x2="-50" y2="231"/></g>
    <text x="-80" y="192" text-anchor="end" class="t">H</text></svg>`;
  const xs = XI.w, cx = 0.5 * 100; // X sola: 0,5 H alrededor del cuadrado
  const svgX = `<svg viewBox="${-cx - 10} ${-cx - 10} ${xs + 2 * cx + 20} ${xs + 2 * cx + 20}">
    <rect x="${-cx}" y="${-cx}" width="${xs + 2 * cx}" height="${xs + 2 * cx}" fill="none" stroke="${INK}" stroke-width="1.4" stroke-dasharray="8 6"/>
    <rect x="0" y="0" width="${xs}" height="${xs}" fill="none" stroke="${MINERAL}" stroke-width="1"/>
    <g fill="${INK}">${XI.inner}</g></svg>`;
  return page(2, '', `
    <div class="mono k">Logotipo</div><h2 class="h2s">Área de seguridad</h2>
    <p class="lead w70">La unidad de medida es H, la altura de las mayúsculas de PRAXIS. Alrededor del logo, incluida la línea, se deja libre un espacio de 1 H. Ningún texto, imagen ni borde entra en esa zona.</p>
    <div class="diag">${svg}</div>
    <div class="two cl2">
      <div class="diagx">${svgX}</div>
      <div><div class="mono">Reglas</div><ul class="list">${li(['Logo completo y PRAXIS sin descriptor: 1 H alrededor del rectángulo que contiene todo el logo, incluidas las puntas de la línea.', 'Solo la X: 0,5 H alrededor de su cuadrado.', 'El área de seguridad es un mínimo. En portadas, fachada y pantallas se recomienda más aire.', 'Ningún elemento cruza la línea, salvo el descriptor, que ya forma parte del logo.'])}</ul></div>
    </div>`, 'Área de seguridad');
}

// ---------------------------------------------------------------- 03 Tamanos minimos
function pMin() {
  const rows = [
    ['Logo completo', LOGO, 50, '50 mm', '360 px', 'Ancho de las letras. Por debajo, el descriptor queda menor de 1,1 mm.'],
    ['PRAXIS sin descriptor', WM, 30, '30 mm', '200 px', 'Para espacios bajos o pequeños.'],
    ['Solo la X, con línea', XI, 12, '12 mm', '48 px', 'Las puntas de la línea se pierden por debajo.'],
    ['Solo la X, sin línea', XP, 5, '5 mm', '16 px', 'Favicono, sellos pequeños y bordado.'],
  ];
  return page(3, '', `
    <div class="mono k">Logotipo</div><h2 class="h2s">Tamaños mínimos</h2>
    <p class="lead w70">Los logos de esta página están impresos a su tamaño mínimo real. Por debajo de estas medidas se usa la versión siguiente de la tabla.</p>
    <div class="mins">${rows.map(r => `<div class="mn-r"><div class="mn-v"><div style="width:${r[2]}mm">${inline(r[1])}</div></div>
      <div><h4>${r[0]}</h4><p class="small">${r[5]}</p></div><div class="mono">${r[3]}<br><span class="dim">${r[4]}</span></div></div>`).join('')}</div>
    <div class="two rule-top">
      <div><div class="mono">Bordado, grabado y relieve</div><p>En bordado, grabado láser, troquel o letras corpóreas pequeñas la línea afilada se reproduce mal. Allí se usan las variantes sin línea (archivos <i>palabra_sin_linea</i> y <i>X_sin_linea</i>).</p></div>
      <div><div class="mono">Validación</div><p>Son mínimos de diseño. Se confirman con una prueba de impresión y una prueba de bordado con el proveedor antes de producir en cantidad.</p></div>
    </div>`, 'Tamaños mínimos');
}

// ---------------------------------------------------------------- 04 Usos incorrectos
function pWrong() {
  const k = 100 / LOGO.w, lh = LOGO.h * k; // logo de 100 de ancho dentro de un lienzo de 130 x 80
  const base = (fill, extra = '') => `<g transform="translate(15 ${f((80 - lh) / 2)}) scale(${f(k)})" fill="${fill}" ${extra}>${LOGO.inner}</g>`;
  const words = R.wordPath();
  const tiles = [
    ['Deformar', `<g transform="translate(65 40) scale(1.25 .7) translate(-65 -40)">${base(INK)}</g>`],
    ['Rotar', `<g transform="rotate(-12 65 40)">${base(INK)}</g>`],
    ['Cambiar los colores', base('#2B5DD9')],
    ['Agregar sombras o efectos en piezas impresas', `<defs><filter id="sh"><feDropShadow dx="2" dy="2" stdDeviation="1.4" flood-opacity=".5"/></filter></defs>${base(INK, 'filter="url(#sh)"')}`],
    ['Mover o cambiar la inclinación de la línea', `<g transform="translate(15 33) scale(${f(k)})" fill="${INK}"><path d="${words}"/><polygon points="660,-120 668,-120 600,240 592,240"/></g>`],
    ['Cambiar la tipografía del descriptor', `<g transform="translate(15 28) scale(${f(k)})" fill="${INK}"><path d="${words}"/></g><text x="65" y="52" text-anchor="middle" font-family="Georgia, serif" font-size="5.2" fill="${INK}">Fábrica de Aprendizaje</text>`],
    ['Usar sin contraste suficiente', `<rect width="130" height="80" fill="#6F7173"/>${base('#8C8E90')}`],
    ['Usar solo el contorno', base('none', `stroke="${INK}" stroke-width="2.4"`)],
  ];
  return page(4, '', `
    <div class="mono k">Logotipo</div><h2 class="h2s">Usos incorrectos</h2>
    <p class="lead w70">El logo se usa solo con los archivos oficiales. Estos son los errores más frecuentes.</p>
    <div class="wrong">${tiles.map((t, i) => `<div class="wr-t"><svg viewBox="0 0 130 80"><rect width="130" height="80" fill="${BONE}"/>${t[1]}</svg><div class="wr-l"><span class="no">${String(i + 1).padStart(2, '0')}</span>${t[0]}</div></div>`).join('')}</div>
    <div class="rule-top"><div class="mono">Regla general</div><p>No redibujar, recomponer ni exportar el logo desde una captura de pantalla. Siempre partir de los SVG de la carpeta <i>logotipo_v1/svg</i>.</p></div>`, 'Usos incorrectos');
}

// ---------------------------------------------------------------- 05 Color
function pColor() {
  const C = [
    ['Negro carbón', '#111111', '17 · 17 · 17', 'Texto: 0 · 0 · 0 · 100<br>Grandes áreas: 60 · 40 · 40 · 100', 'Black 6 C', INK, '#fff'],
    ['Grafito', '#3A3A3C', '58 · 58 · 60', '0 · 0 · 0 · 80', 'Cool Gray 11 C', GRAPHITE, '#fff'],
    ['Gris mineral', '#8C8E90', '140 · 142 · 144', '0 · 0 · 0 · 50', 'Cool Gray 8 C', MINERAL, '#fff'],
    ['Niebla', '#E6E6E3', '230 · 230 · 227', '0 · 0 · 0 · 10', 'Cool Gray 1 C', MIST, INK],
    ['Hueso', '#F3F3F0', '243 · 243 · 240', '0 · 0 · 0 · 5', '—', BONE, INK],
    ['Blanco', '#FFFFFF', '255 · 255 · 255', 'Papel', '—', '#FFFFFF', INK],
  ];
  return page(5, '', `
    <div class="mono k">Sistema cromático</div><h2 class="h2s">Negro, blanco y grises</h2>
    <p class="lead w70">PRAXIS es monocromática, como el logo elegido. El negro carbón domina; el blanco da aire; los grises ordenan la información. No hay color de acento.</p>
    <div class="sw">${C.map(c => `<div class="sw-c"><div class="sw-b" style="background:${c[5]};color:${c[6]};${c[1] === '#FFFFFF' ? `border:.2mm solid ${MIST}` : ''}"><span>${c[0]}</span></div>
      <table><tr><td>HEX</td><td>${c[1]}</td></tr><tr><td>RGB</td><td>${c[2]}</td></tr><tr><td>CMYK</td><td>${c[3]}</td></tr><tr><td>Pantone</td><td>${c[4]}</td></tr></table></div>`).join('')}</div>
    <div class="mono k3">Proporción de uso</div>
    <div class="prop"><div style="width:60%;background:${INK};color:#fff">Negro carbón · 60 %</div><div style="width:25%;background:#fff;border:.2mm solid ${MIST}">Blanco · 25 %</div><div style="width:15%;background:${MINERAL};color:#fff">Grises · 15 %</div></div>
    <div class="two rule-top">
      <div><div class="mono">Reglas</div><ul class="list">${li(['El logo va en blanco sobre negro carbón o en negro carbón sobre blanco y hueso.', 'Sobre gris mineral, el logo va en negro carbón; nunca en blanco.', 'Grandes fondos negros impresos: negro enriquecido (60 · 40 · 40 · 100). Texto y logos pequeños: solo negro (0 · 0 · 0 · 100).', 'El brillo metálico existe solo en pantallas: no es un color de la paleta.'])}</ul></div>
      <div><div class="mono">Por validar</div><p class="small">Los valores CMYK son una referencia de partida: se ajustan con una prueba de color en el perfil de impresión que indique la imprenta. Las referencias Pantone son una sugerencia por cercanía visual y deben comprobarse con una guía física Pantone antes de producir.</p></div>
    </div>`, 'Color');
}

// ---------------------------------------------------------------- 06 Tipografia
function pType() {
  return page(6, '', `
    <div class="mono k">Sistema tipográfico</div><h2 class="h2s">Una familia, dos anchos</h2>
    <p class="lead w70">El descriptor del logo está escrito en Lexend Exa. La misma familia, en su ancho normal, se usa para los textos. IBM Plex Mono se reserva para datos y rótulos técnicos. Las tres tienen licencia SIL Open Font License 1.1: uso comercial libre, impreso y digital.</p>
    <div class="ty">
      <div class="ty-r"><div><div class="mono">Titulares y rótulos</div><h4>Lexend Exa</h4><p class="small">Light, Regular y Medium (Medium en el descriptor).</p></div><div class="ty-s exa"><div class="ty-big">Aa Xx Rr</div><div class="ty-chars">ABCDEFGHIJKLMNÑOPQRSTUVWXYZ<br>abcdefghijklmnñopqrstuvwxyz 0123456789</div></div></div>
      <div class="ty-r"><div><div class="mono">Texto</div><h4>Lexend</h4><p class="small">Light y Regular para párrafos; Medium para destacar.</p></div><div class="ty-s lx"><div class="ty-big">Aa Xx Rr</div><div class="ty-chars">ABCDEFGHIJKLMNÑOPQRSTUVWXYZ<br>abcdefghijklmnñopqrstuvwxyz 0123456789</div></div></div>
      <div class="ty-r"><div><div class="mono">Datos y rótulos técnicos</div><h4>IBM Plex Mono</h4><p class="small">Cifras, tablas, cotas y anotaciones.</p></div><div class="ty-s mn"><div class="ty-big">Aa 01 23</div><div class="ty-chars">ABCDEFGHIJKLMNÑOPQRSTUVWXYZ<br>abcdefghijklmnñopqrstuvwxyz 0123456789</div></div></div>
    </div>
    <div class="hier rule-top"><div class="mono">Jerarquía</div>
      <div class="hi-1">Donde el conocimiento<br>se convierte en acción.</div>
      <div class="hi-2">PRAXIS OPERATIONS — Productividad y excelencia operacional</div>
      <p class="hi-3">PRAXIS es una fábrica de aprendizaje experiencial dirigida a empresarios, gerentes, directivos, supervisores y líderes de organizaciones. Su propósito es desarrollar capacidades empresariales, gerenciales y operativas mediante experiencias prácticas, simuladores, experimentación y gemelos digitales.</p>
      <div class="hi-4">LAB · SIMULATION · ACADEMY</div>
      <table class="spec"><tr><td>Titular</td><td>Lexend Exa Light · 28–40 pt · interlineado 1,1</td></tr><tr><td>Subtítulo</td><td>Lexend Exa Regular · 9–11 pt · mayúsculas · espaciado +12 %</td></tr><tr><td>Texto</td><td>Lexend Light · 9–10,5 pt · interlineado 1,5</td></tr><tr><td>Rótulo</td><td>IBM Plex Mono Medium · 6–7 pt · mayúsculas · espaciado +14 %</td></tr></table>
    </div>`, 'Tipografía');
}

// ---------------------------------------------------------------- escenas
const person = (x, yg, h = 17, c = '#5A5C5E') => `<g fill="${c}"><circle cx="${x}" cy="${yg - h + 1.5}" r="1.5"/><rect x="${x - 2}" y="${yg - h + 3.4}" width="4" height="${h - 3.4}" rx="1.6"/></g>`;

function sceneFacade() {
  const lw = 132, lx = 160 - lw / 2, ly = 24;
  let joints = ''; for (let x = 56; x < 290; x += 26) joints += `<line x1="${x}" y1="20" x2="${x}" y2="78"/>`;
  let mull = ''; for (let x = 40; x <= 280; x += 24) mull += `<rect x="${x - 0.6}" y="78" width="1.2" height="87"/>`;
  return `<svg viewBox="0 0 320 190">
    <defs><filter id="halo" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="b"/><feFlood flood-color="#fff" flood-opacity=".35"/><feComposite in2="b" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <rect width="320" height="190" fill="#E4E4E1"/>
    <rect x="30" y="20" width="260" height="145" fill="#1D1D1E"/>
    <rect x="30" y="20" width="260" height="58" fill="#141415"/>
    <g stroke="#232325" stroke-width=".4">${joints}</g>
    ${place(LOGO, lx, ly, lw, '#FFFFFF', 'filter="url(#halo)"')}
    <rect x="40" y="78" width="240" height="87" fill="#6C7378"/>
    <polygon points="70,78 104,78 64,165 30,165" fill="#fff" opacity=".07"/><polygon points="190,78 206,78 166,165 150,165" fill="#fff" opacity=".06"/>
    <g fill="#18181A">${mull}<rect x="40" y="92" width="240" height="1.4"/><rect x="40" y="77" width="240" height="2"/></g>
    <rect x="146" y="104" width="28" height="61" fill="#4C5458"/><rect x="159.4" y="104" width="1.2" height="61" fill="#18181A"/>
    <rect x="155" y="132" width="1" height="10" fill="#E6E6E3"/><rect x="164" y="132" width="1" height="10" fill="#E6E6E3"/>
    <rect x="138" y="100" width="44" height="3" fill="#141415"/>
    <rect x="296" y="103" width="13" height="62" fill="#141415"/>${place(XI, 296.5, 106, 12, '#FFFFFF')}
    <g font-family="Lexend Exa" font-weight="400" fill="#fff" font-size="1.6" letter-spacing=".5" text-anchor="middle"><text x="302.5" y="124">PRAXIS</text></g>
    <rect x="0" y="165" width="320" height="10" fill="#D2D2CE"/><rect x="0" y="165" width="320" height=".6" fill="#9A9A96"/><rect x="0" y="175" width="320" height="15" fill="#48484A"/>
    ${person(120, 165)}${person(214, 165, 16)}${person(226, 165, 17.5, '#6A6C6E')}
  </svg>`;
}

function sceneReception() {
  const lw = 150, lx = 160 - lw / 2;
  return `<svg viewBox="0 0 320 190">
    <rect width="320" height="152" fill="#1F1F20"/>
    <rect width="320" height="7" fill="#29292A"/><rect y="7" width="320" height=".7" fill="#FFFFFF" opacity=".5"/>
    <g fill="#262627">${[60, 260].map(x => `<rect x="${x}" y="7.7" width=".5" height="144"/>`).join('')}</g>
    ${place(LOGO, lx, 20, lw, '#F2F2F0')}
    <rect x="102" y="103" width="116" height="4" fill="#E6E6E3"/>
    <rect x="106" y="107" width="108" height="45" fill="#F3F3F0"/>
    ${place(XP, 156, 122, 8, INK)}
    <rect x="176" y="90" width="18" height="11" rx=".6" fill="#0E0E0F"/><rect x="184" y="101" width="2" height="2" fill="#0E0E0F"/>
    <rect x="18" y="46" width="34" height="62" fill="#2B2B2C"/>
    ${place(WMP, 22, 51, 26, '#FFFFFF')}
    <g font-family="Lexend Exa" font-weight="400" fill="#E6E6E3" font-size="2.2" letter-spacing=".4">
      <text x="22" y="66">OPERATIONS</text><text x="22" y="75">SIMULATION</text><text x="22" y="84">STRATEGY</text><text x="22" y="93">LEADERSHIP</text></g>
    <g font-family="IBM Plex Mono" fill="#8C8E90" font-size="1.7" letter-spacing=".3"><text x="22" y="69.5">SALA 01</text><text x="22" y="78.5">SALA 02</text><text x="22" y="87.5">SALA 03</text><text x="22" y="96.5">SALA 04</text></g>
    <rect y="152" width="320" height="38" fill="#CFCFCB"/><rect y="152" width="320" height="1.2" fill="#A9A9A5"/>
    <polygon points="106,152 214,152 226,162 94,162" fill="#BDBDB9" opacity=".6"/>
    ${person(240, 158, 17)}${person(80, 160, 17.5, '#6A6C6E')}
  </svg>`;
}

function signs() {
  const plate = `<svg viewBox="0 0 90 45"><rect width="90" height="45" fill="${INK}"/>${place(XP, 8, 8, 9, '#fff')}
    <g font-family="Lexend Exa" fill="#fff"><text x="8" y="33" font-size="9" font-weight="300">SALA 02</text></g>
    <g font-family="IBM Plex Mono" fill="#8C8E90" font-size="2.6" letter-spacing=".6"><text x="8" y="40">PRAXIS SIMULATION</text></g></svg>`;
  const dir = `<svg viewBox="0 0 60 90"><rect width="60" height="90" fill="${BONE}"/>${place(WMP, 6, 8, 40, INK)}
    <line x1="6" y1="18" x2="54" y2="18" stroke="${INK}" stroke-width=".3"/>
    <g font-family="Lexend Exa" font-size="3.2" fill="${INK}" letter-spacing=".4">${['STRATEGY', 'LEADERSHIP', 'OPERATIONS', 'SIMULATION', 'DIGITAL TWINS'].map((t, i) => `<text x="6" y="${28 + i * 11}">${t}</text>`).join('')}</g>
    <g font-family="IBM Plex Mono" font-size="2.4" fill="${MINERAL}">${['PISO 1', 'PISO 1', 'PISO 2', 'PISO 2', 'PISO 3'].map((t, i) => `<text x="54" y="${28 + i * 11}" text-anchor="end">${t}</text>`).join('')}</g></svg>`;
  const glass = `<svg viewBox="0 0 60 90"><rect width="60" height="90" fill="#C9D0D3"/><rect x="2" y="2" width="56" height="86" fill="#B4BDC1"/>
    <polygon points="10,2 22,2 4,88 2,88 2,40" fill="#fff" opacity=".18"/>
    <rect x="2" y="38" width="56" height="12" fill="#fff" opacity=".7"/>${place(WMP, 12, 41.4, 36, '#8C8E90')}
    <rect x="48" y="52" width="1.4" height="14" fill="#E6E6E3"/></svg>`;
  return [mk('senal_placa_sala', plate), mk('senal_directorio', dir), mk('senal_vinilo_vidrio', glass)];
}

// ---------------------------------------------------------------- redes
function post(kind, s = 100) {
  const ink = INK;
  switch (kind) {
    case 'logo': return `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#0E0E0F"/><image href="${GLOW_LOGO}" x="4" y="28" width="92" height="44" preserveAspectRatio="xMidYMid meet"/></svg>`;
    case 'x': return `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#0E0E0F"/><image href="${GLOW_X}" x="0" y="0" width="100" height="100"/></svg>`;
    case 'q1': return `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="${ink}"/><line x1="96" y1="4" x2="38" y2="96" stroke="#fff" stroke-width=".5"/><g font-family="Lexend Exa" font-weight="300" fill="#fff" font-size="8.6"><text x="9" y="38">Aprender</text><text x="9" y="50">haciendo.</text></g>${place(WMP, 9, 84, 26, '#fff')}</svg>`;
    case 'q2': return `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="${BONE}"/><g font-family="Lexend Exa" font-weight="300" fill="${ink}" font-size="7.4"><text x="9" y="30">Experimentar.</text><text x="9" y="41">Comprender.</text><text x="9" y="52">Mejorar.</text></g>${place(XP, 9, 80, 8, ink)}</svg>`;
    case 'q3': return `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/><g font-family="Lexend Exa" font-weight="300" fill="${ink}" font-size="6.4"><text x="9" y="28">Pensar mejor.</text><text x="9" y="38">Decidir mejor.</text><text x="9" y="48">Actuar mejor.</text></g><line x1="9" y1="82" x2="91" y2="82" stroke="${ink}" stroke-width=".3"/><g font-family="IBM Plex Mono" font-size="3" fill="${MINERAL}" letter-spacing=".6"><text x="9" y="89">PRAXIS — FÁBRICA DE APRENDIZAJE</text></g></svg>`;
    case 'ops': return `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="${GRAPHITE}"/>${place(WMP, 9, 10, 30, '#fff')}<g font-family="Lexend Exa" font-size="3.4" fill="#C9CBCD" letter-spacing=".8"><text x="9" y="22">OPERATIONS</text></g><g font-family="Lexend Exa" font-weight="300" fill="#fff" font-size="7.2"><text x="9" y="66">¿Cómo mejoramos</text><text x="9" y="76">el sistema?</text></g></svg>`;
    case 'str': return `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/>${place(WMP, 9, 10, 30, ink)}<g font-family="Lexend Exa" font-size="3.4" fill="${MINERAL}" letter-spacing=".8"><text x="9" y="22">STRATEGY</text></g><g font-family="Lexend Exa" font-weight="300" fill="${ink}" font-size="7.2"><text x="9" y="66">¿Qué debemos</text><text x="9" y="76">decidir?</text></g></svg>`;
    case 'photo': return `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#9C9EA0"/><polygon points="0,100 0,62 30,48 58,60 100,40 100,100" fill="#7F8183"/><g font-family="IBM Plex Mono" font-size="3.2" fill="#fff" letter-spacing=".5" text-anchor="middle"><text x="50" y="46">FOTOGRAFÍA REAL</text><text x="50" y="51">DEL ESPACIO</text></g></svg>`;
    case 'line': return `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="${BONE}"/>${place(WM, 12, 38, 76, ink)}</svg>`;
  }
}
function phone() {
  const grid = ['logo', 'q1', 'ops', 'x', 'q2', 'photo', 'q3', 'str', 'line'];
  const cells = grid.map((g, i) => { const x = 3 + (i % 3) * 22.4, y = 74 + Math.floor(i / 3) * 22.4; return `<svg x="${f(x)}" y="${f(y)}" width="22" height="22" viewBox="0 0 100 100">${post(g).replace(/^<svg viewBox="0 0 100 100">/, '').replace(/<\/svg>$/, '')}</svg>`; }).join('');
  return `<svg viewBox="0 0 76 150"><rect width="76" height="150" rx="9" fill="#0B0B0C"/><rect x="3" y="3" width="70" height="144" rx="7" fill="#fff"/>
    <clipPath id="sc"><rect x="3" y="3" width="70" height="144" rx="7"/></clipPath><g clip-path="url(#sc)">
    <clipPath id="av"><circle cx="15" cy="24" r="8"/></clipPath><rect x="7" y="16" width="16" height="16" fill="#0E0E0F"/><image href="${GLOW_X}" x="7" y="16" width="16" height="16" clip-path="url(#av)"/>
    <circle cx="15" cy="24" r="8" fill="none" stroke="${MIST}" stroke-width=".4"/>
    <g font-family="Lexend" fill="${INK}"><text x="28" y="21" font-size="3.4" font-weight="500">PRAXIS</text><text x="28" y="25.2" font-size="2.6">Fábrica de Aprendizaje</text></g>
    <g font-family="IBM Plex Mono" fill="${MINERAL}" font-size="2.2"><text x="28" y="29.6">@usuario · por definir</text></g>
    <g font-family="Lexend" fill="${GRAPHITE}" font-size="2.6"><text x="7" y="42">Donde el conocimiento se convierte en acción.</text><text x="7" y="46.5">Aprendizaje experiencial para empresarios y líderes.</text></g>
    <rect x="7" y="52" width="29" height="7" rx="1.4" fill="${INK}"/><rect x="40" y="52" width="29" height="7" rx="1.4" fill="${MIST}"/>
    <g font-family="Lexend" font-size="2.5" text-anchor="middle"><text x="21.5" y="56.6" fill="#fff">Seguir</text><text x="54.5" y="56.6" fill="${INK}">Mensaje</text></g>
    <line x1="3" y1="67" x2="73" y2="67" stroke="${MIST}" stroke-width=".4"/>${cells}</g></svg>`;
}
function banner() {
  return `<svg viewBox="0 0 400 100"><rect width="400" height="100" fill="#0E0E0F"/><image href="${GLOW_LOGO}" x="14" y="16" width="150" height="68" preserveAspectRatio="xMidYMid meet"/>
    <g font-family="Lexend Exa" font-weight="300" fill="#fff" font-size="11"><text x="226" y="46">Experimentar.</text><text x="226" y="60">Comprender.</text><text x="226" y="74">Mejorar.</text></g></svg>`;
}

// ---------------------------------------------------------------- web (HTML a escala)
function web() {
  const areas = [['STRATEGY', '¿Qué debemos decidir?'], ['LEADERSHIP', '¿Cómo dirigimos a las personas?'], ['OPERATIONS', '¿Cómo mejoramos el sistema?'], ['SIMULATION', '¿Qué sucede cuando experimentamos?'], ['DIGITAL TWINS', '¿Cómo representamos y analizamos la realidad?']];
  return `<div class="br">
    <div class="br-bar"><i></i><i></i><i></i><span>dominio por definir</span></div>
    <div class="wb">
      <div class="w-hero"><div class="w-nav"><div class="w-logo">${inline(WMP)}</div><div class="w-links">Áreas<span>Laboratorios</span><span>Programas</span><span>Contacto</span></div></div>
        <svg class="w-line" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="96" y1="0" x2="54" y2="100" stroke="#fff" stroke-width=".25" vector-effect="non-scaling-stroke"/></svg>
        <div class="w-h1">Donde el conocimiento<br>se convierte en acción.</div>
        <p class="w-p">Experiencias prácticas, simuladores, experimentación y gemelos digitales para empresarios, gerentes y líderes.</p>
        <div class="w-btn">Conocer las áreas</div></div>
      <div class="w-sec"><div class="w-k">Áreas de conocimiento</div><div class="w-areas">${areas.map(a => `<div><div class="w-an">${a[0]}</div><div class="w-aq">${a[1]}</div></div>`).join('')}</div></div>
      <div class="w-band"><div>Experimentar.</div><div>Comprender.</div><div>Mejorar.</div></div>
    </div></div>`;
}
function webMobile() {
  return `<div class="mob"><div class="mob-s"><div class="mob-nav"><div style="width:22mm">${inline(WMP)}</div><svg width="4mm" height="3mm" viewBox="0 0 10 7" fill="#fff"><rect width="10" height="1"/><rect y="3" width="10" height="1"/><rect y="6" width="10" height="1"/></svg></div>
    <img src="${GLOW_LOGO}"><div class="mob-h">Donde el conocimiento se convierte en acción.</div><div class="mob-b">Conocer las áreas</div></div></div>`;
}

// ---------------------------------------------------------------- paginas de aplicaciones
function pFacade() {
  return page(7, '', `
    <div class="mono k">Aplicaciones · espacio</div><h2 class="h2s">Fachada</h2>
    ${mk('fachada', sceneFacade(), 'scene')}
    <div class="two cap2">
      <div><div class="mono">Propuesta</div><ul class="list">${li(['Logo completo en letras corpóreas blancas sobre la franja superior negra, con iluminación posterior (efecto halo).', 'La línea en lámina de acero o perfil LED fino, en una sola pieza con la X.', 'Tótem con solo la X para el acceso peatonal.', 'Fachada en negro carbón y grafito; vidrio en planta baja.'])}</ul></div>
      <div><div class="mono">Antes de producir</div><p class="small">Escena ilustrativa a escala aproximada. Medidas, materiales, iluminación y permisos se definen con los planos reales del inmueble, el proveedor de avisos y la normativa del municipio sobre publicidad exterior.</p></div>
    </div>`, 'Fachada');
}
function pReception() {
  return page(8, '', `
    <div class="mono k">Aplicaciones · espacio</div><h2 class="h2s">Recepción y señalización</h2>
    ${mk('recepcion', sceneReception(), 'scene')}
    <div class="signs">${signs().join('')}</div>
    <div class="sg-cap"><span class="mono dim">Placa de sala</span><span class="mono dim">Directorio</span><span class="mono dim">Vinilo esmerilado en vidrio</span></div>
    <p class="small note">Los nombres de áreas y salas son de ejemplo, tomados de la arquitectura de marca propuesta. Se ajustan cuando se confirme qué áreas salen al lanzamiento.</p>`, 'Recepción');
}
function pSocial() {
  return page(9, '', `
    <div class="mono k">Aplicaciones · digital</div><h2 class="h2s">Redes sociales</h2>
    <div class="soc">
      ${mk('redes_perfil', phone(), 'ph')}
      <div class="soc-r">
        <div class="posts">${mk('post_logo', post('logo'))}${mk('post_frase', post('q1'))}${mk('post_area', post('ops'))}</div>
        <div class="posts">${mk('post_x', post('x'))}${mk('post_lema', post('q2'))}${mk('post_estrategia', post('str'))}</div>
        <ul class="list">${li(['Foto de perfil: solo la X con brillo sobre negro.', 'Publicaciones: negro, hueso o blanco; un mensaje por pieza.', 'Frases tomadas de las rutas de mensajes del documento maestro. Son rutas creativas, no eslóganes definitivos.', 'Cuando haya fotografías reales del espacio y de las sesiones, se alternan con las piezas tipográficas.'])}</ul>
      </div>
    </div>
    <div class="mono k3">Portada de perfil profesional · 4 : 1</div>
    ${mk('portada_perfil', banner(), 'bn')}`, 'Redes sociales');
}
function pWeb() {
  return page(10, '', `
    <div class="mono k">Aplicaciones · digital</div><h2 class="h2s">Página web</h2>
    <div class="webw">${mk('web_escritorio', web(), 'wd')}${mk('web_movil', webMobile(), 'wm')}</div>
    <div class="two cap2">
      <div><div class="mono">Propuesta</div><ul class="list">${li(['Portada oscura con la línea de refracción y el mensaje principal.', 'Logo con brillo solo en pantalla; en el menú, la palabra plana.', 'Las cinco áreas presentadas con su pregunta central.'])}</ul></div>
      <div><div class="mono">Por definir</div><p class="small">Dominio, secciones finales y textos. Las áreas y los formatos (Lab, Simulation, Academy) son la propuesta del documento de arquitectura y deben validarse antes de publicar. No se incluyen cifras, clientes ni resultados.</p></div>
    </div>`, 'Página web');
}
function pNext() {
  return page(11, '', `
    <div class="mono k">Cierre</div><h2>Qué sigue</h2>
    <div class="steps">
      <div class="st on"><div class="mono">Hecho</div><h4>Logo y parte 1</h4><p>Logo aprobado (v1.1), reglas, color, tipografía, fachada, recepción, redes y web.</p></div>
      <div class="st"><div class="mono">Siguiente</div><h4>Parte 2 del sistema</h4><p>Sistema gráfico (retícula, la X y la línea como recursos, iconografía), dirección fotográfica, identidad verbal y arquitectura de áreas completa.</p></div>
      <div class="st"><div class="mono">Después</div><h4>Más aplicaciones</h4><p>Tarjetas y papelería, presentaciones, uniformes, cuadernos y materiales de formación, salas de simulación y tableros de experimentación.</p></div>
      <div class="st"><div class="mono">Final</div><h4>Etapa 3 · Manual</h4><p>Manual completo en PDF, archivo editable y kit de archivos maestros.</p></div>
    </div>
    <div class="two rule-top">
      <div><div class="mono">Información que ayudaría</div><ul class="list">${li(['Fotografías o planos del espacio real (fachada, recepción, salas).', 'Qué áreas salen al lanzamiento y en qué idioma van los nombres.', 'Nombre de usuario en redes y dominio web, si ya existen.', 'Datos para las tarjetas: nombres, cargos, teléfono y correo.'])}</ul></div>
      <div><div class="mono">Pendiente legal</div><p>Búsqueda de antecedentes y registro del nombre y el logo ante la Superintendencia de Industria y Comercio, al menos en las clases 41 y 35 de Niza, con apoyo de un abogado de propiedad industrial.</p></div>
    </div>`, 'Cierre');
}

// ---------------------------------------------------------------- estilos
const fr = '../../../_fuente/fonts/';
const css = `
@font-face{font-family:'Lexend';font-weight:300;src:url('${fr}lexend-latin-300-normal.woff2')}
@font-face{font-family:'Lexend';font-weight:400;src:url('${fr}lexend-latin-400-normal.woff2')}
@font-face{font-family:'Lexend';font-weight:500;src:url('${fr}lexend-latin-500-normal.woff2')}
@font-face{font-family:'Lexend Exa';font-weight:300;src:url('${fr}lexend-exa-latin-300-normal.woff2')}
@font-face{font-family:'Lexend Exa';font-weight:400;src:url('${fr}lexend-exa-latin-400-normal.woff2')}
@font-face{font-family:'Lexend Exa';font-weight:500;src:url('${fr}lexend-exa-latin-500-normal.woff2')}
@font-face{font-family:'IBM Plex Mono';font-weight:400;src:url('${fr}ibm-plex-mono-latin-400-normal.woff2')}
@font-face{font-family:'IBM Plex Mono';font-weight:500;src:url('${fr}ibm-plex-mono-latin-500-normal.woff2')}
@page{size:210mm 297mm;margin:0}*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;background:#777}
body{font-family:'Lexend';font-weight:300;color:${INK};font-size:8.2pt;line-height:1.5}
b{font-weight:500}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;background:#fff;margin:0 auto}
@media screen{.page{margin:8mm auto}}
.page.dark{background:${INK};color:#fff}
.hd{position:absolute;top:9mm;left:14mm;right:14mm;display:grid;grid-template-columns:1fr 1fr 1fr;font:500 5.8pt 'IBM Plex Mono';letter-spacing:.14em;text-transform:uppercase;padding-bottom:2.6mm;border-bottom:.2mm solid currentColor}
.hd span:nth-child(2){text-align:center}.hd span:nth-child(3){text-align:right}
.ft{position:absolute;bottom:8mm;left:14mm;right:14mm;display:flex;justify-content:space-between;font:400 5.8pt 'IBM Plex Mono';letter-spacing:.14em;text-transform:uppercase;color:${MINERAL}}
.body{position:absolute;top:23mm;left:14mm;right:14mm;bottom:17mm}
.mono{font-family:'IBM Plex Mono';font-size:5.8pt;font-weight:500;letter-spacing:.14em;text-transform:uppercase;line-height:1.5}
.dim{color:${MINERAL}}.k{margin-bottom:3mm}.k3{margin:6mm 0 2.4mm}
svg.lock{display:block;width:100%;height:auto}
h1{font-family:'Lexend Exa';font-weight:300;font-size:28pt;line-height:1.1;letter-spacing:-.02em}
h2{font-family:'Lexend Exa';font-weight:300;font-size:22pt;line-height:1.1;letter-spacing:-.02em;margin-bottom:6mm}h2.h2s{font-size:18pt;margin-bottom:5mm}
h4{font-weight:500;font-size:9pt;line-height:1.3;margin-bottom:1mm}
.lead{font-size:9.4pt;line-height:1.5}.w70{width:74%;margin-bottom:6mm}
.small{font-size:7.4pt;line-height:1.48;color:${GRAPHITE}}
.two{display:grid;grid-template-columns:1fr 1fr;gap:8mm}.two>div>.mono:first-child{margin-bottom:2.4mm}
.rule-top{border-top:.2mm solid currentColor;padding-top:3mm;margin-top:7mm}.rule-top>.mono:first-child{margin-bottom:2.4mm}
.list{list-style:none}.list li{padding:1.2mm 0;border-bottom:.15mm solid ${MIST};line-height:1.42}
.cv-logo{position:absolute;left:18mm;right:18mm;top:62mm}
.cv-t{position:absolute;left:14mm;bottom:28mm;width:150mm}.cv-t h1{margin:4mm 0 5mm}.cv-t p{font-size:9.6pt;color:#c9cbcd;width:128mm}
.diag svg,.diagx svg{display:block;width:100%}.diag .t,.diagx .t{font:500 34px 'IBM Plex Mono';fill:${INK}}
.diag{background:${BONE};padding:4mm}.cl2{margin-top:7mm;grid-template-columns:52mm 1fr}.diagx{background:${BONE};padding:3mm}
.mn-r{display:grid;grid-template-columns:70mm 1fr 30mm;gap:6mm;align-items:center;padding:6mm 0;border-top:.2mm solid ${MIST}}
.mn-v{display:flex;align-items:center;min-height:14mm}
.wrong{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm}.wr-t svg{display:block;width:100%}
.wr-l{font-size:7.4pt;line-height:1.35;margin-top:2mm;display:flex;gap:2mm}.no{font:500 5.8pt 'IBM Plex Mono';color:${MINERAL};padding-top:.5mm}
.wr-t{margin-bottom:4mm}
.sw{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}
.sw-b{height:30mm;display:flex;align-items:flex-end;padding:3mm;font-size:9pt;font-weight:400}
.sw table{width:100%;border-collapse:collapse;font-size:6.8pt;margin-top:1.6mm}.sw td{padding:.8mm 0;border-bottom:.15mm solid ${MIST};vertical-align:top}.sw td:first-child{font:500 5.6pt 'IBM Plex Mono';letter-spacing:.1em;color:${MINERAL};width:14mm;padding-top:1.1mm}
.prop{display:flex;height:9mm;font-size:7pt}.prop>div{display:flex;align-items:center;padding-left:2.4mm}
.ty-r{display:grid;grid-template-columns:48mm 1fr;gap:6mm;padding:3.6mm 0;border-top:.2mm solid ${MIST}}
.ty-r h4{font-size:11pt;font-weight:400;margin:1mm 0}
.ty-big{font-size:30pt;line-height:1;margin-bottom:2mm}.ty-chars{font-size:8.6pt;line-height:1.45}
.exa{font-family:'Lexend Exa';font-weight:300}.lx{font-family:'Lexend';font-weight:300}.mn{font-family:'IBM Plex Mono';font-weight:400}
.hi-1{font-family:'Lexend Exa';font-weight:300;font-size:20pt;line-height:1.1;margin:2mm 0 3mm}
.hi-2{font-family:'Lexend Exa';font-weight:400;font-size:8pt;letter-spacing:.12em;margin-bottom:2.4mm}
.hi-3{font-size:9pt;line-height:1.55;width:88%;margin-bottom:2.4mm}.hi-4{font:500 6pt 'IBM Plex Mono';letter-spacing:.14em;color:${MINERAL}}
.spec{width:100%;border-collapse:collapse;margin-top:4mm;font-size:7.4pt}.spec td{padding:1.2mm 0;border-bottom:.15mm solid ${MIST}}.spec td:first-child{width:24mm;font:500 5.8pt 'IBM Plex Mono';letter-spacing:.12em;text-transform:uppercase;color:${MINERAL}}
.mk svg{display:block;width:100%;height:auto}
.scene{margin-bottom:6mm}.cap2{margin-top:2mm}
.signs{display:grid;grid-template-columns:2fr 1fr 1fr;gap:5mm;align-items:end}
.sg-cap{display:grid;grid-template-columns:2fr 1fr 1fr;gap:5mm;margin-top:2mm}.note{margin-top:5mm}
.soc{display:grid;grid-template-columns:62mm 1fr;gap:7mm}
.ph svg{filter:drop-shadow(0 1mm 2mm rgba(0,0,0,.25))}
.posts{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin-bottom:3mm}
.soc-r .list{margin-top:2mm}
.bn svg{box-shadow:0 .5mm 2mm rgba(0,0,0,.2)}
.webw{display:grid;grid-template-columns:1fr 40mm;gap:6mm;align-items:end;margin-bottom:6mm}
.br{border-radius:2mm;overflow:hidden;box-shadow:0 1mm 3mm rgba(0,0,0,.25);background:#fff}
.br-bar{height:6mm;background:#E9E9E7;display:flex;align-items:center;gap:1.4mm;padding:0 3mm}.br-bar i{width:1.8mm;height:1.8mm;border-radius:50%;background:#C4C4C0;display:block}
.br-bar span{margin-left:4mm;background:#fff;border-radius:1mm;padding:.6mm 4mm;font:400 5.4pt 'IBM Plex Mono';color:${MINERAL}}
.w-hero{background:#0E0E0F;color:#fff;height:62mm;position:relative;padding:5mm 7mm}
.w-nav{display:flex;justify-content:space-between;align-items:center}.w-logo{width:24mm}
.w-links{font:400 5.6pt 'Lexend';display:flex;gap:4mm;color:#d9dadb}.w-links span{display:block}
.w-line{position:absolute;inset:0;width:100%;height:100%}
.w-h1{font-family:'Lexend Exa';font-weight:300;font-size:15pt;line-height:1.12;margin-top:12mm;position:relative}
.w-p{font-size:6.6pt;color:#b9bbbd;width:62mm;margin-top:3mm;position:relative}
.w-btn{display:inline-block;margin-top:4mm;border:.2mm solid #fff;padding:1.4mm 3.4mm;font:400 5.6pt 'Lexend Exa';letter-spacing:.1em;position:relative}
.w-sec{padding:5mm 7mm}.w-k{font:500 5pt 'IBM Plex Mono';letter-spacing:.14em;text-transform:uppercase;color:${MINERAL};margin-bottom:3mm}
.w-areas{display:grid;grid-template-columns:repeat(5,1fr);gap:2.4mm}.w-areas>div{border-top:.3mm solid ${INK};padding-top:1.6mm}
.w-an{font:400 5pt 'Lexend Exa';letter-spacing:.1em}.w-aq{font-size:5.6pt;color:${GRAPHITE};margin-top:1mm;line-height:1.35}
.w-band{background:${BONE};display:flex;gap:6mm;padding:4mm 7mm;font:300 8.4pt 'Lexend Exa'}
.mob{background:#0B0B0C;border-radius:5mm;padding:1.6mm}.mob-s{background:#0E0E0F;border-radius:3.6mm;overflow:hidden;color:#fff;padding:4mm 3mm 6mm;height:78mm}
.mob-nav{display:flex;justify-content:space-between;align-items:center;font-size:9pt}.mob-s img{width:100%;display:block;margin:9mm 0 5mm}
.mob-h{font-family:'Lexend Exa';font-weight:300;font-size:8pt;line-height:1.2}.mob-b{display:inline-block;margin-top:4mm;border:.2mm solid #fff;padding:1mm 2.4mm;font:400 4.6pt 'Lexend Exa'}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm}.st{border-top:.6mm solid ${MIST};padding-top:3mm;color:${MINERAL}}.st.on{border-color:${INK};color:${INK}}
.st h4{font-size:10pt;margin:1.4mm 0 1mm}.st p{font-size:7.8pt}
`;

function html() {
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>PRAXIS — Sistema de identidad · Parte 1</title><style>${css}</style></head><body>${[pCover(), pClear(), pMin(), pWrong(), pColor(), pType(), pFacade(), pReception(), pSocial(), pWeb(), pNext()].join('\n')}</body></html>`;
}

(async () => {
  fs.mkdirSync(path.join(OUT, 'editable'), { recursive: true });
  fs.mkdirSync(path.join(OUT, 'mockups'), { recursive: true });
  const file = path.join(OUT, 'editable', 'PRAXIS_Sistema_parte_1.html');
  fs.writeFileSync(file, html());
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  const pg = await browser.newPage({ deviceScaleFactor: 3 });
  await pg.goto('file://' + file);
  await pg.evaluate(() => document.fonts.ready);
  await pg.waitForTimeout(600);
  await pg.pdf({ path: path.join(OUT, 'PRAXIS_Sistema_parte_1.pdf'), width: '210mm', height: '297mm', printBackground: true, preferCSSPageSize: true });
  for (const el of await pg.$$('.mk')) {
    const name = await el.getAttribute('data-name');
    await el.screenshot({ path: path.join(OUT, 'mockups', `PRAXIS_mockup_${name}.png`) });
  }
  await browser.close();
  console.log('ok');
})();
