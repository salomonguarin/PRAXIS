// PRAXIS — Etapa 2. Composiciones del logotipo (todas en vectores; el texto va convertido a trazados).
const S = require('../etapa1/symbols');
const T = require('../etapa1/type');
const WM = require('./wordmark');

const DESC = 'FÁBRICA DE APRENDIZAJE';
const DESC_FONT = 'lexend-exa-300.ttf';
const f = S.f;

// Opciones de peso. s = grosor del trazo de las letras, en % de la altura de mayusculas.
const TRAZO = (100 / 7) * Math.cos(Math.atan(5 / 7)); // grosor perpendicular del trazo del simbolo = 11,63
const WEIGHTS = {
  A: { key: 'A', name: 'Ligera', s: 8.5, gaps: [50, 44, 40, 42, 50], note: 'La más cercana a la referencia.' },
  B: { key: 'B', name: 'Intermedia', s: 10, gaps: [48, 42, 38, 40, 48], note: 'Punto medio entre ligereza y presencia.' },
  C: { key: 'C', name: 'Trazo', s: TRAZO, gaps: [46, 40, 36, 38, 46], note: 'Las letras tienen el grosor exacto del trazo del símbolo.' },
  // D: proporciones tomadas de la referencia del cliente (letras anchas, espaciado de ~1 H, A en punta).
  D: { key: 'D', name: 'Referencia', s: 12, W: 106, WS: 106, WA: 116, apex: 'point', overshoot: 2.5, gaps: [100, 88, 82, 88, 100], note: 'Proporciones de la referencia aportada.' },
};
const REC = 'C';

const cache = {};
function wm(k = REC) { return cache[k] || (cache[k] = WM.wordmark(WEIGHTS[k])); }

// Linea de refraccion: prolonga el borde comun del trazo del simbolo. En coordenadas del simbolo: x = 100 - m - (5/7) y
const M = 100 / 7;
const refrLine = (x0, y1, y2) => [[x0 + 100 - M - (5 / 7) * y1, y1], [x0 + 100 - M - (5 / 7) * y2, y2]];

// --- Wordmark solo ---
function wordmarkOnly(k = REC) {
  const w = wm(k);
  return { w: w.w, h: 100, inner: `<path d="${w.d}"/>` };
}

// --- Principal (apilada): wordmark y descriptor justificado al mismo ancho ---
function stacked(k = REC) {
  const w = wm(k), cap = 16, gap = 38;
  const d = T.justified(DESC_FONT, DESC, cap, w.w);
  const y = 100 + gap;
  return { w: w.w, h: y + cap, inner: `<path d="${w.d}"/><path transform="translate(0 ${y})" d="${d.d}"/>`, descY: y };
}

// --- Horizontal: wordmark | descriptor en dos lineas ---
function horizontal(k = REC) {
  const w = wm(k), cap = 19, g = 46, rw = 2.4;
  const l1 = T.textPath(DESC_FONT, 'FÁBRICA DE', { cap, track: cap * 0.42 });
  const l2 = T.textPath(DESC_FONT, 'APRENDIZAJE', { cap, track: cap * 0.42 });
  const rx = w.w + g, tx = rx + rw + g;
  const W = tx + Math.max(l1.w, l2.w);
  return { w: W, h: 100, inner: `<path d="${w.d}"/><rect x="${f(rx)}" y="0" width="${rw}" height="100"/><path transform="translate(${f(tx)} ${f(31 - cap)})" d="${l1.d}"/><path transform="translate(${f(tx)} ${f(81 - cap)})" d="${l2.d}"/>` };
}

// --- Isotipo ---
function symbol(reduced = false) {
  return { w: 100, h: 100, inner: S.toPolygons(S.refraccion(7, reduced ? 0 : 0.25, 1)) };
}

// --- Area de la arquitectura: wordmark / NOMBRE DEL AREA ---
function area(name, k = REC) {
  const w = wm(k), cap = 30, gap = 44;
  const t = T.textPath('lexend-exa-400.ttf', name, { cap, track: cap * 0.34 });
  const y = 100 + gap;
  return { w: Math.max(w.w, t.w), h: y + cap, inner: `<path d="${w.d}"/><path transform="translate(0 ${y})" d="${t.d}"/>` };
}

// SVG en linea (para el documento)
const inline = (L, { cls = 'lock', pad = 0, style = '' } = {}) =>
  `<svg class="${cls}" style="${style}" viewBox="${-pad} ${-pad} ${f(L.w + 2 * pad)} ${f(L.h + 2 * pad)}" fill="currentColor">${L.inner}</svg>`;

// Archivo SVG independiente
function file(L, { fill = '#111111', title = 'PRAXIS', pad = 0 } = {}) {
  const W = L.w + 2 * pad, H = L.h + 2 * pad;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${f(W)} ${f(H)}" width="${f(W * 4)}" height="${f(H * 4)}" role="img" aria-label="${title}">
  <title>${title}</title>
  <g fill="${fill}">${L.inner}</g>
</svg>
`;
}

// --- Version firma (D): wordmark, linea de refraccion afilada y descriptor partido por la linea ---
const K = 5 / 7, NX = 1 / Math.sqrt(1 + K * K), NY = K / Math.sqrt(1 + K * K);
function blade(x0, y1, y2, yc = 50, t = 4.4) {
  const lx = y => x0 + 100 - M - K * y;
  return `<polygon points="${f(lx(y1))},${f(y1)} ${f(lx(yc) + NX * t)},${f(yc + NY * t)} ${f(lx(y2))},${f(y2)} ${f(lx(yc) - NX * t)},${f(yc - NY * t)}"/>`;
}
const DCAP = 22, DTRACK = 0.55, DESC_FONT_D = 'lexend-exa-400.ttf'; // descriptor: mayusculas de 0,22 H; tracking en fraccion de DCAP
function descParts() {
  const a = T.textPath(DESC_FONT_D, 'FÁBRICA DE', { cap: DCAP, track: DCAP * DTRACK });
  const b = T.textPath(DESC_FONT_D, 'APRENDIZAJE', { cap: DCAP, track: DCAP * DTRACK });
  return { a, b };
}
function signature(k = 'D', { line = true } = {}) {
  const w = wm(k), X0 = w.boxes.X[0], dy = 100 + 88;
  const { a, b } = descParts();
  const lx = y => X0 + 100 - M - K * y;
  let inner = `<path d="${w.d}"/>`, top = 0, bottom = dy + DCAP;
  if (line) {
    // la linea cruza el espacio entre DE y APRENDIZAJE, cerca de la A (como en la referencia)
    const xl = lx(dy + DCAP / 2), g = DCAP * 5;
    const ax = xl - 0.9 * g - a.w, bx = ax + a.w + g;
    signature.margins = [ax, w.w - (bx + b.w)];
    const y1 = -86, y2 = bottom + 70;
    inner += `<path transform="translate(${f(ax)} ${dy})" d="${a.d}"/><path transform="translate(${f(bx)} ${dy})" d="${b.d}"/>${blade(X0, y1, y2)}`;
    const xs = [0, w.w, lx(y1), lx(y2)];
    const minx = Math.min(...xs), maxx = Math.max(...xs);
    return { w: maxx - minx, h: y2 - y1, inner: `<g transform="translate(${f(-minx)} ${-y1})">${inner}</g>`, wmOffset: [-minx, -y1], wmW: w.w };
  }
  // version limpia: descriptor centrado con un espacio normal entre palabras
  const g = DCAP * 2.2, D = a.w + g + b.w, ax = (w.w - D) / 2;
  inner += `<path transform="translate(${f(ax)} ${dy})" d="${a.d}"/><path transform="translate(${f(ax + a.w + g)} ${dy})" d="${b.d}"/>`;
  return { w: w.w, h: bottom, inner };
}

// D: wordmark solo
function wordmarkD() { const w = wm('D'); return { w: w.w, h: 100, inner: `<path d="${w.d}"/>` }; }

module.exports = { signature, blade, wordmarkD, DCAP, WEIGHTS, REC, TRAZO, wm, wordmarkOnly, stacked, horizontal, symbol, area, inline, file, refrLine, M };
