// PRAXIS — Logotipo definitivo en construccion: vectorizacion de la imagen elegida por el cliente.
// Medidas tomadas de la imagen (altura de mayusculas H = 57 px) y llevadas a H = 100 unidades.
// Origen: borde izquierdo de la P, linea superior de mayusculas. Eje y hacia abajo.

const paper = require('paper/dist/paper-core.js');
const S = require('../etapa1/symbols');
const T = require('../etapa1/type');
paper.setup(new paper.Size(4000, 4000));
const f = S.f;

const rect = (x, y, w, h) => new paper.Path.Rectangle({ point: [x, y], size: [w, h], insert: false });
const rrect = (x, y, w, h, r) => new paper.Path.Rectangle({ point: [x, y], size: [w, h], radius: r, insert: false });
const poly = pts => new paper.Path({ segments: pts, closed: true, insert: false });
const U = (a, b) => a.unite(b, { insert: false });
const D = (a, b) => a.subtract(b, { insert: false });
const I = (a, b) => a.intersect(b, { insert: false });
const union = arr => arr.reduce(U);

// ---------------- Parametros medidos ----------------
const P = {
  s: 16,          // grosor de barras y astas (v1.1: mas grueso, a pedido del cliente; la imagen mide 13)
  bh: 58.5,       // alto exterior del cuenco de P y R
  r: 22,          // radio exterior de las esquinas redondeadas
  // posiciones horizontales [izquierda, derecha]
  P: [0, 116], R: [212, 321], A: [410, 543], X: [618, 744], I: [836, 852], S: [954, 1064],
  pNotch: 26.5,   // la asta de la P empieza aqui (corte diagonal a 45 grados)
  legW: 19,     // ancho horizontal de la pierna de la R
  legTopX: 30,    // inicio de la pierna (desde el borde izquierdo de la R) sobre la barra inferior del cuenco
  aLeg: 19,     // ancho horizontal de cada pierna de la A
  aTop: 12,       // ancho del apice plano de la A
  xArm: 24,       // ancho horizontal de cada brazo de la X (brazos a 45 grados)
  sMid: [41.5, 57.5], // barra media de la S (alto = s)
  sTopEnd: 1061,  // remate de la barra superior de la S
};

// Cuenco: rectangulo con esquinas derechas redondeadas, abierto a la izquierda
function bowlShape(x0, w) {
  const { s, bh, r } = P;
  const outer = union([rrect(x0, 0, w, bh, r), rect(x0, 0, w / 2, bh)]);
  const inner = union([rrect(x0 + s, s, w - 2 * s, bh - 2 * s, r - s), rect(x0 - 1, s, w / 2, bh - 2 * s)]);
  return D(outer, inner);
}

function glyphs() {
  const { s, bh } = P;
  // P: cuenco + asta separada de la barra superior por un corte a 45 grados
  const [p0, p1] = P.P;
  const pStem = poly([[p0, 100], [p0 + s, 100], [p0 + s, P.pNotch + s], [p0, P.pNotch]]);
  const gP = union([bowlShape(p0, p1 - p0), D(pStem, rect(p0 - 1, -1, s + 2, s + 1)), ]);
  // corte: se retira el lado izquierdo del cuenco entre la barra superior y la asta
  const gP2 = D(gP, poly([[p0 - 1, s], [p0 + s + 0.01, s], [p0 + s + 0.01, P.pNotch + s - 0.01], [p0 - 1, P.pNotch - 1]]));
  const gPf = U(gP2, pStem);

  // R: cuenco + asta completa + pierna
  const [r0, r1] = P.R;
  const legTop = bh - s, xt = r0 + P.legTopX;
  const k = ((r1 - P.legW) - xt) / (100 - legTop);
  const leg = poly([[xt, legTop], [xt + P.legW, legTop], [r1, 100], [r1 - P.legW, 100]]);
  const gR = union([bowlShape(r0, r1 - r0 - 0.5 * 0), rect(r0, 0, s, 100), leg]);

  // A: lambda con apice plano estrecho
  const [a0, a1] = P.A, ac = (a0 + a1) / 2;
  const legL = poly([[a0, 100], [a0 + P.aLeg, 100], [ac + P.aTop / 2, 0], [ac - P.aTop / 2, 0]]);
  const legR = poly([[a1, 100], [a1 - P.aLeg, 100], [ac - P.aTop / 2, 0], [ac + P.aTop / 2, 0]]);
  const gA = U(legL, legR);

  // X: dos brazos iguales
  const [x0, x1] = P.X, w = P.xArm;
  const back = poly([[x0, 0], [x0 + w, 0], [x1, 100], [x1 - w, 100]]);
  const fwd = poly([[x1 - w, 0], [x1, 0], [x0 + w, 100], [x0, 100]]);
  const gX = U(back, fwd);

  // I
  const gI = rect(P.I[0], 0, s, 100);

  // S: C superior (abierta a la derecha) + C inferior (abierta a la izquierda), esquinas de radio r
  const [s0, s1] = P.S, r = P.r, [m0, m1] = P.sMid;
  let up = D(union([rrect(s0, 0, P.sTopEnd - s0, m1, r), rect(s0 + r, 0, P.sTopEnd - s0 - r, m1)]),
             union([rrect(s0 + s, s, P.sTopEnd - s0, m1 - 2 * s, r - s), rect(s0 + s + r, s, P.sTopEnd, m1 - 2 * s)]));
  up = D(up, rect(s1 - r, s + 0.5, 100, m1 + 1)); // la barra media termina en la curva de la C inferior
  let lo = D(union([rrect(s0, m0, s1 - s0, 100 - m0, r), rect(s0, m0, s1 - s0 - r, 100 - m0)]),
             union([rrect(s0 - 100, m0 + s, s1 - s0 + 100 - s, 100 - m0 - 2 * s, r - s)]));
  lo = D(lo, rect(s0 - 1, m0 - 1, r + 1, m1 - m0 + 2)); // la esquina izquierda de la barra media la da la C superior
  const gS = U(up, lo);

  return { P: gPf, R: gR, A: gA, X: gX, I: gI, S: gS };
}

// Linea larga: prolonga el brazo "/" de la X por su eje y se afila hasta una punta en cada extremo.
// v1.1: nace del mismo brazo, sin separacion (pedido del cliente). Se une a la X en un solo contorno.
const LINE = { top: -131, bottom: 311, hw: 3.6, neck: 18 };
function axisX(y) { const [x0, x1] = P.X, w = P.xArm; return (x1 - w / 2) - y * (x1 - x0 - w) / 100; }
// Perfil del ancho: nace con el ancho del brazo y se adelgaza en curva continua hasta la punta.
function spike(y0, y1, steps = 48) {
  const w = P.xArm, hL = LINE.hw, left = [], right = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, y = y0 + (y1 - y0) * t;
    const hw = (w / 2 - hL) * Math.pow(1 - t, 4) + hL * (1 - Math.pow(t, 1.5));
    left.push([axisX(y) - hw, y]); right.push([axisX(y) + hw, y]);
  }
  return left.concat(right.reverse());
}
function bladePts({ top = LINE.top, bottom = LINE.bottom } = {}) {
  return { upper: spike(1, top), lower: spike(99, bottom) };
}
function xWithLine(opts) {
  G = G || glyphs();
  const b = bladePts(opts);
  return union([G.X, poly(b.upper), poly(b.lower)]);
}

// Descriptor: Lexend Exa Medium, mayusculas de 0,235 H; cada palabra ocupa el ancho medido en la imagen.
const DESC = { font: 'lexend-exa-500.ttf', cap: 23.5, y: 171, words: [['FÁBRICA', 110, 361], ['DE', 413, 473], ['APRENDIZAJE', 571, 975]] };
function descriptor() {
  return DESC.words.map(([w, a, b]) => { const t = T.justified(DESC.font, w, DESC.cap, b - a); return `<path transform="translate(${a} ${DESC.y})" d="${t.d}"/>`; }).join('');
}

let G = null;
const lettersNoX = () => { G = G || glyphs(); return ['P', 'R', 'A', 'I', 'S'].map(c => G[c].pathData).join(''); };
const wordPath = () => { G = G || glyphs(); return ['P', 'R', 'A', 'X', 'I', 'S'].map(c => G[c].pathData).join(''); };
const xPath = () => { G = G || glyphs(); return G.X.pathData; };

// Composiciones. Cada una devuelve { w, h, inner } con el origen en la esquina superior izquierda.
function wrap(inner, x0, y0, x1, y1) { return { w: x1 - x0, h: y1 - y0, inner: `<g transform="translate(${f(-x0)} ${f(-y0)})">${inner}</g>` }; }
function withLine(top, bottom, desc) {
  const xl = xWithLine({ top, bottom });
  const xs = [0, P.S[1], axisX(top), axisX(bottom)];
  return wrap(`<path d="${lettersNoX()}"/><path d="${xl.pathData}"/>${desc ? descriptor() : ''}`, Math.min(...xs), top, Math.max(...xs), bottom);
}
function logo() { return withLine(LINE.top, LINE.bottom, true); }      // PRAXIS + descriptor + linea, como la imagen
function wordmark() { return withLine(-80, 180, false); }               // PRAXIS + linea corta, sin descriptor
function wordmarkPlain() { return wrap(`<path d="${wordPath()}"/>`, 0, 0, P.S[1], 100); }
function isotipo() {                                                    // solo la X con su linea, centrada en un cuadrado
  const top = -62, bottom = 162, xl = xWithLine({ top, bottom });
  const xs = [P.X[0], P.X[1], axisX(top), axisX(bottom)];
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  const side = Math.max(x1 - x0, bottom - top), cx = (x0 + x1) / 2, cy = (top + bottom) / 2;
  return wrap(`<path d="${xl.pathData}"/>`, cx - side / 2, cy - side / 2, cx + side / 2, cy + side / 2);
}
function isotipoPlain() { const s = P.X[1] - P.X[0]; return wrap(`<path d="${xPath()}"/>`, P.X[0], (100 - s) / 2, P.X[1], (100 + s) / 2); }

module.exports = { P, LINE, DESC, glyphs, axisX, xWithLine, logo, wordmark, wordmarkPlain, isotipo, isotipoPlain, wordPath, xPath };
