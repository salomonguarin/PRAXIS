// PRAXIS — Etapa 2 · Opcion D (proporciones de la referencia del cliente).
// Genera un documento corto de comparacion y decision (HTML editable + PDF A4) y los archivos SVG/PNG de la opcion D.
// Uso: node etapa2/build_logo_D.js   (desde la carpeta _fuente)

const fs = require('fs');
const path = require('path');
const S = require('../etapa1/symbols');
const L = require('./lockups');

const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(ROOT, '02_Etapa_2_Identidad_Visual');
const INK = '#111111', GRAPHITE = '#3A3A3C', MINERAL = '#8C8E90', MIST = '#E6E6E3', BONE = '#F3F3F0';
const TOTAL = 4;
const f = S.f;
const li = a => a.map(x => `<li>${x}</li>`).join('');
const hd = n => `<div class="hd"><span>PRAXIS — Manual de marca</span><span>Etapa 2 · Logotipo · Opción D</span><span>${String(n).padStart(2, '0')} / ${String(TOTAL).padStart(2, '0')}</span></div>`;
const ft = l => `<div class="ft"><span>${l}</span><span>Propuesta para aprobación · v0.3</span></div>`;
const page = (n, cls, inner, foot) => `<section class="page ${cls}">${hd(n)}<div class="body">${inner}</div>${ft(foot)}</section>`;
const num = (v, d = 2) => v.toFixed(d).replace('.', ',');

const FIRMA = L.signature('D');
const LIMPIA = L.signature('D', { line: false });
const WMD = L.wordmarkD();
const D = L.WEIGHTS.D, C = L.WEIGHTS.C;
const wD = L.wm('D'), wC = L.wm('C');
const refB64 = fs.readFileSync(path.join(ROOT, '00_Documentos_base', 'referencias', 'referencia_cliente_logo.png')).toString('base64');

// ---------------------------------------------------------------- 01 Portada
function pCover() {
  return `<section class="page dark cover">
    <div class="hd"><span>PRAXIS — Fábrica de Aprendizaje</span><span>Manual de marca</span><span>Etapa 2 · v0.3</span></div>
    <div class="cv-logo">${L.inline(FIRMA)}</div>
    <div class="cv-t"><div class="mono">Etapa 2 · Logotipo · Opción D</div><h1>Su referencia,<br>con la X de PRAXIS</h1>
      <p>Versión construida con las proporciones del logo que eligió: letras anchas, espaciado amplio, A en punta y la línea que atraviesa la X y el descriptor. La X sigue siendo el símbolo aprobado.</p></div>
    <div class="ft"><span>Noviembre de 2026</span><span>Propuesta para aprobación · v0.3</span></div>
  </section>`;
}

// ---------------------------------------------------------------- 02 Comparacion
function pCompare() {
  const letterW = num(D.W / 100), aW = num(D.WA / 100);
  const gaps = D.gaps.map(g => g / 100), gC = C.gaps.map(g => g / 100);
  const rows = [
    ['Ancho total de la palabra', 'aprox. 10,5 H', `${num(wD.w / 100, 1)} H`, `${num(wC.w / 100, 1)} H`],
    ['Ancho de P, R y S', 'aprox. 1,1 H', `${letterW} H`, '0,80 H'],
    ['Espacio entre letras', 'aprox. 1,0 H', `${num(Math.min(...gaps))} – ${num(Math.max(...gaps))} H`, `${num(Math.min(...gC))} – ${num(Math.max(...gC))} H`],
    ['Grosor de las letras', 'aprox. 13 % de H', `${num(D.s, 0)} % de H`, '11,6 % de H'],
    ['A', 'En punta, sin travesaño', 'En punta, sin travesaño', 'Ápice plano, sin travesaño'],
    ['X', 'Trazo grueso y línea', 'Símbolo aprobado y línea', 'Símbolo aprobado'],
    ['Línea', 'aprox. 45°', 'Inclinación del símbolo', 'No forma parte del logo'],
    ['Descriptor', 'aprox. 0,24 H, centrado', `${num(L.DCAP / 100)} H, centrado`, '0,16 H, justificado'],
    ['Efectos', 'Brillo y relieve metálico', 'Ninguno: color plano', 'Ninguno: color plano'],
  ];
  return page(2, '', `
    <div class="mono k">Comparación</div>
    <h2 class="h2s">Referencia y opción D</h2>
    <div class="cmp2">
      <div class="cp"><div class="cp-img"><img src="data:image/png;base64,${refB64}"></div><span class="mono dim">Referencia aportada</span></div>
      <div class="cp"><div class="cp-d">${L.inline(FIRMA)}</div><span class="mono dim">Opción D · versión firma</span></div>
    </div>
    <table class="mx"><thead><tr><th></th><th>Referencia</th><th class="hl">Opción D</th><th>Opción C (v0.2)</th></tr></thead>
      <tbody>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td class="hl">${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table>
    <p class="small note">H = altura de las mayúsculas. Las medidas de la referencia son aproximadas: se tomaron de una imagen comprimida con brillo, que engrosa los bordes.</p>
    <div class="two rule-top">
      <div><div class="mono">Diferencias que se mantienen a propósito</div><ul class="list">${li(['La X es el símbolo aprobado, como usted pidió, y no una X dibujada para la ocasión.', 'La línea sigue la inclinación del símbolo y prolonga su borde común. En la referencia va a unos 45°.', 'Sin brillo ni efecto metálico: el logo debe funcionar en negro y blanco, impreso, bordado o grabado.'])}</ul></div>
      <div><div class="mono">Qué cambia frente a la opción C</div><ul class="list">${li(['Letras más anchas y espaciado más de dos veces mayor: la palabra pasa de 6,6 H a 10 H de ancho.', 'La A termina en punta.', 'La línea entra al logotipo en la versión firma.', 'Descriptor centrado, más grande y en peso Regular.'])}</ul></div>
    </div>`, 'Comparación');
}

// ---------------------------------------------------------------- 03 Versiones
function pVersions() {
  const tile = (cls, Lk, cap, w) => `<div class="tile ${cls}"><div class="tile-in" style="width:${w}">${L.inline(Lk)}</div><span class="cap mono">${cap}</span></div>`;
  return page(3, '', `
    <div class="mono k">Opción D</div>
    <h2 class="h2s">Versiones</h2>
    <div class="vg">
      ${tile('t-ink v-f', FIRMA, 'Firma · negativo', '84%')}
      ${tile('t-white v-f', FIRMA, 'Firma · positivo', '84%')}
      ${tile('t-ink v-l', LIMPIA, 'Principal · negativo', '84%')}
      ${tile('t-white v-l', LIMPIA, 'Principal · positivo', '84%')}
      <div class="vg2">
        ${tile('t-bone v-s', WMD, 'Wordmark solo', '84%')}
        ${tile('t-ink v-s', L.symbol(), 'Isotipo', '40%')}
      </div>
    </div>
    <table class="mx use"><thead><tr><th>Versión</th><th>Uso</th><th>Ancho mínimo preliminar</th></tr></thead><tbody>
      <tr><td>Firma</td><td>Presentación de la marca: fachada, recepción, portadas, pantallas, video, eventos y redes.</td><td>80 mm impreso · 600 px</td></tr>
      <tr><td>Principal</td><td>Uso general: papelería, documentos, presentaciones, web, uniformes y materiales de formación.</td><td>55 mm · 400 px</td></tr>
      <tr><td>Wordmark solo</td><td>Formatos pequeños o muy bajos, donde el descriptor ya no se lee.</td><td>25 mm · 180 px</td></tr>
      <tr><td>Isotipo</td><td>Avatar, favicono, sellos y señalización. Nunca junto al wordmark.</td><td>6 mm (reducido: 3,5 mm)</td></tr>
    </tbody></table>
    <p class="small note">Los mínimos se derivan de la altura del descriptor (0,22 H) y del grosor de la línea. Se confirman con prueba de impresión al cerrar el manual.</p>`, 'Versiones');
}

// ---------------------------------------------------------------- 04 Aplicacion y decision
function pApply() {
  const off = FIRMA.wmOffset;
  // portada A4: firma centrada
  const sc = 150 / FIRMA.w;
  const cover = `<svg class="cmp" viewBox="0 0 210 297"><rect width="210" height="297" fill="${INK}"/>
      <g transform="translate(${f((210 - FIRMA.w * sc) / 2)} ${f(148 - FIRMA.h * sc / 2)}) scale(${f(sc)})" fill="#fff">${FIRMA.inner}</g>
      <g font-family="IBM Plex Mono" font-size="3.4" fill="#8C8E90" letter-spacing="1"><text x="30" y="40">TÍTULO DEL DOCUMENTO</text><text x="180" y="272" text-anchor="end">PRAXIS OPERATIONS</text></g></svg>`;
  const sc2 = 64 / LIMPIA.w;
  const card = `<svg class="cmp" viewBox="0 0 85 55"><rect width="85" height="55" fill="${INK}"/><g transform="translate(${f((85 - LIMPIA.w * sc2) / 2)} ${f(27.5 - LIMPIA.h * sc2 / 2)}) scale(${f(sc2)})" fill="#fff">${LIMPIA.inner}</g></svg>`;
  const card2 = `<svg class="cmp" viewBox="0 0 85 55"><rect width="85" height="55" fill="#fff"/><g transform="translate(8 8) scale(${f(30 / WMD.w)})" fill="${INK}">${WMD.inner}</g>
      <g font-family="Lexend" fill="${INK}"><text x="8" y="40" font-size="3.6" font-weight="400">Nombre Apellido</text></g><g font-family="IBM Plex Mono" fill="${MINERAL}" font-size="2.1" letter-spacing=".5"><text x="8" y="44.5">CARGO · ÁREA</text><text x="8" y="48.5">correo@dominio · +57 000 000 0000</text></g></svg>`;
  const sc3 = 80 / FIRMA.w;
  const post = `<svg class="cmp" viewBox="0 0 100 100"><rect width="100" height="100" fill="${INK}"/><g transform="translate(10 ${f(50 - FIRMA.h * sc3 / 2)}) scale(${f(sc3)})" fill="#fff">${FIRMA.inner}</g></svg>`;
  const sizes = [64, 42, 28, 20];
  return page(4, '', `
    <div class="mono k">Opción D</div>
    <h2 class="h2s">Aplicación y decisión</h2>
    <div class="ap">
      <div class="ap-c c1">${cover}<span class="mono dim">Portada A4 · firma</span></div>
      <div class="ap-r">
        <div class="ap-c">${card}<span class="mono dim">Tarjeta · anverso · principal</span></div>
        <div class="ap-c">${card2}<span class="mono dim">Tarjeta · reverso · wordmark solo</span></div>
        <div class="ap-c sq">${post}<span class="mono dim">Publicación 1 : 1 · firma</span></div>
      </div>
    </div>
    <div class="red rule-top"><div class="mono">Reducción · wordmark solo, sin correcciones</div>
      <div class="red-r">${sizes.map(s => `<div>${L.inline(WMD, { style: `width:${s}mm` })}<span class="mono dim">${s} mm</span></div>`).join('')}</div></div>
    <div class="dec rule-top"><div class="mono">Decisión que se solicita</div>
      <div class="three dec-o">
        <div><div class="num">1</div><h4>Aprobar la opción D</h4><p>Firma, principal, wordmark solo e isotipo, tal como se presentan.</p></div>
        <div><div class="num">2</div><h4>Aprobar D con ajustes</h4><p>Por ejemplo: más o menos grosor, espaciado, tamaño del descriptor o largo de la línea.</p></div>
        <div><div class="num">3</div><h4>Volver a A, B o C</h4><p>Las opciones del documento v0.2 siguen disponibles.</p></div>
      </div>
      <p class="small">La tipografía de apoyo propuesta (Lexend Exa, Lexend e IBM Plex Mono) no cambia con esta opción.</p>
    </div>`, 'Aplicación y decisión');
}

const fontsRel = '../_fuente/fonts/';
const css = `
@font-face{font-family:'Lexend';font-weight:300;src:url('${fontsRel}lexend-latin-300-normal.woff2')}
@font-face{font-family:'Lexend';font-weight:400;src:url('${fontsRel}lexend-latin-400-normal.woff2')}
@font-face{font-family:'Lexend';font-weight:500;src:url('${fontsRel}lexend-latin-500-normal.woff2')}
@font-face{font-family:'Lexend Exa';font-weight:300;src:url('${fontsRel}lexend-exa-latin-300-normal.woff2')}
@font-face{font-family:'IBM Plex Mono';font-weight:400;src:url('${fontsRel}ibm-plex-mono-latin-400-normal.woff2')}
@font-face{font-family:'IBM Plex Mono';font-weight:500;src:url('${fontsRel}ibm-plex-mono-latin-500-normal.woff2')}
@page{size:210mm 297mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;background:#777}
body{font-family:'Lexend';font-weight:300;color:${INK};font-size:8.2pt;line-height:1.5}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;background:#fff;margin:0 auto}
@media screen{.page{margin:8mm auto;box-shadow:0 2mm 8mm rgba(0,0,0,.35)}}
.page.dark{background:${INK};color:#fff}
.hd{position:absolute;top:9mm;left:14mm;right:14mm;display:grid;grid-template-columns:1fr 1fr 1fr;font:500 5.8pt 'IBM Plex Mono';letter-spacing:.14em;text-transform:uppercase;padding-bottom:2.6mm;border-bottom:.2mm solid currentColor}
.hd span:nth-child(2){text-align:center}.hd span:nth-child(3){text-align:right}
.ft{position:absolute;bottom:8mm;left:14mm;right:14mm;display:flex;justify-content:space-between;font:400 5.8pt 'IBM Plex Mono';letter-spacing:.14em;text-transform:uppercase;color:${MINERAL}}
.body{position:absolute;top:23mm;left:14mm;right:14mm;bottom:17mm}
.mono{font-family:'IBM Plex Mono';font-size:5.8pt;font-weight:500;letter-spacing:.14em;text-transform:uppercase;line-height:1.5}
.dim{color:${MINERAL}}.k{margin-bottom:3mm}
svg.lock{display:block;width:100%;height:auto}
h1{font-family:'Lexend Exa';font-weight:300;font-size:30pt;line-height:1.1;letter-spacing:-.02em}
h2{font-family:'Lexend Exa';font-weight:300;font-size:18pt;line-height:1.1;letter-spacing:-.02em;margin-bottom:5mm}
h4{font-weight:500;font-size:9.4pt;line-height:1.3;margin-bottom:1mm}
.small{font-size:7.2pt;line-height:1.48;color:${GRAPHITE}}
.two{display:grid;grid-template-columns:1fr 1fr;gap:8mm}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:8mm}
.rule-top{border-top:.2mm solid currentColor;padding-top:3mm;margin-top:6mm}
.rule-top>.mono:first-child,.two>div>.mono:first-child{margin-bottom:2.4mm}
.list{list-style:none}.list li{padding:1.2mm 0;border-bottom:.15mm solid ${MIST};line-height:1.4}
.num{font:500 5.8pt 'IBM Plex Mono';width:5mm;height:5mm;border:.2mm solid currentColor;border-radius:50%;display:flex;align-items:center;justify-content:center;margin-bottom:2.2mm}
.tile{position:relative;display:flex;align-items:center;justify-content:center;min-width:0}
.t-white{background:#fff;border:.2mm solid ${MIST}}.t-ink{background:${INK};color:#fff}.t-bone{background:${BONE}}
.cap{position:absolute;left:3mm;bottom:2.4mm;color:${MINERAL}}
.note{margin-top:2.5mm}
.cv-logo{position:absolute;left:20mm;right:20mm;top:74mm}
.cv-t{position:absolute;left:14mm;bottom:28mm;width:130mm}.cv-t h1{margin:4mm 0 5mm}.cv-t p{font-size:9.4pt;color:#c9cbcd;width:120mm}
.cover .ft{color:#9a9c9e}
.cmp2{display:grid;grid-template-columns:1fr 1fr;gap:4mm}
.cp-img{background:#0b0b0b;height:40mm;display:flex;align-items:center;justify-content:center;overflow:hidden}.cp-img img{display:block;width:100%}
.cp-d{background:${INK};color:#fff;height:40mm;display:flex;align-items:center;justify-content:center;padding:0 6mm}
.cp .mono{display:block;margin-top:1.8mm}
.mx{width:100%;border-collapse:collapse;margin-top:6mm;font-size:7.8pt}
.mx th{font:500 5.8pt 'IBM Plex Mono';letter-spacing:.14em;text-transform:uppercase;text-align:left;padding:1.8mm 2mm;border-bottom:.3mm solid ${INK};border-top:.3mm solid ${INK}}
.mx td{padding:1.5mm 2mm;border-bottom:.15mm solid ${MIST}}.mx td:first-child,.mx th:first-child{padding-left:0}
.mx .hl{background:${BONE}}
.vg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4mm}
.v-f{height:46mm}.v-l{height:38mm}
.vg2{grid-column:1 / 3;display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:4mm}.v-s{height:34mm}
.mx.use td:first-child{font-weight:500;width:28mm}.mx.use td:last-child{width:42mm}
.ap{display:grid;grid-template-columns:78mm 1fr;gap:6mm}
.ap-r{display:grid;grid-template-columns:1fr 1fr;gap:5mm;align-content:start}
.ap-c svg.cmp{display:block;width:100%;height:auto;box-shadow:0 .5mm 2mm rgba(0,0,0,.18)}
.ap-c .mono{display:block;margin-top:1.8mm}
.ap-c.sq{grid-column:1 / 3;width:52%}
.red-r{display:flex;align-items:flex-end;gap:6mm;margin:3mm 0 0}.red-r>div{display:flex;flex-direction:column;gap:1.6mm}.red-r svg{flex:none}
.dec-o{margin:2mm 0}
`;

function html() {
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>PRAXIS — Etapa 2 · Logotipo · Opción D</title><style>${css}</style></head><body>${[pCover(), pCompare(), pVersions(), pApply()].join('\n')}</body></html>`;
}

(async () => {
  const dir = path.join(OUT, 'logotipo_propuesta', 'opcion_D');
  ['svg', 'png'].forEach(d => fs.mkdirSync(path.join(dir, d), { recursive: true }));
  const file = path.join(OUT, 'editable', 'PRAXIS_Etapa2_Logotipo_opcion_D.html');
  fs.writeFileSync(file, html().replace(/\.\.\/_fuente\/fonts\//g, '../../_fuente/fonts/'));

  const set = [['PRAXIS_D_firma', FIRMA, 30], ['PRAXIS_D_principal', LIMPIA, 40], ['PRAXIS_D_wordmark', WMD, 30]];
  const variants = [['positivo', '#111111'], ['negativo', '#FFFFFF']];
  for (const [n, Lk, pad] of set) for (const [v, c] of variants)
    fs.writeFileSync(path.join(dir, 'svg', `${n}_${v}.svg`), L.file(Lk, { fill: c, title: `PRAXIS — opción D, ${n.replace('PRAXIS_D_', '')} (${v})`, pad }));

  if (process.argv.includes('--no-render')) return;
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  const pg = await browser.newPage();
  await pg.goto('file://' + file);
  await pg.evaluate(() => document.fonts.ready);
  await pg.waitForTimeout(500);
  await pg.pdf({ path: path.join(OUT, 'PRAXIS_Etapa2_Logotipo_opcion_D.pdf'), width: '210mm', height: '297mm', printBackground: true, preferCSSPageSize: true });
  const p2 = await browser.newPage({ deviceScaleFactor: 1 });
  for (const [n, Lk, pad] of set) for (const [v, c] of variants) {
    const Wd = Lk.w + 2 * pad, Hd = Lk.h + 2 * pad, px = 3600, ph = Math.round(px * Hd / Wd);
    await p2.setViewportSize({ width: px, height: ph });
    await p2.setContent(`<body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${Wd} ${Hd}" width="${px}" height="${ph}"><g fill="${c}">${Lk.inner}</g></svg></body>`);
    await p2.screenshot({ path: path.join(dir, 'png', `${n}_${v}.png`), omitBackground: true });
  }
  await browser.close();
  console.log('ok');
})();
