// PRAXIS — Logotipo v1: vectorizacion de la imagen elegida por el cliente.
// Genera SVG y PNG (plano y con brillo) y un documento A4 de 3 paginas.
// Uso: node etapa2/build_logo_v1.js   (desde la carpeta _fuente)

const fs = require('fs');
const path = require('path');
const S = require('../etapa1/symbols');
const R = require('./referencia');

const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(ROOT, '02_Etapa_2_Identidad_Visual', 'logotipo_v1');
const INK = '#111111', GRAPHITE = '#3A3A3C', MINERAL = '#8C8E90', MIST = '#E6E6E3', BONE = '#F3F3F0';
const f = S.f;

const LOGO = R.logo(), XI = R.isotipo(), WM = R.wordmark(), WMP = R.wordmarkPlain(), XP = R.isotipoPlain();
const inline = (L, style = '') => `<svg class="lock" style="${style}" viewBox="0 0 ${f(L.w)} ${f(L.h)}" fill="currentColor">${L.inner}</svg>`;

// SVG plano (archivo maestro)
function svgFile(L, fill, title, pad) {
  const W = L.w + 2 * pad, H = L.h + 2 * pad;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${f(W)} ${f(H)}" width="${f(W * 3)}" height="${f(H * 3)}" role="img" aria-label="${title}">
  <title>${title}</title>
  <g fill="${fill}">${L.inner}</g>
</svg>
`;
}

// Version con brillo (solo pantalla): relleno metalico suave y resplandor. Se exporta como PNG sobre fondo oscuro.
function glowSvg(L, pad, px) {
  const W = L.w + 2 * pad, H = L.h + 2 * pad, ph = Math.round(px * H / W);
  return { ph, svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${f(W)} ${f(H)}" width="${px}" height="${ph}">
    <defs>
      <linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#E4E5E6"/><stop offset=".62" stop-color="#C9CBCD"/><stop offset="1" stop-color="#F2F2F2"/></linearGradient>
      <filter id="g" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur in="SourceAlpha" stdDeviation="${f(H / 90)}" result="b"/><feFlood flood-color="#FFFFFF" flood-opacity=".45"/><feComposite in2="b" operator="in" result="glow"/><feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect x="${-pad}" y="${-pad}" width="${f(W)}" height="${f(H)}" fill="#0E0E0F"/>
    <g fill="url(#m)" filter="url(#g)">${L.inner}</g></svg>` };
}

// ---------------- documento ----------------
const refB64 = fs.readFileSync(path.join(ROOT, '00_Documentos_base', 'referencias', 'referencia_cliente_logo.png')).toString('base64');
const hd = n => `<div class="hd"><span>PRAXIS — Manual de marca</span><span>Logotipo v1</span><span>0${n} / 03</span></div>`;
const ft = l => `<div class="ft"><span>${l}</span><span>Para revisión · v1.1</span></div>`;
const li = a => a.map(x => `<li>${x}</li>`).join('');

function pages(glowB64) {
  const p1 = `<section class="page dark">${hd(1)}
    <div class="cv-logo">${inline(LOGO)}</div>
    <div class="cv-t"><div class="mono">Logotipo · versión vectorial</div><h1>El logo elegido,<br>listo para usar</h1>
    <p>Redibujado en vectores a partir de la imagen que usted eligió: mismas proporciones, misma X y la misma línea. Archivos editables en SVG y PNG.</p></div>${ft('Portada')}</section>`;
  const rows = [['Altura de mayúsculas', 'H (unidad de medida)'], ['Grosor de las letras', '0,16 H (en la imagen: 0,13 H)'], ['Ancho de la palabra', '10,6 H'], ['Espacio entre letras', 'aprox. 1 H'], ['Línea', '45°; nace del brazo de la X y se afila hasta la punta'], ['Descriptor', 'Lexend Exa Medium, mayúsculas de 0,235 H']];
  const p2 = `<section class="page">${hd(2)}<div class="body">
    <div class="mono k">De la imagen al vector</div><h2>Mismo logo,<br>ahora editable</h2>
    <div class="cmp"><div><div class="im"><img src="data:image/png;base64,${refB64}"></div><span class="mono dim">Imagen elegida</span></div>
      <div><div class="im v">${inline(LOGO, 'width:88%')}</div><span class="mono dim">Vector plano · archivo maestro</span></div></div>
    <div class="two">
      <div><div class="mono">Medidas tomadas de la imagen</div><table class="mx">${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table></div>
      <div><div class="mono">Qué se ajustó</div><ul class="list">${li(['Ajustes pedidos: letras más gruesas y línea que nace del mismo brazo de la X, sin separación.', 'Brillo y relieve: salen del archivo maestro y pasan a una versión aparte, solo para pantallas.', 'Trazos rectos, grosor uniforme y ángulos exactos, para que el logo se pueda imprimir, bordar o grabar.', 'Descriptor con Lexend Exa, una fuente de licencia abierta. La fuente de la imagen no se puede identificar ni licenciar.', 'La X de la imagen reemplaza al símbolo Refracción de la Etapa 1.'])}</ul></div>
    </div>
    <div class="note"><div class="mono">Antes de registrar</div><p>La imagen fue generada con una herramienta de IA. El vector es un dibujo nuevo, pero conviene que un abogado de propiedad industrial confirme su registrabilidad ante la Superintendencia de Industria y Comercio (clases 41 y 35 de Niza).</p></div>
  </div>${ft('De la imagen al vector')}</section>`;
  const tile = (cls, L, cap, w) => `<div class="tile ${cls}"><div style="width:${w}">${inline(L)}</div><span class="cap mono">${cap}</span></div>`;
  const p3 = `<section class="page">${hd(3)}<div class="body">
    <div class="mono k">Versiones</div><h2 class="h2s">Logo completo y solo la X</h2>
    <div class="vg">
      ${tile('t-ink tall', LOGO, 'Logo completo · negativo', '84%')}
      ${tile('t-white tall', LOGO, 'Logo completo · positivo', '84%')}
      ${tile('t-ink sq', XI, 'Solo la X · negativo', '62%')}
      ${tile('t-white sq', XI, 'Solo la X · positivo', '62%')}
      ${tile('t-bone low', WM, 'PRAXIS sin descriptor', '84%')}
      <div class="tile t-ink low glow"><img src="data:image/png;base64,${glowB64}"><span class="cap mono">Con brillo · solo pantallas</span></div>
    </div>
    <table class="mx use"><tr><td>Logo completo</td><td>Versión principal: fachada, portadas, presentaciones, web, redes, papelería.</td></tr>
      <tr><td>Solo la X</td><td>Foto de perfil, favicono, sellos, señalización, bordados pequeños.</td></tr>
      <tr><td>PRAXIS sin descriptor</td><td>Espacios bajos o pequeños donde el descriptor no se lee.</td></tr>
      <tr><td>Con brillo</td><td>Solo en pantallas, video y presentaciones sobre fondo oscuro. Nunca impreso.</td></tr></table>
  </div>${ft('Versiones')}</section>`;
  return [p1, p2, p3].join('\n');
}

const fr = '../../../_fuente/fonts/';
const css = `
@font-face{font-family:'Lexend';font-weight:300;src:url('${fr}lexend-latin-300-normal.woff2')}
@font-face{font-family:'Lexend';font-weight:500;src:url('${fr}lexend-latin-500-normal.woff2')}
@font-face{font-family:'Lexend Exa';font-weight:300;src:url('${fr}lexend-exa-latin-300-normal.woff2')}
@font-face{font-family:'IBM Plex Mono';font-weight:400;src:url('${fr}ibm-plex-mono-latin-400-normal.woff2')}
@font-face{font-family:'IBM Plex Mono';font-weight:500;src:url('${fr}ibm-plex-mono-latin-500-normal.woff2')}
@page{size:210mm 297mm;margin:0}*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;background:#777}
body{font-family:'Lexend';font-weight:300;color:${INK};font-size:8.4pt;line-height:1.5}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;background:#fff;margin:0 auto}
@media screen{.page{margin:8mm auto}}
.page.dark{background:${INK};color:#fff}
.hd{position:absolute;top:9mm;left:14mm;right:14mm;display:grid;grid-template-columns:1fr 1fr 1fr;font:500 5.8pt 'IBM Plex Mono';letter-spacing:.14em;text-transform:uppercase;padding-bottom:2.6mm;border-bottom:.2mm solid currentColor}
.hd span:nth-child(2){text-align:center}.hd span:nth-child(3){text-align:right}
.ft{position:absolute;bottom:8mm;left:14mm;right:14mm;display:flex;justify-content:space-between;font:400 5.8pt 'IBM Plex Mono';letter-spacing:.14em;text-transform:uppercase;color:${MINERAL}}
.body{position:absolute;top:23mm;left:14mm;right:14mm;bottom:17mm}
.mono{font-family:'IBM Plex Mono';font-size:5.8pt;font-weight:500;letter-spacing:.14em;text-transform:uppercase;line-height:1.5}
.dim{color:${MINERAL}}.k{margin-bottom:3mm}
svg.lock{display:block;width:100%;height:auto}
h1{font-family:'Lexend Exa';font-weight:300;font-size:30pt;line-height:1.1;letter-spacing:-.02em}
h2{font-family:'Lexend Exa';font-weight:300;font-size:22pt;line-height:1.1;letter-spacing:-.02em;margin-bottom:7mm}h2.h2s{font-size:18pt;margin-bottom:5mm}
.cv-logo{position:absolute;left:18mm;right:18mm;top:70mm}
.cv-t{position:absolute;left:14mm;bottom:28mm;width:130mm}.cv-t h1{margin:4mm 0 5mm}.cv-t p{font-size:9.6pt;color:#c9cbcd;width:118mm}
.cmp{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-bottom:8mm}
.im{height:46mm;background:#0b0b0b;display:flex;align-items:center;justify-content:center;overflow:hidden}.im img{width:100%;display:block}.im.v{background:${INK};color:#fff}
.cmp .mono{display:block;margin-top:2mm}
.two{display:grid;grid-template-columns:1fr 1fr;gap:8mm}.two .mono{margin-bottom:2.5mm}
.mx{width:100%;border-collapse:collapse;font-size:8pt}.mx td{padding:1.6mm 0;border-bottom:.15mm solid ${MIST};vertical-align:top}.mx td:first-child{width:42%;color:${GRAPHITE}}
.list{list-style:none}.list li{padding:1.3mm 0;border-bottom:.15mm solid ${MIST};line-height:1.42}
.note{margin-top:9mm;background:${BONE};padding:5mm 6mm}.note p{margin-top:1.5mm;font-size:8pt}
.vg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4mm}
.tile{position:relative;display:flex;align-items:center;justify-content:center;min-width:0;overflow:hidden}
.t-white{background:#fff;border:.2mm solid ${MIST}}.t-ink{background:${INK};color:#fff}.t-bone{background:${BONE}}
.tall{height:52mm}.sq{height:60mm}.low{height:40mm}
.glow img{width:100%;height:100%;object-fit:cover;display:block}
.cap{position:absolute;left:3mm;bottom:2.4mm;color:${MINERAL}}
.mx.use{margin-top:6mm}.mx.use td:first-child{width:36mm;font-weight:500;color:${INK}}
`;

(async () => {
  ['svg', 'png', 'png_con_brillo'].forEach(d => fs.mkdirSync(path.join(OUT, d), { recursive: true }));
  const set = [['PRAXIS_logo', LOGO, 30], ['PRAXIS_X', XI, 12], ['PRAXIS_sin_descriptor', WM, 30], ['PRAXIS_palabra_sin_linea', WMP, 24], ['PRAXIS_X_sin_linea', XP, 12]];
  const variants = [['positivo', '#111111'], ['negativo', '#FFFFFF']];
  for (const [n, L, pad] of set) for (const [v, c] of variants)
    fs.writeFileSync(path.join(OUT, 'svg', `${n}_${v}.svg`), svgFile(L, c, `PRAXIS — ${n.replace('PRAXIS_', '').replace(/_/g, ' ')} (${v})`, pad));

  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  const p2 = await browser.newPage({ deviceScaleFactor: 1 });
  const shot = async (svg, w, h, file, transparent) => {
    await p2.setViewportSize({ width: w, height: h });
    await p2.setContent(`<body style="margin:0;background:transparent">${svg}</body>`);
    await p2.screenshot({ path: file, omitBackground: transparent });
  };
  for (const [n, L, pad] of set) for (const [v, c] of variants) {
    const W = L.w + 2 * pad, H = L.h + 2 * pad, px = n.includes('_X') ? 2000 : 3600, ph = Math.round(px * H / W);
    await shot(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${W} ${H}" width="${px}" height="${ph}"><g fill="${c}">${L.inner}</g></svg>`, px, ph, path.join(OUT, 'png', `${n}_${v}.png`), true);
  }
  for (const [n, L, pad, px] of [['PRAXIS_logo_con_brillo', LOGO, 80, 3600], ['PRAXIS_X_con_brillo', XI, 40, 2000]]) {
    const g = glowSvg(L, pad, px);
    await shot(g.svg, px, g.ph, path.join(OUT, 'png_con_brillo', `${n}.png`), false);
  }
  const glowB64 = fs.readFileSync(path.join(OUT, 'png_con_brillo', 'PRAXIS_logo_con_brillo.png')).toString('base64');
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>PRAXIS — Logotipo v1</title><style>${css}</style></head><body>${pages(glowB64)}</body></html>`;
  const file = path.join(OUT, 'editable', 'PRAXIS_Logotipo_v1.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  const pg = await browser.newPage();
  await pg.goto('file://' + file);
  await pg.evaluate(() => document.fonts.ready);
  await pg.waitForTimeout(400);
  await pg.pdf({ path: path.join(OUT, 'PRAXIS_Logotipo_v1.pdf'), width: '210mm', height: '297mm', printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log('ok');
})();
